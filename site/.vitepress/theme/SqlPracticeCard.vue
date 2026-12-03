<script setup lang="ts">
import {computed} from 'vue';
import questions from '../../../exercises/sql/questions.json';
const props = withDefaults(defineProps<{id: string; showAnswer?: boolean}>(), {showAnswer: false});
const task = computed(() => questions.find(q => q.id === props.id));
</script>

<template>
  <section v-if="task" class="sql-card" :aria-label="task.title">
    <header><span>题目描述</span><a :href="task.url" target="_blank" rel="noopener noreferrer" :aria-label="'在官网做题：'+task.title">做题</a></header>
    <div class="sql-body">
      <h3>第 {{task.number}} 题 · {{task.title}}</h3>
      <p>{{task.question}}</p>
      <details v-if="showAnswer" :key="id">
        <summary>查看答案与中文解析</summary>
        <p>{{task.analysis}}</p>
        <pre><code>{{task.answer}}</code></pre>
        <a :href="task.url+'#querydiv'" target="_blank" rel="noopener noreferrer">查看官网原题与讨论</a>
      </details>
    </div>
  </section>
</template>

<style scoped>
.sql-card{margin:24px 0;border:1px solid var(--vp-c-divider);border-radius:10px;background:var(--vp-c-bg);overflow:hidden}
header{display:flex;justify-content:space-between;align-items:center;padding:8px 16px;background:var(--vp-c-bg-soft);border-bottom:1px solid var(--vp-c-divider)}
header>span{padding:6px 0;border-bottom:2px solid var(--vp-button-brand-bg);font-size:1rem}
header a{padding:7px 16px;border-radius:7px;background:var(--vp-button-brand-bg);color:var(--vp-button-brand-text);font-weight:600;text-decoration:none;white-space:nowrap}
header a:hover{background:var(--vp-button-brand-hover-bg)}
.sql-body{padding:20px 24px}.sql-body h3{margin:0 0 12px;font-size:1.2rem;line-height:1.6}.sql-body p{margin:12px 0;line-height:1.9;font-size:1rem;color:var(--vp-c-text-2);overflow-wrap:anywhere}
details{margin-top:20px;border-top:1px solid var(--vp-c-divider);padding-top:16px}summary{cursor:pointer;color:var(--vp-c-brand-1);font-size:1rem}
pre{margin:16px 0;padding:18px;background:var(--vp-code-block-bg);border-radius:8px;overflow:auto;line-height:1.65;font-size:.9rem;tab-size:4}code{font-family:var(--vp-font-family-mono);white-space:pre}
details a{color:var(--vp-c-brand-1);text-decoration:underline}a:focus-visible,summary:focus-visible{outline:2px solid var(--vp-c-brand-1);outline-offset:4px}
@media(max-width:600px){.sql-body{padding:16px}pre{padding:12px}}
</style>
