<script setup>
import { computed, reactive, ref } from 'vue'
import { useWiki, repoUrl } from '../useWiki'
import submissions from '../../../wiki/public/submissions.json'

const { l } = useWiki()
const t = (zh, en) => (l.value === 'zh' ? zh : en)

const issueBase = `${repoUrl}/issues/new`
const KINDS = [
  'MOD 作品 / Mod release',
  '知识资料 / Knowledge doc',
  '翻译 / Translation',
  '纠错或补充 / Fix or addition',
]
const SERIES = ['VS2', 'MBON', 'GVS', 'FB', '通用 / General']
const LICENSES = [
  '原创 / 作者授权本站收录（保留署名）',
  'CC BY / CC BY-NC-SA 等开放许可',
  '仅展示条目并链接到原发布页',
]

const form = reactive({
  kind: KINDS[0],
  series: SERIES[0],
  item_title: '',
  author: '',
  summary: '',
  links: '',
  license: LICENSES[0],
  scopeOk: false,
  permissionOk: false,
})

const error = ref('')
const copied = ref(false)

const bodyMarkdown = computed(() => [
  '### 投稿信息 / Submission details',
  `- 类型 / Kind: ${form.kind}`,
  `- 系列 / Series: ${form.series}`,
  `- 标题 / Title: ${form.item_title.trim() || '（未填写 / not filled）'}`,
  `- 署名 / Credit: ${form.author.trim() || '（未填写 / not filled）'}`,
  `- 许可 / License: ${form.license}`,
  '',
  '### 内容概要 / Summary',
  form.summary.trim() || '（未填写 / not filled）',
  '',
  '### 下载或资料链接 / Links',
  form.links.trim() || '（未填写 / not filled）',
  '',
  '### 确认 / Confirmations',
  form.scopeOk ? '- [x] 不含游戏本体、密钥或从游戏提取的官方资源' : '- [ ] 不含游戏本体、密钥或从游戏提取的官方资源',
  form.permissionOk ? '- [x] 同意审核后由本站整理收录并按上述许可与署名展示' : '- [ ] 同意审核后由本站整理收录并按上述许可与署名展示',
].join('\n'))

const issueUrl = computed(() => {
  const q = new URLSearchParams()
  q.set('template', 'submission.yml')
  q.set('labels', 'submission')
  q.set('title', `${l.value === 'zh' ? '[投稿]' : '[Submission]'} ${form.item_title.trim()}`)
  q.set('kind', form.kind)
  q.set('series', form.series)
  q.set('item_title', form.item_title.trim())
  q.set('author', form.author.trim())
  q.set('license', form.license)
  q.set('body', bodyMarkdown.value)
  return `${issueBase}?${q.toString()}`
})

function validate() {
  error.value = ''
  if (!form.item_title.trim()) return t('请填写投稿标题。', 'Please enter a title.')
  if (!form.summary.trim()) return t('请填写内容概要或改动说明。', 'Please add a short summary.')
  if (!form.links.trim()) return t('请至少填写一个下载链接或资料出处（大文件请放网盘 / Release 链接）。', 'Please provide at least one download or source link (host large files externally).')
  if (!form.scopeOk || !form.permissionOk) return t('请先勾选两项确认。', 'Please tick both confirmations.')
  return ''
}

function submit() {
  const msg = validate()
  if (msg) { error.value = msg; return }
  window.open(issueUrl.value, '_blank', 'noopener,noreferrer')
}

async function copyBody() {
  const msg = validate()
  if (msg) { error.value = msg; return }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(bodyMarkdown.value)
    } else {
      const ta = document.createElement('textarea')
      ta.value = bodyMarkdown.value
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    copied.value = true
    setTimeout(() => { copied.value = false }, 2400)
  } catch {
    error.value = t('复制失败，可以把下方预览内容手动复制到 Issue。', 'Copy failed — please copy the preview below manually.')
  }
}

const accepted = computed(() =>
  submissions.map((s) => ({
    ...s,
    displayTitle: l.value === 'en' && s.titleEn ? s.titleEn : s.title,
    displaySummary: l.value === 'en' && s.summaryEn ? s.summaryEn : s.summary,
    href: s.page
      ? (l.value === 'en' && !s.page.startsWith('/en/') ? `/en${s.page}` : s.page)
      : (s.url || ''),
  })),
)
</script>

<template>
  <div class="exvs-submit">
    <form class="exvs-submit-form" @submit.prevent="submit">
      <div class="exvs-submit-grid">
        <label class="exvs-field">
          <span>{{ t('投稿类型', 'Submission type') }}</span>
          <select v-model="form.kind">
            <option v-for="k in KINDS" :key="k" :value="k">{{ k }}</option>
          </select>
        </label>
        <label class="exvs-field">
          <span>{{ t('适用系列', 'Series') }}</span>
          <select v-model="form.series">
            <option v-for="s in SERIES" :key="s" :value="s">{{ s }}</option>
          </select>
        </label>
      </div>

      <div class="exvs-submit-grid">
        <label class="exvs-field">
          <span>{{ t('标题', 'Title') }} <em>*</em></span>
          <input v-model="form.item_title" type="text" :placeholder="t('例如：VS2 某机体 MSC 脚本笔记 / 我的改模作品', 'e.g. VS2 unit MSC notes / my mod release')" />
        </label>
        <label class="exvs-field">
          <span>{{ t('署名 / 联系方式（可选）', 'Credit / contact (optional)') }}</span>
          <input v-model="form.author" type="text" :placeholder="t('希望展示的作者名，或 GitHub 用户名', 'Name or GitHub handle to credit')" />
        </label>
      </div>

      <label class="exvs-field">
        <span>{{ t('内容概要 / 改动说明', 'Summary / what it changes') }} <em>*</em></span>
        <textarea v-model="form.summary" rows="4" :placeholder="t('MOD 改了什么、依据是什么；资料覆盖哪些主题、有什么实机验证记录……', 'What the mod changes, evidence behind a doc, verification notes, etc.')" />
      </label>

      <label class="exvs-field">
        <span>{{ t('下载或资料链接', 'Download or source links') }} <em>*</em></span>
        <textarea v-model="form.links" rows="3" :placeholder="t('GitHub Release / 网盘 / 原文档链接，可多行。请勿上传游戏本体或提取资源。', 'GitHub Release / cloud drive / source doc links, one per line. Do not upload game files.')" />
      </label>

      <label class="exvs-field">
        <span>{{ t('许可与展示方式', 'License & display') }}</span>
        <select v-model="form.license">
          <option v-for="x in LICENSES" :key="x" :value="x">{{ x }}</option>
        </select>
      </label>

      <div class="exvs-submit-checks">
        <label>
          <input v-model="form.scopeOk" type="checkbox" />
          <span>{{ t('我确认投稿不含游戏本体、密钥或从游戏提取的官方资源', 'I confirm this submission contains no game executable, keys, or ripped official assets') }}</span>
        </label>
        <label>
          <input v-model="form.permissionOk" type="checkbox" />
          <span>{{ t('我同意审核后由本站整理收录，并按我注明的许可与署名展示', 'I agree that after review it may be curated here with the license and credit above') }}</span>
        </label>
      </div>

      <p v-if="error" class="exvs-submit-error" role="alert">{{ error }}</p>

      <div class="exvs-submit-actions">
        <button type="submit" class="exvs-submit-primary">
          {{ t('前往 GitHub 提交审核 →', 'Open GitHub to submit →') }}
        </button>
        <button type="button" class="exvs-submit-secondary" @click="copyBody">
          {{ copied ? t('已复制投稿内容 ✓', 'Copied ✓') : t('复制投稿内容', 'Copy submission text') }}
        </button>
      </div>
      <p class="exvs-submit-hint">
        {{ t('按钮会打开仓库的投稿 Issue 页面并自动填好内容；需要 GitHub 账号确认提交。', 'The button opens a pre-filled submission Issue in this repository; a GitHub account is required to post it.') }}
      </p>
    </form>

    <h2>{{ t('审核后如何显示', 'What happens after review') }}</h2>
    <ol class="exvs-submit-steps">
      <li>{{ t('你通过上面的按钮提交一个带 submission 标签的 GitHub Issue。', 'You submit a GitHub Issue labelled submission using the button above.') }}</li>
      <li>{{ t('站长审核内容、许可与署名；需要补充时会回复该 Issue。', 'The maintainer reviews the content, license and credit, and replies on that Issue if anything is needed.') }}</li>
      <li>{{ t('通过后：MOD 或资料链接登记到本站仓库，资料整理进知识库并重新构建发布，随后关闭 Issue。', 'Once approved: the mod or doc is added to this repository, the site is rebuilt and published, and the Issue is closed.') }}</li>
      <li>{{ t('收录条目会出现在下方「已收录投稿」列表；知识类内容还会进入对应分类与标签检索。', 'Accepted entries appear in the accepted list below; knowledge docs also join the relevant category and tag index.') }}</li>
    </ol>

    <h2>{{ t('已收录投稿', 'Accepted submissions') }}</h2>
    <div v-if="accepted.length" class="exvs-accepted-list">
      <div v-for="(item, i) in accepted" :key="i" class="exvs-accepted-item">
        <div class="exvs-accepted-head">
          <a v-if="item.href" :href="item.href" target="_blank" rel="noopener">{{ item.displayTitle }}</a>
          <strong v-else>{{ item.displayTitle }}</strong>
          <span class="exvs-accepted-meta">
            <span v-if="item.kind">{{ item.kind }}</span>
            <span v-if="item.series">{{ item.series }}</span>
            <span v-if="item.author">{{ item.author }}</span>
            <span v-if="item.date">{{ item.date }}</span>
          </span>
        </div>
        <p v-if="item.displaySummary">{{ item.displaySummary }}</p>
      </div>
    </div>
    <p v-else class="exvs-accepted-empty">
      {{ t('还没有已收录的投稿。审核通过的作品与资料会列在这里。', 'No accepted submissions yet. Approved mods and docs will be listed here.') }}
    </p>
  </div>
</template>

<style scoped>
.exvs-submit-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 22px 24px;
  margin: 20px 0 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}
.exvs-submit-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
.exvs-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}
.exvs-field em { color: var(--vp-c-danger-1); font-style: normal; }
.exvs-field input,
.exvs-field select,
.exvs-field textarea {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 14px;
  outline: none;
}
.exvs-field textarea { resize: vertical; }
.exvs-field input:focus,
.exvs-field select:focus,
.exvs-field textarea:focus { border-color: var(--vp-c-brand-1); }
.exvs-submit-checks {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}
.exvs-submit-checks label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
}
.exvs-submit-checks input { margin-top: 3px; accent-color: var(--vp-c-brand-1); }
.exvs-submit-error {
  margin: 0;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--vp-c-danger-soft, var(--vp-c-bg-alt));
  color: var(--vp-c-danger-1);
  font-size: 13px;
}
.exvs-submit-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.exvs-submit-primary,
.exvs-submit-secondary {
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s, border-color 0.15s;
}
.exvs-submit-primary {
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: #fff;
}
.exvs-submit-secondary {
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.exvs-submit-primary:hover,
.exvs-submit-secondary:hover { opacity: 0.88; }
.exvs-submit-hint {
  margin: 0;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}
.exvs-submit-steps { padding-left: 22px; }
.exvs-submit-steps li {
  margin: 6px 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.exvs-accepted-list { display: flex; flex-direction: column; gap: 12px; }
.exvs-accepted-item {
  padding: 14px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.exvs-accepted-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 12px; }
.exvs-accepted-head a,
.exvs-accepted-head strong { font-size: 15px; font-weight: 600; color: var(--vp-c-text-1); text-decoration: none; }
.exvs-accepted-head a:hover { color: var(--vp-c-brand-1); }
.exvs-accepted-meta { display: flex; flex-wrap: wrap; gap: 4px 10px; font-size: 12px; color: var(--vp-c-text-3); }
.exvs-accepted-item p { margin: 8px 0 0; font-size: 13px; line-height: 1.65; color: var(--vp-c-text-2); }
.exvs-accepted-empty {
  padding: 14px 18px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 12px;
  color: var(--vp-c-text-3);
  font-size: 13.5px;
}
@media (max-width: 640px) {
  .exvs-submit-form { padding: 16px; }
}
</style>
