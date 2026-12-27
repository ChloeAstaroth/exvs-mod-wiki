// Shared taxonomy for the EXVS Mod Wiki.
// Imported by scripts/import-docs.mjs (node) and by .vitepress/config.mts (vite).

export const CATEGORIES = [
  {
    id: 'start',
    zh: '入门指南',
    en: 'Getting started',
    descZh: '第一次接触 EXVS MOD 从这里开始：概念、系列关系、推荐阅读路线与术语表。',
    descEn: 'New to EXVS modding? Start here: concepts, how the series relate, reading paths and glossary.',
    accent: 'blue',
  },
  {
    id: 'series',
    zh: '系列',
    en: 'Series',
    descZh: 'FB / MBON / GVS / VS2 各代的平台、文件架构与工具差异，以及 XB、OB 与 VS2 的关系。',
    descEn: 'Platform, file layout and tooling differences across FB / MBON / GVS / VS2, and how XB and OB relate to VS2.',
    accent: 'teal',
  },
  {
    id: 'formats',
    zh: '文件格式',
    en: 'File formats',
    descZh: 'FHM2D 包、SSBH 容器（nusktb / nuanmb / numatb / nutexb）、Havok HKT、EFXBN 等二进制格式的规格与重建规则。',
    descEn: 'Binary specs and rebuild rules for FHM2D packages, SSBH containers (nusktb / nuanmb / numatb / nutexb), Havok HKT, EFXBN and friends.',
    accent: 'purple',
  },
  {
    id: 'msc',
    zh: 'MSC 脚本',
    en: 'MSC scripting',
    descZh: 'EXVS 的 MSC 字节码：反编译 / 重编译、syscall 语义、动作与输入管线、函数地图与实机验证方法。',
    descEn: 'EXVS MSC bytecode: decompile / recompile, syscall semantics, action and input pipelines, function maps and in-game verification.',
    accent: 'amber',
  },
  {
    id: 'models',
    zh: '模型与动画',
    en: 'Models & animation',
    descZh: '模型、骨架、材质与动画：FBX / Blender 往返、nuanmb 动作、PBR 贴图、渲染与剔除。',
    descEn: 'Models, skeletons, materials and motion: FBX / Blender round trips, nuanmb motion, PBR maps, rendering and culling.',
    accent: 'pink',
  },
  {
    id: 'params',
    zh: '参数表',
    en: 'Param tables',
    descZh: 'param / speedparam / characterparam 等表格的字段含义、证据链与实机验证清单。',
    descEn: 'Field semantics, evidence chains and in-game verification checklists for param / speedparam / characterparam tables.',
    accent: 'green',
  },
  {
    id: 'combat',
    zh: '战斗数据',
    en: 'Combat data',
    descZh: '判定框（hitbox）、弹丸（projectile）、援护（striker）与指令动作（cmdaction）系统的研究。',
    descEn: 'Research on hitboxes, projectiles, strikers and the cmdaction (command action) system.',
    accent: 'coral',
  },
  {
    id: 'units',
    zh: '机体研究',
    en: 'Unit studies',
    descZh: '按机体整理的武器树、自动机（automata）与行为分析，如 001 Gundam、002 Z Gundam、AGE-FX 等。',
    descEn: 'Per-unit weapon trees, automata classes and behaviour analyses, e.g. 001 Gundam, 002 Z Gundam, AGE-FX.',
    accent: 'blue',
  },
  {
    id: 'missions',
    zh: '关卡与舞台',
    en: 'Stages & missions',
    descZh: 'stage / mission 数据布局、舞台 FHM2D 重打包、任务节点与编辑流程。',
    descEn: 'Stage and mission data layout, stage FHM2D repacking, mission nodes and editing workflows.',
    accent: 'teal',
  },
  {
    id: 'tools',
    zh: '工具链',
    en: 'Tooling',
    descZh: 'exvs2-json、fhm2d-extract、msclang / mscdec、编辑器与发布流程的使用说明。',
    descEn: 'How to use exvs2-json, fhm2d-extract, msclang / mscdec, the editors and the release process.',
    accent: 'purple',
  },
  {
    id: 'reverse',
    zh: '逆向笔记',
    en: 'RE notes',
    descZh: 'IDA 转储、RTTI 层级、调用图等原生侧逆向记录，用于把脚本结论钉到原生实现上。',
    descEn: 'Native-side reverse engineering notes — IDA dumps, RTTI hierarchies, call graphs — that anchor script findings.',
    accent: 'amber',
  },
  {
    id: 'archive',
    zh: '研究存档',
    en: 'Archive',
    descZh: '架构决策记录（ADR）、治理术语与阶段性存档，记录项目为何走到今天这一步。',
    descEn: 'Architecture decision records, governance glossary and stage archives that explain why the project evolved this way.',
    accent: 'green',
  },
]

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]))

export const SERIES = [
  {
    id: 'vs2',
    zh: 'VS2',
    en: 'VS2',
    fullZh: 'EXTREME VS.2（含 XB / OB）',
    fullEn: 'EXTREME VS.2 (incl. XB / OB)',
    descZh: '街机 / 家用移植体系：0.bscex / 1.cscex / 2.dscex 三段 MSC、MSC 虚拟机体、SSBH 全系容器。XB、OB 与 VS2 同架构，本 wiki 统一写作 VS2。',
    descEn: 'Arcade / home port line: the 0.bscex / 1.cscex / 2.dscex MSC triple, MSC-driven units and the full SSBH container family. XB, OB and VS2 share one architecture and are written as VS2 here.',
    accent: 'blue',
  },
  {
    id: 'mbon',
    zh: 'MBON',
    en: 'MBON',
    fullZh: 'MAXI BOOST ON（PS4, CUSA15006）',
    fullEn: 'MAXI BOOST ON (PS4, CUSA15006)',
    descZh: 'PS4 版，格式发现来自 descatal 的 BoostStudio；工作流与 OB 一致（Data init → 解包 → 编辑 → Repack changes）。',
    descEn: 'PS4 release. Format findings come from descatal\'s BoostStudio; the workflow mirrors OB (Data init → unpack → edit → Repack changes).',
    accent: 'coral',
  },
  {
    id: 'gvs',
    zh: 'GVS',
    en: 'GVS',
    fullZh: 'Gundam Versus（PS4, CUSA08379）',
    fullEn: 'Gundam Versus (PS4, CUSA08379)',
    descZh: 'PS4 版，支持由 kjjkjjzyayufqza 在 VS2 / OB 研究基础上完成；编辑器基本覆盖 EXVS2 Workspace 全部页签。',
    descEn: 'PS4 release. Support is kjjkjjzyayufqza\'s own work built on VS2 / OB research; editors cover nearly every EXVS2 Workspace tab.',
    accent: 'teal',
  },
  {
    id: 'fb',
    zh: 'FB',
    en: 'FB',
    fullZh: 'FULL BOOST（PS3）',
    fullEn: 'FULL BOOST (PS3)',
    descZh: 'PS3 世代。descatal 的 BoostStudio 优先覆盖 FB 的二进制格式（FHM / NUD / PSARC / hitbox / projectile / stats 等）。',
    descEn: 'PS3 generation. descatal\'s BoostStudio prioritises FB binary formats (FHM / NUD / PSARC / hitbox / projectile / stats and more).',
    accent: 'purple',
  },
]

export const SERIES_IDS = SERIES.map((s) => s.id)

// Controlled tag vocabulary. `test` runs against "filename + title".
export const TAG_VOCAB = [
  { id: 'msc', zh: 'MSC', en: 'MSC', test: /\bmsc\b|\.bscex|\.cscex|\.dscex|msclang|mscdec/i },
  { id: 'syscall', zh: 'syscall', en: 'syscall', test: /syscall|sys[0-9a-f]{2}\b|system-problems/i },
  { id: 'input', zh: '输入与动作', en: 'Input & action', test: /input|command[_-]?map|action-pipeline|按键/i },
  { id: 'fhm2d', zh: 'FHM2D', en: 'FHM2D', test: /fhm2d|\bfhm\b|structure|subfile/i },
  { id: 'ssbh', zh: 'SSBH', en: 'SSBH', test: /ssbh|numdlb|numshb|wmmt2/i },
  { id: 'nusktb', zh: 'nusktb 骨架', en: 'nusktb skeleton', test: /nusktb|skeleton|bone/i },
  { id: 'nuanmb', zh: 'nuanmb 动画', en: 'nuanmb motion', test: /nuanmb|motion|animation|anim\b/i },
  { id: 'numatb', zh: 'numatb 材质', en: 'numatb material', test: /numatb|material|texture|nutexb/i },
  { id: 'fbx', zh: 'FBX / Blender', en: 'FBX / Blender', test: /fbx|blender|cascadeur/i },
  { id: 'havok', zh: 'Havok HKT', en: 'Havok HKT', test: /havok|hkt|collision|convex|hull/i },
  { id: 'render', zh: '渲染', en: 'Rendering', test: /render|pbr|culling|shader|deferred|shading/i },
  { id: 'efxbn', zh: '特效 EFXBN', en: 'Effects EFXBN', test: /efxbn|effect/i },
  { id: 'param', zh: '参数表', en: 'Param tables', test: /param|speedparam|characterparam|stats/i },
  { id: 'hitbox', zh: '判定框', en: 'Hitbox', test: /hitbox|hurtbox/i },
  { id: 'projectile', zh: '弹丸', en: 'Projectile', test: /projectile|bullet|ammo/i },
  { id: 'striker', zh: '援护', en: 'Striker', test: /striker|assist|summon/i },
  { id: 'cmdaction', zh: '指令动作', en: 'CmdAction', test: /cmdaction|cmd[_-]?action/i },
  { id: 'unit', zh: '机体', en: 'Unit', test: /unit|gundam|zaku|wing-zero|agefx|automata|weapon/i },
  { id: 'mission', zh: '任务', en: 'Mission', test: /mission/i },
  { id: 'stage', zh: '舞台', en: 'Stage', test: /stage|scene/i },
  { id: 'audio', zh: '音频', en: 'Audio', test: /audio|voice|bgm|sound|nus3/i },
  { id: 'tool', zh: '工具', en: 'Tooling', test: /cli|editor|tool|script|workflow|release/i },
  { id: 'ida', zh: 'IDA / 原生', en: 'IDA / native', test: /ida|native|rtti|vtable|hook|callgraph|disasm/i },
  { id: 'ingame', zh: '实机验证', en: 'In-game verified', test: /in-game|ingame|verification|verify|checklist/i },
  { id: 'porting', zh: '跨机体移植', en: 'Cross-unit porting', test: /cross-unit|porting|port\b|migration|clone/i },
]

export function seriesOf(text) {
  const out = []
  if (/\bMBON\b|MAXI BOOST ON|CUSA15006/i.test(text)) out.push('mbon')
  if (/\bGVS\b|Gundam Versus|CUSA08379/i.test(text)) out.push('gvs')
  if (/(?<![A-Za-z])FB(?![A-Za-z])|FULL BOOST|Full Boost/i.test(text)) out.push('fb')
  if (/\bVS2\b|EXVS ?2|Over Boost|\bOB\b|\bXB\b|EXTREME VS\.? ?2/i.test(text)) out.unshift('vs2')
  if (out.length === 0) out.push('vs2')
  return [...new Set(out)].slice(0, 3)
}

export function tagsOf(fileBase, title) {
  const hay = `${fileBase} ${title || ''}`
  const out = []
  for (const t of TAG_VOCAB) {
    if (t.test.test(hay)) out.push(t.id)
  }
  return out.slice(0, 7)
}

export function detectLang(content) {
  const cjk = (content.match(/[\u4e00-\u9fff]/g) || []).length
  const latin = (content.match(/[A-Za-z]/g) || []).length
  return cjk > 30 && cjk * 4 > latin ? 'zh' : 'en'
}
