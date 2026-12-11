import { defineConfig } from 'vitepress';
import { chapters, groups } from '../../scripts/catalog.mjs';
import { syncContent, root } from '../../scripts/sync-content.mjs';
import path from 'node:path';
import { parenthesizedMath } from '../../scripts/parenthesized-math.mjs';
import { hessianCallouts } from '../../scripts/hessian-callouts.mjs';
import { imageWidths } from '../../scripts/image-widths.mjs';
import { algorithmWalkthroughs } from '../../scripts/algorithm-walkthroughs.mjs';
import { agentEvaluation } from '../../scripts/agent-evaluation.mjs';
import { pytorchLab } from '../../scripts/pytorch-lab.mjs';
import { pytorchContent } from '../../scripts/pytorch-content.mjs';

import { dockerPractice } from '../../scripts/docker-practice.mjs';
import { dockerPracticeCards } from '../../scripts/docker-practice-card.mjs';
import { javaMethodsDemo } from '../../scripts/java-methods-demo.mjs';
import { mavenDirectory } from '../../scripts/maven-directory.mjs';

const base = process.env.SITE_BASE || '/';

export default defineConfig({
  lang: 'zh-CN',
  title: 'Agent For Dummies',
  description: 'Agent、RAG、大模型与计算机基础的开源学习笔记。',
  base,
  cleanUrls: true,
  appearance: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}logo.png` }],
    ['meta', { name: 'theme-color', content: '#ffffff' }]
  ],
  markdown: {
    math: true,
    image: { lazyLoading: true },
    config(md) {
      md.set({ html: false });
      md.use(parenthesizedMath);
      md.use(hessianCallouts);
      // Register last: this rule runs directly after inline parsing, before callouts.
      md.use(imageWidths);
      md.use(algorithmWalkthroughs);
      md.use(agentEvaluation);
      md.use(pytorchLab);
      md.use(dockerPracticeCards);
      md.use(javaMethodsDemo);
      md.use(mavenDirectory);
    }
  },
  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'Agent For Dummies',
    nav: [
      { text: '首页', link: '/' },
      { text: '文档目录', link: '/catalog' },
      { text: '编程实战', link: '/practice' }
    ],
    sidebar: groups.map(group => ({
      text: group.title,
      items: chapters.filter(chapter => group.ids.includes(chapter.id)).map(chapter => ({
        text: `${String(chapter.id).padStart(2, '0')}　${chapter.title}`,
        link: chapter.link,
        ...(chapter.children.length ? { items: chapter.children.map(note => ({ text: note.title, link: note.link })) } : {})
      }))
    })),
    outline: { level: [2, 3], label: '本页目录' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/agent-for-dummys/Agent-For-Dummies' }],
    editLink: {
      pattern: ({ frontmatter }) => frontmatter.source ? `https://github.com/MorningRainn/Agent-For-Dummies/edit/main/${encodeURI(frontmatter.source)}` : '',
      text: '在 GitHub 编辑此页'
    },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '章节',
    outlineTitle: '本页目录',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '切换日间与夜间主题',
    lightModeSwitchTitle: '切换到日间',
    darkModeSwitchTitle: '切换到夜间',
    notFound: { title: '页面未找到', quote: '可以从目录继续阅读。', linkLabel: '返回首页', linkText: '返回首页' },
    search: {
      provider: 'local',
      options: {
        detailedView: false,
        disableDetailedView: true,
        translations: {
          button: { buttonText: '搜索笔记', buttonAriaLabel: '全文搜索笔记' },
          modal: {
            displayDetails: '显示正文预览',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        },
        miniSearch: {
          options: {
            storeFields: ['title', 'titles', 'text'],
            tokenize(text) {
              const normalized = text.normalize('NFKC').toLowerCase();
              const terms = new Set<string>();
              for (const item of new Intl.Segmenter('zh-CN', { granularity: 'word' }).segment(normalized)) {
                if (item.isWordLike) terms.add(item.segment);
              }
              for (const run of normalized.match(/[\p{Script=Han}]+/gu) || []) {
                const chars = [...run];
                for (let size = 2; size <= 3; size++) {
                  for (let start = 0; start + size <= chars.length; start++) terms.add(chars.slice(start, start + size).join(''));
                }
              }
              return [...terms];
            }
          },
          searchOptions: { combineWith: 'AND', prefix: true, fuzzy: false, boost: { title: 5, titles: 2, text: 1 } }
        }
      }
    }
  },
  vite: {
    server: { host: '127.0.0.1', port: 4173, strictPort: true, headers: { 'X-Agent-For-Dummies': 'local' } },
    envDir: root,
    plugins: [pytorchContent(root), dockerPractice(root), {
      name: 'sync-repository-notes',
      configureServer(server) {
        server.middlewares.use('/__local-learning', (_request, response) => {
          response.setHeader('Content-Type', 'application/json');
          response.setHeader('Cache-Control', 'no-store');
          response.end(JSON.stringify({ service: 'agent-for-dummies-site' }));
        });
        const sources = ['HOMEPAGE.md', 'HOMEPAGE_EN.md', 'docs', 'assets'].map(file => path.join(root, file));
        server.watcher.add(sources);
        let pending = Promise.resolve();
        server.watcher.on('all', (event, file) => {
          if (['change', 'add', 'unlink'].includes(event) && sources.some(source => file === source || file.startsWith(source + path.sep))) {
            pending = pending.then(() => syncContent()).catch(error => server.config.logger.error(String(error)));
          }
        });
      }
    }]
  }
});
