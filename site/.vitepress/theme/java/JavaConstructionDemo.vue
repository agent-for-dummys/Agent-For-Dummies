<script setup lang="ts">
import {computed, nextTick, ref} from 'vue';
import {constructionLines, constructionTokens, createConstructionTrace} from './construction-trace.mjs';
const trace = createConstructionTrace();
const cursor = ref(-1);
const codePanel = ref<HTMLElement>();
const current = computed(() => trace[cursor.value] || null);
const finished = computed(() => cursor.value === trace.length - 1);
const output = computed(() => current.value?.output.join('\n') || '');
async function advance() {
  cursor.value = finished.value ? 0 : cursor.value + 1;
  await nextTick();
  const panel = codePanel.value;
  const active = panel?.querySelector<HTMLElement>('[data-current="true"]');
  if (!panel || !active) return;
  const top = active.offsetTop;
  if (top < panel.scrollTop || top + active.offsetHeight > panel.scrollTop + panel.clientHeight) {
    panel.scrollTop = Math.max(0, top - panel.clientHeight / 2);
  }
}
</script>

<template>
  <section class="java-construction-demo" aria-label="Animal 与 Dog 构造过程逐行演示">
    <div ref="codePanel" class="construction-code" role="region" aria-label="代码与当前执行行">
      <pre><code><span v-for="(source, index) in constructionLines" :key="index" class="construction-line" :class="{active: current?.line === index+1}" :data-current="current?.line === index+1 ? 'true' : undefined" :aria-current="current?.line === index+1 ? 'step' : undefined"><span class="line-number" aria-hidden="true">{{index+1}}</span><span class="line-content"><span v-for="(token, i) in constructionTokens(source)" :key="i" :class="token.tone">{{token.text}}</span><span v-if="current?.line === index+1" class="line-analysis">// {{current.analysis}}</span></span></span></code></pre>
    </div>
    <div class="construction-bottom">
      <button type="button" class="construction-next" :aria-label="finished ? '重新演示' : '下一步'" :title="finished ? '重新演示' : '下一步'" @click="advance"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-6-6 6 6-6 6"/></svg></button>
      <pre class="construction-output" role="log" aria-label="实时输出" aria-live="polite" aria-atomic="true" data-testid="construction-output">{{output}}</pre>
    </div>
  </section>
</template>

<style scoped>
.java-construction-demo{margin:24px 0 32px}
.construction-code{position:relative;max-height:480px;overflow:auto;border:1px solid var(--vp-c-divider);border-radius:9px;background:var(--vp-code-block-bg);color:var(--vp-c-text-1)}
.java-construction-demo .construction-code pre{margin:0;padding:16px 12px;overflow:visible;border:0;border-radius:0;background:transparent;font:13px/1.8 var(--vp-font-family-mono);tab-size:4}
.java-construction-demo .construction-code code{display:block;width:max-content;min-width:100%;padding:0;font:inherit;background:none;color:inherit}
.construction-line{display:flex;position:relative;min-height:1.75em;border-radius:5px}
.line-number{flex:none;width:30px;padding-right:10px;color:var(--vp-c-text-3);text-align:right;user-select:none}
.line-content{flex:1;min-width:0;padding-right:12px;white-space:pre}
.construction-line.active{background:var(--vp-c-brand-soft);box-shadow:inset 3px 0 var(--vp-c-brand-1)}.active .line-number{color:var(--vp-c-brand-1)}
.line-analysis{display:block;padding-left:4ch;font-family:var(--vp-font-family-base);font-size:13px;line-height:1.8;color:var(--vp-c-text-2);white-space:normal;max-width:68ch}
.keyword{color:#c14c8b}.type{color:#7250bc}.string{color:#39854d}.number{color:#b47b10}.annotation{color:#6b47c5}.comment{color:var(--vp-c-text-3)}
:global(.dark) .keyword{color:#ee9bc9}:global(.dark) .type,:global(.dark) .annotation{color:#bd9df7}:global(.dark) .string{color:#8bc890}:global(.dark) .number{color:#e4bc72}
.construction-bottom{display:flex;align-items:flex-start;gap:14px;margin-top:14px}
.construction-next{display:grid;place-items:center;flex:none;width:42px;height:42px;padding:0;border:1px solid var(--vp-c-divider);border-radius:50%;background:var(--vp-c-bg);color:var(--vp-c-brand-1);cursor:pointer}
.construction-next:hover{background:var(--vp-c-bg-soft);border-color:var(--vp-c-brand-1)}.construction-next:focus-visible{outline:2px solid var(--vp-c-brand-1);outline-offset:4px}
.construction-next svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.java-construction-demo .construction-output{flex:1;min-width:0;min-height:106px;box-sizing:border-box;margin:0;padding:13px 16px;border:1px solid var(--vp-c-divider);border-radius:9px;background:var(--vp-code-block-bg);color:var(--vp-c-text-1);font:13px/1.8 var(--vp-font-family-mono);white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:600px){.java-construction-demo .construction-code pre{font-size:12px;padding:12px 6px}.line-number{width:26px;padding-right:8px}.construction-bottom{gap:10px}.construction-next{width:38px;height:38px}.java-construction-demo .construction-output{padding:10px 12px;font-size:12px}}
</style>
