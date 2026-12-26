import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ru-RU',
  title: 'Учебные материалы',
  description: 'Конспекты и примеры',
  base: '/chatgpt-test/',
  markdown: { math: true },
  themeConfig: {
    nav: [{ text: 'Главная', link: '/' }, { text: 'Тест', link: '/test' }],
    sidebar: [{ text: 'Материалы', items: [{ text: 'Тестовая страница', link: '/test' }] }],
    search: { provider: 'local' },
    outline: { label: 'На этой странице' },
    docFooter: { prev: 'Предыдущая', next: 'Следующая' }
  }
})
