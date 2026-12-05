<script setup lang="ts">
import {computed, ref, watch} from 'vue';
import {createStudentModel, defaultName, defaultSchool, instanceCode, staticCode, javaTokens} from './method-demo.mjs';

const Student = createStudentModel();
const name = ref(defaultName), school = ref(defaultSchool);
const instanceOutput = ref<string | null>(null), staticOutput = ref<string | null>(null);
const instanceSource = computed(() => instanceCode(name.value));
const staticSource = computed(() => staticCode(school.value));
const copied = ref({instance: '', static: ''});
function runInstance() {
  const student = new Student();
  student.name = name.value;
  instanceOutput.value = student.introduce();
}
function runStatic() {
  Student.school = school.value;
  staticOutput.value = Student.showSchool();
}
async function copy(kind: 'instance' | 'static') {
  try {
    await navigator.clipboard.writeText(kind === 'instance' ? instanceSource.value : staticSource.value);
    copied.value[kind] = '已复制';
  } catch {
    copied.value[kind] = '请手动复制';
  }
}
function reset() {
  name.value = defaultName; school.value = defaultSchool;
  Student.school = defaultSchool;
  instanceOutput.value = null; staticOutput.value = null;
  copied.value = {instance: '', static: ''};
}
watch(name, () => {instanceOutput.value = null; copied.value.instance = '';});
watch(school, () => {staticOutput.value = null; copied.value.static = '';});
</script>

<template>
  <section class="java-methods-demo" aria-label="静态方法与非静态方法交互演示">
    <div class="methods-grid">
      <section class="method-panel" aria-labelledby="java-instance-title">
        <header>
          <h5 id="java-instance-title">非静态方法</h5>
          <p>先创建对象，再通过对象调用</p>
        </header>
        <label class="method-input"><span>姓名</span><input v-model="name" maxlength="32" aria-label="学生姓名" /></label>
        <div class="method-code">
          <div class="code-toolbar">
            <span class="code-language"><span aria-hidden="true">&lt;/&gt;</span> Java</span>
            <div class="code-actions">
              <button type="button" class="copy-button" aria-label="复制非静态方法示例" @click="copy('instance')">{{copied.instance || '复制'}}</button>
              <button type="button" class="run-button" aria-label="运行非静态方法示例" @click="runInstance"><span aria-hidden="true">▶</span> 运行</button>
            </div>
          </div>
          <pre><code><span v-for="(token, i) in javaTokens(instanceSource)" :key="i" :class="token.tone">{{token.text}}</span></code></pre>
        </div>
        <div class="method-result">
          <div class="result-heading"><span>运行结果</span><span v-if="instanceOutput !== null" class="call-path">s.introduce()</span></div>
          <pre role="status" aria-live="polite" aria-atomic="true" data-testid="instance-output" :class="{waiting: instanceOutput === null}">{{instanceOutput === null ? '点击运行查看输出' : instanceOutput || '（空字符串）'}}</pre>
        </div>
      </section>

      <section class="method-panel" aria-labelledby="java-static-title">
        <header>
          <h5 id="java-static-title">静态方法</h5>
          <p>通过类名直接调用</p>
        </header>
        <label class="method-input"><span>学校</span><input v-model="school" maxlength="40" aria-label="学校名称" /></label>
        <div class="method-code">
          <div class="code-toolbar">
            <span class="code-language"><span aria-hidden="true">&lt;/&gt;</span> Java</span>
            <div class="code-actions">
              <button type="button" class="copy-button" aria-label="复制静态方法示例" @click="copy('static')">{{copied.static || '复制'}}</button>
              <button type="button" class="run-button" aria-label="运行静态方法示例" @click="runStatic"><span aria-hidden="true">▶</span> 运行</button>
            </div>
          </div>
          <pre><code><span v-for="(token, i) in javaTokens(staticSource)" :key="i" :class="token.tone">{{token.text}}</span></code></pre>
        </div>
        <div class="method-result">
          <div class="result-heading"><span>运行结果</span><span v-if="staticOutput !== null" class="call-path">Student.showSchool()</span></div>
          <pre role="status" aria-live="polite" aria-atomic="true" data-testid="static-output" :class="{waiting: staticOutput === null}">{{staticOutput === null ? '点击运行查看输出' : staticOutput || '（空字符串）'}}</pre>
        </div>
      </section>
    </div>
    <footer><button type="button" @click="reset">重置演示</button></footer>
  </section>
</template>

<style scoped>
.java-methods-demo{margin:24px 0 32px;--method-blue:var(--vp-c-brand-1);font-size:1rem;line-height:1.7}
.methods-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.method-panel{min-width:0;display:flex;flex-direction:column;padding:22px 18px;border:1px solid var(--vp-c-divider);border-radius:16px;background:var(--vp-c-bg)}
.method-panel header h5{margin:0;font-size:1.15rem;line-height:1.6;font-weight:650;letter-spacing:0}
.method-panel header p{margin:8px 0 18px;color:var(--vp-c-text-2);font-size:.95rem;line-height:1.7}
.method-input{display:flex;align-items:center;gap:12px;margin-bottom:18px;color:var(--vp-c-text-2);font-size:.95rem}
.method-input>span{flex:none;white-space:nowrap}
.method-input input{width:100%;min-width:0;min-height:38px;border:1px solid var(--vp-c-divider);border-radius:7px;padding:6px 10px;background:var(--vp-c-bg);color:var(--vp-c-text-1);font:inherit}
.method-code{overflow:hidden;border:1px solid var(--vp-c-divider);border-radius:15px;background:var(--vp-c-bg-soft)}
.code-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 14px 0;font-size:.9rem;line-height:1.5}
.code-language{display:inline-flex;gap:10px;align-items:center;font-weight:600;white-space:nowrap}.code-language>span{font-family:var(--vp-font-family-mono);font-size:1rem}
.code-actions{display:flex;gap:5px;align-items:center}
.code-actions button,footer button{border-radius:6px;padding:5px 9px;font:inherit;line-height:1.5;cursor:pointer;white-space:nowrap}
.copy-button{color:var(--vp-c-text-2)}.copy-button:hover{color:var(--vp-c-text-1);background:var(--vp-c-default-soft)}
.run-button{background:var(--vp-button-brand-bg);color:var(--vp-button-brand-text)}.run-button:hover{background:var(--vp-button-brand-hover-bg)}.run-button span{font-size:.7rem;margin-right:4px}
.method-code pre{margin:0;padding:20px 16px;overflow:auto;background:transparent;line-height:1.9;font-size:.9rem;tab-size:4}
.method-code code{font:inherit;font-family:var(--vp-font-family-mono);background:none;padding:0;color:var(--vp-c-text-1);white-space:pre}
.type{color:#7250bc}.keyword{color:#c14c8b}.string{color:#39854d}.method{color:#6b47c5}.field{color:#b47b10}
.method-result{margin-top:auto;padding-top:22px}.result-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:16px;border-top:1px solid var(--vp-c-divider);font-size:.9rem;color:var(--vp-c-text-2)}
.call-path{font-family:var(--vp-font-family-mono);font-size:.8rem;overflow-wrap:anywhere}
.method-result pre{margin:10px 0 0;min-height:52px;padding:12px;border-radius:7px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1);font:1rem/1.7 var(--vp-font-family-mono);white-space:pre-wrap;overflow-wrap:anywhere}
.method-result pre.waiting{font-family:var(--vp-font-family-base);color:var(--vp-c-text-3);font-size:.9rem}
footer{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-top:12px;font-size:.85rem;color:var(--vp-c-text-2)}footer button{color:var(--method-blue);flex:none}footer button:hover{background:var(--vp-c-bg-soft)}
input:focus-visible,button:focus-visible{outline:2px solid var(--method-blue);outline-offset:3px}
:global(.dark) .type,:global(.dark) .method{color:#bd9df7}:global(.dark) .keyword{color:#ee9bc9}:global(.dark) .string{color:#8bc890}:global(.dark) .field{color:#e4bc72}
@media(max-width:760px){.methods-grid{grid-template-columns:minmax(0,1fr)}.method-panel{padding:18px 16px}footer{align-items:flex-start}.method-code pre{font-size:.88rem}}
</style>
