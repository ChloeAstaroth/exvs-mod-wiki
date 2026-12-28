# 部署指南（ESA 函数和 Pages / 阿里云 OSS）

站点是纯静态产物：`dist/` 共 **1544 个文件、169 MB**，最大单文件 7.8 MB（本地搜索索引）；
离线包 `exvs-mod-wiki-dist.zip` 35 MB（根目录即 `index.html`，路径用 `/` 分隔）。

> 2026-12 起，阿里云 ESA 的「函数和 Pages」提供 **0 元/月** 的免费版，可直接托管静态站，不再需要 OSS。
> 本指南把 **路线 A（Pages）** 作为首选，OSS 方案保留为备选。

---

## 路线 A（推荐）：ESA 函数和 Pages 直接托管

### A.0 先对一遍额度（免费版，2026-11 官方计费文档）

| 项目 | 免费版额度 | 本站实际 | 结论 |
| --- | --- | --- | --- |
| 订阅价格 | 0 元/月 | — | 免费 |
| 每月 Credits | 100 Credits | — | 构建 0.6 Credits/分钟 ≈ **166 分钟/月**；用尽即停服，**不自动转按量** |
| 应用数 / 版本数 | 10 个 / 10 个 | 1 个 | 够用 |
| 构建并发 / 单次时长 | 1 个 / 20 分钟 | 1 次约 1–2 分钟 | 够用 |
| Pages 文件数 | **2000 个** | 1544 个 | ⚠️ 只剩约 450 个余量，加文档要数着来 |
| 单文件大小 | 25 MB | 7.8 MB | 通过 |
| 部署包大小 | 1024 MB | zip 35 MB / dist 169 MB | 通过 |
| 控制台「本地上传」 | 单次 200 MB（控制台实测口径） | zip 35 MB | 通过 |
| 访问流量 | 走所在 **ESA 站点套餐**（50 GB/月） | 文档站 + 图片 | 够用，仍建议开用量封顶 |

要点：Pages 的流量不单独计费，吃的是你已买的 ESA 基础版 50 GB；只有「构建」和「边缘函数调用」吃 Credits。
纯静态站不写函数，就不产生函数请求费。

### A.1 仓库已就绪的配置

仓库根已有 `esa.jsonc`（Pages 优先读它，覆盖控制台里的构建参数）：

```jsonc
{
  "name": "exvs-mod-wiki",
  "assets": { "directory": "./dist", "notFoundStrategy": "404Page" }
}
```

- 纯静态站只写 `assets.directory`，**不要**配 `entry`（加了入口就变成函数，走函数计费）。
- `404Page`：未知路径返回 `404.html` 且状态码 404（VitePress 已生成 `404.html`）；SPA 才用 `singlePageApplication`。

### A.2 开通与部署（三选一）

**入口 1：控制台本地上传（最快，不需要 AccessKey）**

1. ESA 控制台 → 边缘计算和 AI → **函数和 Pages** → 按提示开通「计算 AI 订阅套餐 · 免费版」（0 元/月）。
2. **创建** → 找到「本地上传 / 直接部署」页签 → 上传 `C:\Users\25796\Documents\EXVS\exvs-mod-wiki-dist.zip` → 项目名 `exvs-mod-wiki` → 开始部署。
3. 若界面没有「本地上传」页签（不同账号灰度不同），改走入口 2 或入口 3。

**入口 2：ESA CLI（本地一条命令，可重复执行）**

```bash
# 首次：登录（RAM 子用户 AK/SK，授权 AliyunESAFullAccess 即可）
npx esa-cli@latest login
# 之后每次更新站点：重新构建后部署
npm run build
npx esa-cli@latest deploy --assets ./dist --environment production
```

也可以把 AK/SK 放进环境变量 `ESA_ACCESS_KEY_ID` / `ESA_ACCESS_KEY_SECRET`，跳过交互登录。

**入口 3：GitHub 仓库导入（长期最省事，push 即部署）**

1. 先把仓库推到 GitHub（见 A.4）。
2. 函数和 Pages → **创建 → 导入 GitHub 仓库** → 授权 → 选仓库。
3. 构建参数：生产分支 `main`；根目录 `/`；安装命令 `npm ci`；构建命令 `npm run build`；Node 版本 22（`esa.jsonc` 里的 `assets.directory: ./dist` 会生效）。
4. 之后每次 push 到 `main`，ESA 自动构建部署；注意每次构建都扣 Credits（0.6/分钟），100 Credits 约够 166 分钟。

> 部署完成会给出 `*.er.aliyun-esa.net` 预览链接，**必须带 token 才能访问，token 60 分钟过期**，仅供测试，不能当正式地址。

### A.3 站点接入与绑定域名

1. ESA 控制台 → **站点管理 → 新增站点** → 输入 `exvs2mod.online` → 套餐选已购的基础版。
   - 未备案时加速区域只能选「全球（不包含中国内地）」；备案完成后才能切到含内地的区域。
   - 域名在阿里云注册的，选 NS 接入最省事（按提示改 NS，生效几分钟到几小时）；不想动 NS 就用 CNAME 接入，按提示加 `_esaauth` TXT 验证。
2. 站点 → **SSL/TLS**：申请免费边缘证书并开启 HTTPS 强制跳转（站点没证书时绑定域名无法 HTTPS 访问）。
3. 函数和 Pages → 打开 `exvs-mod-wiki` 项目 → **域名** 页签 → 添加域名 → 填 `exvs2mod.online`（需要 `www` 就再加一条）。
   - NS 接入：约 1 分钟后自动生效；
   - CNAME 接入：按提示复制 CNAME 值去 DNS 服务商添加，等状态变「已配置」。
4. 回到 **基础版套餐 → 用量封顶**：打开并按预算设阈值（50 GB 超出后 ¥0.198/GB，按小时结算，不封顶会一直计费）。

### A.4 推 GitHub（可选，但强烈建议）

```bash
# 仓库根目录；先把 site.config.json 的 repo.owner 与 wiki/site/downloads*.md 里的链接改成你的用户名
git remote add origin https://github.com/<owner>/exvs-mod-wiki.git
git push -u origin main
```

推送后到仓库 Settings → Features 打开 Issues，并在 Labels 建：
`needs-translation`、`translation`、`claimed`、`needs-verification`、`needs-review`、`new-page`、`typo`、`mod-submission`、`good-first-issue`。

`.github/workflows/build.yml` 只做 CI 构建检查；`.github/workflows/deploy-aliyun.yml` 是 OSS 同步（走路线 B 才需要配 secrets）。

---

## 路线 B（备选）：OSS 静态托管 + ESA 加速

适合以后文件数超过 2000、或想把构建放到 GitHub Actions 再同步的场景。ESA 是 CDN，不是主机，OSS 单独计费（存储 169 MB 约几分钱/月，回源流出另计）。

1. OSS 创建 Bucket：名称全局唯一、地域中国香港（免备案）、读写权限公共读。
2. 上传 `exvs-mod-wiki-dist.zip` 后在控制台「解压」到根目录 `/`（解压后根目录必须直接是 `index.html`），或本地 `ossutil cp -r dist/ oss://<bucket>/ --update`。
3. Bucket → 数据管理 → 静态页面：默认首页 `index.html`，默认 404 页 `404.html`，子目录首页关闭。
4. ESA 站点下添加 CNAME 记录指向 `<bucket>.oss-cn-hongkong.aliyuncs.com`，代理开启。
5. **回源 Host 必须设为 `<bucket>.oss-cn-hongkong.aliyuncs.com`**，否则 OSS 报 `NoSuchBucket`。
6. 自动同步（可选）：仓库 Secrets 配 `OSS_ACCESS_KEY_ID` / `OSS_ACCESS_KEY_SECRET` / `OSS_BUCKET` / `OSS_ENDPOINT`，Actions 用 rclone 同步 `dist/`。

---

## 上线验收清单

- [ ] `https://exvs2mod.online/` 返回 200，首页 4 张系列卡片 + 统计条
- [ ] `https://exvs2mod.online/en/` 英文首页正常
- [ ] `/library/` 分类计数正确，总计 234 篇
- [ ] `/tags/?tag=syscall` 直接命中
- [ ] `/msc/msc-binary-format-spec` 顶部出现「待翻译」横幅与认领链接
- [ ] 搜索框输入中文（「凭证」「实机」）与英文（`sys_47`）都有结果
- [ ] 页脚「在 GitHub 上编辑此页」指向正确文件
- [ ] 访问一个不存在的路径返回 404 状态码且显示站点 404 页
- [ ] `curl -I https://exvs2mod.online/assets/style.*.css` 有缓存头
- [ ] ESA 用量封顶已开；站点已启用 HTTPS 且强制跳转
- [ ] Pages 项目域名页显示「已生效」；预览域名 token 已过期也不影响正式域名
- [ ] 备案状态与加速区域一致（内地节点 ⇔ 已备案）

---

## 常见问题

| 现象 | 原因 / 处理 |
| --- | --- |
| 部署成功但访问显示 403 / 要 token | 用的是 `*.er.aliyun-esa.net` 预览链接；改绑自定义域名 |
| 绑定域名后打不开 / 证书错误 | 站点未申请 SSL 证书，或加速区域选了内地但域名未备案 |
| 部署报「文件数超限」 | Pages 上限 2000，当前 1544；先删冗余文档或转路线 B |
| 页面 404 但文件都在 | 上传的是 `dist` 文件夹本身；应让 `index.html` 位于部署根 |
| 首页是旧版 | 重新部署后强刷；检查是否部署到了 staging 环境 |
| 搜索没结果 | 本地搜索索引 `assets/chunks/@localSearchIndex*.js` 未上传；且需 http(s) 访问 |
| 免费版突然停服 | 100 Credits 用尽（构建最耗）；等下月刷新或改走路线 B 的 Actions 构建 |
| 打开是 OSS `NoSuchBucket` | 仅路线 B：回源 Host 没设成 OSS 外网域名 |
| 国内访问慢 | 加速区域为「全球不含内地」（未备案），属预期 |
