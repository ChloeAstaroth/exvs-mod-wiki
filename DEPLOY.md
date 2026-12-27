# 部署指南（GitHub + 阿里云 OSS / ESA）

本指南假设你已经买好了域名（如 `exvs2mod.online`）和 ESA 基础版套餐（含 50 GB/月流量）。目标：**推送到 GitHub → Actions 自动构建 → 静态站放到 OSS → 由 ESA 边缘节点加速并兜住 HTTPS/WAF**。

> 关键事实（详见阿里云 ESA 官方计费文档）：ESA 是 CDN + 安全加速，**不是主机**；套餐流量按「客户端 ↔ ESA 节点」的请求 + 响应字节扣减，50 GB/月、按月清零、超出后 **¥0.198/GB**（按小时结算）；基础版支持**用量封顶**。源站若是内地 OSS，OSS 侧还会另收「回源流出流量」费用。

---

## 0. 一次性准备

### 0.1 建 GitHub 仓库并推送

仓库地址写在 `site.config.json` 的 `repo` 字段，目前默认：

```json
{ "repo": { "owner": "exvs2mod", "name": "exvs-mod-wiki", "branch": "main" } }
```

如果你的 GitHub 用户名 / 组织不是 `exvs2mod`，请全局替换以下两处后再推送：

1. `site.config.json` 的 `repo.owner`
2. `wiki/site/downloads.md`、`wiki/site/downloads.zh.md` 里的 `github.com/exvs2mod/exvs-mod-wiki`

```bash
# 在仓库根目录
git init -b main
git add .
git commit -m "chore: initial import of EXVS Mod Wiki (234 docs + bilingual core pages)"
git remote add origin https://github.com/<owner>/exvs-mod-wiki.git
git push -u origin main
```

推送后到仓库 **Settings → Features** 打开 Issues；到 **Labels** 建这些标签，便于认领与筛选：

`needs-translation`、`translation`、`claimed`、`needs-verification`、`needs-review`、`new-page`、`typo`、`mod-submission`、`good-first-issue`

### 0.2 本地验证

```bash
npm install
npm run build
npm run preview        # http://localhost:4173
```

---

## 1. 路线 A（推荐）：OSS 静态托管 + ESA 加速

### 1.1 建 OSS Bucket

1. 控制台 → 对象存储 OSS → 创建 Bucket：
   - 读写权限：**公共读**（静态站最省事；或「私有 + ESA 回源」）
   - 地域：想走中国内地加速节点就选内地地域（**需要备案**）；没备案先选中国香港 / 新加坡（免备案，速度一般）
2. Bucket → 数据管理 → **静态页面**：
   - 默认首页：`index.html`
   - 默认 404 页：`404.html`
   - 子目录首页：关闭（本站使用 `foo.html` 形式链接，不依赖目录索引）
3. 上传 `dist/` 里的**全部内容**到 Bucket 根目录（不是把 `dist` 文件夹传进去）：

```bash
ossutil cp -r dist/ oss://<bucket>/ --update
```

或直接用 Actions（见 1.4）。

### 1.2 绑定域名到 ESA

1. 阿里云 ESA 控制台 → 站点管理 → **新增站点**，输入 `exvs2mod.online`，套餐选「已购套餐 / 基础版」。
2. 按控制台提示修改 DNS（把域名的 NS 指到阿里云分配的地址，或使用 CNAME 接入）。DNS 生效需要几分钟到几小时。
3. 在「DNS / 记录」里加一条指向 OSS 的记录：
   - 类型：`CNAME`
   - 主机记录：`@`（以及 `www`，按需）
   - 目标：`<bucket>.oss-cn-xxx.aliyuncs.com`（OSS 外网访问域名）
   - 代理状态：**开启（橙色云 / 已代理）**，否则不走 ESA 加速
4. **回源 Host**：ESA 回源到 OSS 时 Host 必须是 `<bucket>.oss-cn-xxx.aliyuncs.com`，否则 OSS 报 `NoSuchBucket`。在「规则 → 回源规则 / 源站」里把回源 Host 设为该域名（不要用 `exvs2mod.online`）。
5. 在「HTTPS / 证书」里为 `exvs2mod.online` 申请免费证书并开启 HTTPS 强制跳转（基础版 HTTPS 请求不计费）。

> **备案**：只要加速区域含「中国内地」，域名必须完成 ICP 备案（`.online` 支持备案，通常 1–2 周，需要内地资源）。未备案时把加速区域设为「全球（不含中国内地）」，访客解析到港澳台 / 海外节点，延迟和稳定性都会差一些。ESA 不替你解决备案。

### 1.3 缓存、封顶与防盗链

- **缓存规则**：
  - `/assets/*`（带哈希的 JS/CSS/字体/上传的资源）：缓存 30 天～1 年；浏览器缓存同样拉长。
  - `*.html`、`/`、`/en/*`：缓存 5–10 分钟或不缓存（发布后及时生效）。
  - 更新站点后可在 ESA 控制台「缓存 → 刷新」里按 URL / 目录刷新。
- **用量封顶**（强烈建议）：ESA 控制台 → 用量管理 / 套餐 → 打开**用量封顶**，阈值先设保守值（例如 45–50 GB 或按预算折算的 ¥），避免被刷链接一夜超量。超量单价 ¥0.198/GB 按小时结算、不封顶会一直计费。
- **防盗链**：配置 Referer 白名单与空 Referer 处理，防止别的站直接盗用你的 `/assets/`。
- **不要**把大文件（mod 包、安装包）塞进 OSS 再用 ESA 代理：50 GB 按 100 MB 一包只够 500 次下载。大文件走 GitHub Releases / 独立下载路线，下载页只放链接。

### 1.4 GitHub Actions 自动部署到 OSS（可选）

在仓库 **Settings → Secrets and variables → Actions** 添加：

| Secret | 说明 |
| --- | --- |
| `OSS_ACCESS_KEY_ID` | RAM 用户 AK（只给这个 Bucket 的读写权限，不要用主账号 AK） |
| `OSS_ACCESS_KEY_SECRET` | 对应 SK |
| `OSS_BUCKET` | Bucket 名 |
| `OSS_ENDPOINT` | 例如 `oss-cn-hongkong.aliyuncs.com` |

推送到 `main` 后，`.github/workflows/deploy-aliyun.yml` 会自动：`npm ci` → `npm run build` → 用 rclone（走 OSS 的 S3 兼容接口，`provider=Alibaba`）把 `dist/` 同步到 `oss://$OSS_BUCKET`。没有配置这些 Secret 时该 job 会自动跳过上传并打印提示，不会报错。

> 工作流用 `rclone sync` 同步（会删除远端多余文件，避免旧版哈希资源堆积）。如果 runner 里 rclone 不可用，工作流会现场装；再不行就下载 Actions 里的 `dist` artifact，手动 `ossutil cp -r dist/ oss://<bucket>/ --update` 即可。

如果用了同步删除要谨慎：旧页面删掉后要手动刷新 ESA 缓存，否则边缘仍可能返回旧 HTML（按上面的「缓存规则」控制 HTML 短缓存即可）。

---

## 2. 路线 B：ESA「函数和 Pages」直接托管（免 OSS）

阿里云 ESA 提供「函数和 Pages」增值服务（按量计费，默认关闭，开启后单独出账）。如果你在控制台看到 Pages 可用，可以直接把 `dist/` 或 GitHub 仓库接进去，由 ESA 边缘直接出静态文件，不用维护 OSS 和回源 Host：

1. ESA 控制台 → 函数和 Pages → 创建 Pages 项目，上传 `dist/`（或关联 GitHub 仓库、构建命令 `npm run build`、输出目录 `dist`）。
2. 在项目里绑定自定义域名 `exvs2mod.online`。
3. 留意「函数和 Pages」自身的计费项（它与基础版 50 GB 套餐是两套计量，具体以控制台价格页为准）；同时在**基础版套餐**上照旧打开用量封顶。

如果不确定 Pages 的费用，先用路线 A，按量部分完全可预测。

---

## 3. 上线验收清单

- [ ] `https://exvs2mod.online/` 返回 200，首页显示 4 张系列卡片与统计条
- [ ] `https://exvs2mod.online/en/` 英文首页正常，导航为英文
- [ ] `/library/` 分类卡片计数正确（系列 1 / 文件格式 17 / MSC 脚本 124 …），总计 234 篇
- [ ] `/tags/` 标签筛选可点，`/tags/?tag=syscall` 直接命中
- [ ] 打开一篇英文原文的中文页（如 `/msc/msc-binary-format-spec`）：顶部出现「待翻译」横幅与认领链接
- [ ] 搜索框输入中文（如「凭证」「实机」）与英文（如 `sys_47`）都能出结果
- [ ] 任一页脚「在 GitHub 上编辑此页」跳转到正确的 `wiki/...` 文件
- [ ] 404 页面正常（VitePress 生成 `404.html`，OSS 静态页面已设置默认 404 页）
- [ ] `curl -I https://exvs2mod.online/assets/style.*.css` 命中缓存头（`x-cache: HIT` 之类）
- [ ] ESA 用量封顶已开启，缓存规则已配 HTML 短缓存 / 资源长缓存
- [ ] 域名备案状态与 ESA 加速区域一致（内地节点 ⇔ 已备案）

---

## 4. 常见问题

| 现象 | 原因 / 处理 |
| --- | --- |
| 打开域名是 OSS 的 `NoSuchBucket` / `InvalidBucketName` | 回源 Host 没设成 OSS 外网域名，见 1.2 第 4 步 |
| 页面 404，但 OSS 里文件都在 | 上传的是 `dist` 文件夹本身而不是其内容；应是 `dist/index.html` 直接对应 Bucket 根 |
| 首页是旧版 | ESA 缓存了 HTML。降低 HTML 缓存 TTL 或手动刷新缓存 |
| `/library/` 页面没样式 | 只上传了 HTML 没上传 `/assets/`；确认 `dist/assets` 已同步 |
| 国内访问很慢 / 打不开 | 加速区域不在内地或未备案；确认域名解析到 ESA 节点（DNS 代理已开） |
| 搜索没结果 | 本地搜索索引是构建产物，确认 `dist/assets/chunks/@localSearchIndex*` 已上传；另外用 `http(s)://` 访问（`file://` 不可用） |
| 推 main 后网站没变 | 看 Actions 是否成功；未配置 OSS secrets 时 workflow 会跳过上传 |
