import type { Language } from '@/i18n/config'

interface Translation {
  title: string
  subtitle: string
  description: string
  posts: string
  tags: string
  about: string
  toc: string
}

export const ui: Record<Language, Translation> = {
  'de': {
    title: 'Yet another b... Useful notes.',
    subtitle: 'Entwicklung, nützliche Apps, Open Source',
    description: 'Persönlicher Blog: Entwicklung, nützliche Apps, Open Source und mehr.',
    posts: 'Beiträge',
    tags: 'Schlagwörter',
    about: 'Über',
    toc: 'Inhaltsverzeichnis',
  },
  'en': {
    title: 'Yet another b... Useful notes.',
    subtitle: 'Development, useful apps, open source',
    description: 'Personal blog: development, useful apps, open source and more.',
    posts: 'Posts',
    tags: 'Tags',
    about: 'About',
    toc: 'Table of Contents',
  },
  'es': {
    title: 'Yet another b... Useful notes.',
    subtitle: 'Desarrollo, aplicaciones útiles, código abierto',
    description: 'Blog personal: desarrollo, aplicaciones útiles, código abierto y más.',
    posts: 'Artículos',
    tags: 'Etiquetas',
    about: 'Sobre',
    toc: 'Índice',
  },
  'fr': {
    title: 'Yet another b... Useful notes.',
    subtitle: 'Développement, applications utiles, open source',
    description: 'Blog personnel : développement, applications utiles, open source et plus.',
    posts: 'Articles',
    tags: 'Étiquettes',
    about: 'À propos',
    toc: 'Table des matières',
  },
  'ja': {
    title: '再組版',
    subtitle: '印刷の美を甦らせる',
    description: 'Retypesetは、日本語では「再組版」と呼ばれる、Astroフレームワークをベースにした静的ブログテーマです。',
    posts: '記事',
    tags: 'タグ',
    about: '概要',
    toc: '目次',
  },
  'ko': {
    title: '재조판',
    subtitle: '판형의 아름다움을 재현하다',
    description: 'Retypeset은 Astro 프레임워크를 기반으로 한 정적 블로그 테마로, 한국어로는 "재조판"이라고 합니다.',
    posts: '게시물',
    tags: '태그',
    about: '소개',
    toc: '목차',
  },
  'pl': {
    title: 'Przeskład',
    subtitle: 'Ożywiając piękno typografii',
    description: 'Retypeset to statyczny motyw bloga oparty na frameworku Astro, w języku polskim znany jako "Przeskład".',
    posts: 'Artykuły',
    tags: 'Tagi',
    about: 'O stronie',
    toc: 'Spis treści',
  },
  'pt': {
    title: 'Retipografia',
    subtitle: 'Reviva a beleza da tipografia',
    description: 'Retypeset é um tema de blog estático baseado no framework Astro.',
    posts: 'Artigos',
    tags: 'Tags',
    about: 'Sobre',
    toc: 'Sumário',
  },
  'ru': {
    title: 'Yet another b... Useful notes.',
    subtitle: 'Разработка, полезные приложения, опенсорс',
    description: 'Личный блог: разработка, полезные приложения, опенсорс и много ещё чего.',
    posts: 'Посты',
    tags: 'Теги',
    about: 'О себе',
    toc: 'Оглавление',
  },
  'tr': {
    title: 'Yet another b... Useful notes.',
    subtitle: 'Geliştirme, kullanışlı uygulamalar, açık kaynak',
    description: 'Kişisel blog: geliştirme, kullanışlı uygulamalar, açık kaynak ve daha fazlası.',
    posts: 'Yazılar',
    tags: 'Etiketler',
    about: 'Hakkında',
    toc: 'İçindekiler',
  },
  'uk': {
    title: 'Yet another b... Useful notes.',
    subtitle: 'Розробка, корисні застосунки, опенсорс',
    description: 'Особистий блог: розробка, корисні застосунки, опенсорс та багато іншого.',
    posts: 'Пости',
    tags: 'Теги',
    about: 'Про мене',
    toc: 'Зміст',
  },
  'zh': {
    title: '重新编排',
    subtitle: '再现版式之美',
    description: 'Retypeset是一款基于Astro框架的静态博客主题，中文名为重新编排。',
    posts: '文章',
    tags: '标签',
    about: '关于',
    toc: '目录',
  },
  'zh-tw': {
    title: '重新編排',
    subtitle: '再現版式之美',
    description: 'Retypeset是一款基於Astro框架的靜態部落格主題，中文名為重新編排。',
    posts: '文章',
    tags: '標籤',
    about: '關於',
    toc: '目錄',
  },
}
