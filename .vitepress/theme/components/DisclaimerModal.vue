<script setup>
import { ref, onMounted, nextTick } from 'vue'

const STORAGE_KEY = 'exvs-disclaimer-v2026-12-26'

const ready = ref(false)
const accepted = ref(false)
const declined = ref(false)
const card = ref(null)

function lockScroll(lock) {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}

function readAccepted() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function accept() {
  try {
    localStorage.setItem(STORAGE_KEY, '1')
  } catch {}
  accepted.value = true
  lockScroll(false)
}

function decline() {
  declined.value = true
}

function reopen() {
  declined.value = false
}

onMounted(() => {
  if (readAccepted()) {
    accepted.value = true
  } else {
    lockScroll(true)
  }
  ready.value = true
  nextTick(() => {
    if (!accepted.value && card.value) card.value.focus()
  })
})
</script>

<template>
  <Teleport to="body">
    <div v-if="ready && !accepted" class="exvs-disclaimer-mask" role="dialog" aria-modal="true" aria-labelledby="exvs-disclaimer-title">
      <div ref="card" class="exvs-disclaimer-card" tabindex="-1">
        <div class="exvs-disclaimer-head">
          <h2 id="exvs-disclaimer-title">免责声明</h2>
          <span class="exvs-disclaimer-updated">最后更新：2026年12月26日</span>
        </div>

        <div v-if="!declined" class="exvs-disclaimer-body">
          <h3>一、本站性质：非官方爱好者资料站</h3>
          <p>本站是个人爱好者运营的非官方资料wiki，与 Bandai Namco Entertainment Inc.、Sunrise Inc.、创通·SUNRISE 以及《机动战士高达 EXTREME VS.》系列的任何发行商、开发商、街机运营商均不存在隶属、合作、赞助、认可或授权关系。本站发布的所有内容——包括但不限于MOD索引、修改教程、机体数据整理、工具说明——均不代表上述权利人的立场或意见。</p>
          <p>本站不以“官方”名义进行宣传，也不提供任何游戏本体、街机基板ROM、游戏可执行文件或发行商资产的下载。</p>

          <h3>二、版权归属</h3>
          <p>《机动战士高达 EXTREME VS.》系列及其关联作品的全部知识产权——包括游戏名称、机体设计、角色形象、美术素材、音乐、音效、商标、标识、界面设计及代码——均归 Bandai Namco Entertainment Inc.、Sunrise Inc. 及其他相关权利人所有。</p>
          <p>本站资料中涉及的游戏名称、机体名称、截图、图标等，仅在识别、说明与评论的必要范围内使用，不构成对权利人知识产权的挑战或主张。MOD制作者对其原创的修改代码、工具与文档保留相应权利；本站对转载内容尽可能标注来源与作者，但不对第三方内容的权属状态作任何保证。</p>

          <h3>三、关于MOD的性质与风险</h3>
          <p>本站所讨论的MOD均为第三方爱好者制作的非官方修改，并非由权利人或其授权方发布。MOD属于对游戏软件的非官方修改，可能：</p>
          <ul>
            <li>在游戏版本更新后失效或引发异常；</li>
            <li>与其他MOD产生冲突，导致游戏崩溃、画面错误或逻辑异常；</li>
            <li>触发反作弊机制或在线服务检测，进而影响账号、游戏访问权限或在线游玩能力；</li>
            <li>造成存档损坏、安装目录污染、时间损失或其他间接损害。</li>
          </ul>
          <p>是否使用MOD、使用何种MOD、在何种环境下使用，完全由使用者自行判断并自行承担全部风险。本站不编写、不审核、不保证任何MOD的安全性、稳定性或合法性，也不对因使用MOD而产生的任何直接或间接后果承担责任。</p>

          <h3>四、街机营运版本的特殊限制</h3>
          <p class="exvs-disclaimer-strong">本条为本wiki的核心限制，请务必阅读。</p>
          <p>《机动战士高达 EXTREME VS.2》系列包含多个修订版本，其中部分版本（如 EXVS2 INFINITE BOOST / EXVS2IB 及后续仍在街机厅或线上营运的版本）属于正在商业运营中的产品。</p>
          <p>本站资料仅面向已停止官方营运或已不再作为活跃在线服务运行的旧版本（如 Over Boost 及更早修订）。禁止将本站任何资料、工具或方法用于对仍在营运的街机版本进行修改、逆向、dump、破解或针对化利用。对这一限制的违反不仅涉及版权问题，还可能触及街机运营方及发行商的服务条款乃至相关法律。本站明确反对且不协助任何针对活跃营运版本的破解或非授权访问行为。</p>

          <h3>五、禁止商业使用</h3>
          <p>本站资料及所索引的MOD，仅限个人学习、研究与非商业性交流使用。禁止包括但不限于：</p>
          <ul>
            <li>将本站资料或MOD出售、出租、以付费内容形式分发；</li>
            <li>在网吧、街机厅或其他商业场所利用本站资料或MOD提供收费服务；</li>
            <li>将本站资料或MOD植入付费广告、以捐赠作为使用条件，或通过其获取任何直接或间接商业利益；</li>
            <li>以本站名义或所索引MOD的名义进行商业推广或品牌背书。</li>
          </ul>
          <p>任何转载、引用或基于本站资料的二次创作，须保留原作者署名与来源标注，且不得移除或规避本免责声明的限制。</p>

          <h3>六、无担保与责任限制</h3>
          <p>本站内容按“现状”（AS IS）提供，不附带任何明示或暗示的保证，包括但不限于准确性、完整性、适销性、特定用途适用性及不侵权的保证。游戏版本、工具兼容性、MOD可用性均可能在不通知的情况下发生变化，本站不对内容的时效性作出承诺。</p>
          <p>在适用法律允许的最大范围内，本站运营者不对因访问本站、依赖本站内容或使用所索引MOD而产生的任何损失或损害承担责任，包括但不限于存档丢失、设备损坏、账号受限、在线服务中断、利润损失或任何间接、附带、后果性损害。</p>

          <h3>七、侵权投诉与内容移除</h3>
          <p>本站尊重知识产权。如果您是游戏权利人、MOD作者或其他合法权益人，认为本站内容不当使用了您的受保护作品，请通过网站<a href="/contact" class="exvs-disclaimer-link">“联系”</a>页面提供权属证明与具体链接，本站将在核实后及时移除或修正相关内容。对于MOD作者的移除请求，同样适用此流程。</p>

          <h3>八、使用者义务</h3>
          <p>使用本站即表示您确认：</p>
          <ol>
            <li>您合法持有所涉及游戏软件的使用权，并理解MOD使用可能违反游戏官方的最终用户许可协议（EULA）或服务条款，相关后果由您自行承担；</li>
            <li>您已阅读并理解本免责声明的全部内容，特别是第四节关于街机营运版本的限制；</li>
            <li>您不会将本站资料用于任何商业目的或针对活跃营运版本的未授权修改；</li>
            <li>您自行判断所在司法管辖区对MOD、逆向工程及相关行为的法律立场，并自行承担合规责任。</li>
          </ol>

          <p class="exvs-disclaimer-note">本站为非官方EXVS2 MOD资料wiki，与Bandai Namco / Sunrise无关。资料仅供个人非商业研究，禁止用于仍在营运的街机版本。使用MOD风险自负，版权归原权利人所有。</p>
        </div>

        <div v-else class="exvs-disclaimer-body exvs-disclaimer-declined">
          <p>您已选择不同意本免责声明。必须同意后才能进入本站。</p>
          <p class="exvs-disclaimer-note">您可以重新阅读并选择同意。</p>
        </div>

        <div class="exvs-disclaimer-actions">
          <template v-if="!declined">
            <button class="exvs-disclaimer-btn" type="button" @click="decline">不同意，离开</button>
            <button class="exvs-disclaimer-btn exvs-disclaimer-primary" type="button" @click="accept">我已阅读并同意</button>
          </template>
          <template v-else>
            <button class="exvs-disclaimer-btn exvs-disclaimer-primary" type="button" @click="reopen">重新阅读</button>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.exvs-disclaimer-mask {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
}

.exvs-disclaimer-card {
  display: flex;
  flex-direction: column;
  width: min(760px, 100%);
  max-height: min(86vh, 900px);
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  outline: none;
  overflow: hidden;
}

.exvs-disclaimer-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
  padding: 18px 24px 12px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.exvs-disclaimer-head h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;
  border: 0;
}

.exvs-disclaimer-updated {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.exvs-disclaimer-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 24px 20px;
  font-size: 14px;
  line-height: 1.75;
  overscroll-behavior: contain;
}

.exvs-disclaimer-body h3 {
  margin: 18px 0 6px;
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  border: 0;
  padding: 0;
}

.exvs-disclaimer-body h3:first-child {
  margin-top: 0;
}

.exvs-disclaimer-body p {
  margin: 6px 0;
}

.exvs-disclaimer-link {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.exvs-disclaimer-link:hover {
  color: var(--vp-c-brand-2);
}

.exvs-disclaimer-body ul,
.exvs-disclaimer-body ol {
  margin: 6px 0;
  padding-left: 22px;
}

.exvs-disclaimer-body li {
  margin: 4px 0;
}

.exvs-disclaimer-strong {
  font-weight: 700;
  color: var(--vp-c-warning-1);
}

.exvs-disclaimer-note {
  margin-top: 16px !important;
  padding: 10px 14px;
  border-radius: 8px;
  background: var(--vp-c-default-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.exvs-disclaimer-declined {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 140px;
  font-size: 15px;
}

.exvs-disclaimer-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 14px 24px 18px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
}

.exvs-disclaimer-btn {
  padding: 8px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.exvs-disclaimer-btn:hover {
  background: var(--vp-c-default-soft);
}

.exvs-disclaimer-primary {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: #fff;
}

.exvs-disclaimer-primary:hover {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
}

@media (max-width: 640px) {
  .exvs-disclaimer-mask {
    padding: 0;
  }
  .exvs-disclaimer-card {
    width: 100%;
    max-height: 100vh;
    height: 100vh;
    border-radius: 0;
    border: 0;
  }
  .exvs-disclaimer-head,
  .exvs-disclaimer-body,
  .exvs-disclaimer-actions {
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>
