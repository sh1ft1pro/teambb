export interface StreamerItem {
  name: string;
  channel: string;
  label: string;
  priority: number; // Чем выше — тем приоритетнее в автовыборе
}

export const siteConfig = {
  siteName: 'ShiftHQ',
  tagline: 'CS2 Esports Portal',

  // Верхняя неоновая плашка техработ
  maintenance: {
    active: false,
    text: 'Ведутся технические работы на платформе ShiftHQ',
  },

  // Рубильник объявления прямо НАД стримом на главной
  announcement: {
    active: true,
    badge: 'ОБЪЯВЛЕНИЕ',
    text: '🎄 С наступающим Новым годом! Спасибо, что читаете ShiftHQ — впереди ещё больше разборов и турниров CS2.',
    link: '/about',
    linkText: 'Подробнее →',
  },

  // Крупный партнёрский блок (поддерживает картинку)
  adBanner: {
    active: true,
    title: 'FACELINE LAUNCHER — Сезон 2026',
    subtitle: 'Матчмейкинг CS2 с ELO-системой, кастомными лобби и другими функциями.',
    image: '/ShiftHQ/images/FACELINE_banner.jpg', // Вставь путь, например '/shiftHQ/banner.jpg', когда загрузишь в public/
    link: 'https://sh1ft1pro.github.io/FACELINE-LAUNCHER/',
    cta: 'Перейти на платформу →',
  },

  // Опросник в центре главной (как на HLTV)
  poll: {
    active: true,
    id: 'poll-2026-top1',
    question: 'Кто заберёт следующий мажор?',
    options: [
      { id: 'spirit', label: 'Team Spirit', baseVotes: 0 },
      { id: 'vitality', label: 'Team Vitality', baseVotes: 0 },
      { id: 'furia', label: 'FURIA', baseVotes: 0 },
      { id: 'falcons', label: 'Team Falcons', baseVotes: 0 },
      { id: 'navi', label: 'Natus Vincere', baseVotes: 0 },
      { id: 'ww team', label: 'WW TEAM', baseVotes: 0 },
      { id: '1 win', label: '1 WIN', baseVotes: 0 },
    ],
  },

  // Стримы: главный и быстрый список про-каналов
  streams: {
    mainChannel: 'sh1ft1pro',
    channels: [
      { name: 'ESL CS', channel: 'esl_csgo', label: 'Tournament', priority: 95 },
      { name: 'PGL', channel: 'pgl', label: 'Major / Live', priority: 100 },
      { name: 'BLAST', channel: 'blastpremier', label: 'Broadcast', priority: 90 },
      { name: 'sh1ft1pro', channel: 'sh1ft1pro', label: 'ShiftHQ', priority: 70 },
    ] as StreamerItem[],
  },

  // Профиль для страницы «О проекте»
  profile: {
    nickname: 'sh1ft1pro',
    role: 'Основатель ShiftHQ (IGL / AWP)',
    bio: 'ShiftHQ — независимый киберспортивный портал по Counter-Strike 2. Мы собираем новости, тактические разборы, полезные конфиги, записи стримов и демки в одном удобном интерфейсе в духе HLTV.',
    socials: {
      twitch: 'https://twitch.tv/sh1ft1pro',
      youtube: 'https://www.youtube.com/@sh1ft1pro',
      telegram: 'https://t.me/sh1ftHQ_bot',
      faceit: 'https://www.faceit.com',
    },
    cs2Settings: {
      resolution: '1280×960 (4:3 Stretched)',
      sensitivity: '2.3 @ 400 DPI (eDPI 920)',
      zoomSensitivity: '1.0',
      crosshairCode: 'CSGO-O4J7P-t9W2v-X5k8N-r3M6Q-a8B2C',
    },
    devices: {
      mouse: 'Ardor gaming renegade',
      keyboard: 'Defender G PRO',
      monitor: 'Xiomi (144 Hz)',
    },
  },

  // Настройки Giscus (комментарии и чат сообщества)
  giscus: {
    repo: 'sh1ft1pro/ShiftHQ',
    repoId: 'R_kgDOVccawQ',
    category: 'Announcements',
    categoryId: 'DIC_kwDOVccawc4DNutn',
  },
};
