import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ru-RU',
  title: 'Учебные материалы',
  description: 'Конспекты и примеры',
  base: '/chatgpt-test/',
  markdown: { math: true },
  themeConfig: {
    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Алгоритмы и структуры данных (ЭАД)', link: '/ead-algorithms/' },
      { text: 'Тест', link: '/test' }
    ],
    sidebar: {
      '/ead-algorithms/': [
        { text: 'Курс', items: [{ text: 'Программа курса', link: '/ead-algorithms/' }] },
        { text: '1. Введение', items: [
          { text: 'Лекция', link: '/ead-algorithms/01-lecture' },
          { text: 'Семинар', link: '/ead-algorithms/01-seminar' },
          { text: 'Домашняя работа', link: '/ead-algorithms/01-homework' }
        ] },
        { text: '2. Асимптотический анализ', items: [
          { text: 'Лекция', link: '/ead-algorithms/02-lecture' },
          { text: 'Семинар', link: '/ead-algorithms/02-seminar' },
          { text: 'Домашняя работа', link: '/ead-algorithms/02-homework' }
        ] }
      ],
      '/': [{ text: 'Материалы', items: [
        { text: 'Алгоритмы и структуры данных (ЭАД)', link: '/ead-algorithms/' },
        { text: 'Тестовая страница', link: '/test' }
      ] }]
    },
    search: { provider: 'local' },
    outline: { label: 'На этой странице' },
    docFooter: { prev: 'Предыдущая', next: 'Следующая' }
  }
})
