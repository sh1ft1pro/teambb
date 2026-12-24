export interface ProjectItem {
  id: string;
  name: string;
  badge: string;
  status: string;
  description: string;
  stack: string[];
  repoUrl: string;
  priority: number;
}

export const siteConfig = {
  siteName: 'Team BB',
  fullName: 'Team Big Brains',
  tagline: 'Robotics & Software Engineering',

  // Верхняя плашка техработ
  maintenance: {
    active: false,
    text: 'Обновляем документацию и репозитории Team Big Brains',
  },

  // Верхнее объявление на главной (можно включать во время трансляций Eurobot)
  announcement: {
    active: true,
    badge: 'TEAM BB',
    text: 'Инженерный портал команды Team Big Brains: автономная робототехника, Eurobot, встраиваемые системы и софт.',
    link: '/projects',
    linkText: 'Наши проекты →',
  },

  // Официальные проекты команды (витрина в стиле Valve)
  projects: {
    items: [
      {
        id: 'rem',
        name: 'Платформа REM',
        badge: 'Robotics / Hardware',
        status: 'В активной разработке',
        description: 'Модульная робототехническая база с системой датчиков, управлением приводами и телеметрией в реальном времени.',
        stack: ['C++', 'Arduino / MCU', 'CAD / 3D', 'Схемотехника'],
        repoUrl: 'https://github.com',
        priority: 100,
      },
      {
        id: 'robo-rishka',
        name: 'Робо-ришка (Eurobot)',
        badge: 'Competition Robot',
        status: 'Соревновательный прототип',
        description: 'Автономный робот для выполнения игровых задач на поле: объезд препятствий, захват объектов и точное позиционирование.',
        stack: ['C++', 'Python', 'Кинематика', 'Лидары / Энкодеры'],
        repoUrl: 'https://github.com',
        priority: 95,
      },
      {
        id: 'bb-tools',
        name: 'Team BB Bots & Utilities',
        badge: 'Software / Automation',
        status: 'Релиз v1.0',
        description: 'Набор программных инструментов, Telegram-ботов для координации команды и утилит для отладки телеметрии.',
        stack: ['Python', 'TypeScript', 'Astro', 'GitHub Actions'],
        repoUrl: 'https://github.com',
        priority: 85,
      },
    ] as ProjectItem[],
  },

  // Профиль команды для страницы «О команде»
  profile: {
    teamName: 'Team Big Brains (Team BB)',
    role: 'Команда инженеров, программистов и робототехников',
    bio: 'Team Big Brains — инженерно-разработческая команда, создающая автономных роботов для соревнований уровня Eurobot, встраиваемую электронику и прикладное программное обеспечение. Мы делаем упор на открытые исходники, надёжную механику и чистый код.',
    socials: {
      github: 'https://github.com',
      youtube: 'https://youtube.com',
      telegram: 'https://t.me',
    },
    techStack: {
      languages: 'C++, Python, TypeScript / JS',
      hardware: 'Arduino, ESP32, STM32, датчики расстояния и энкодеры',
      cadAndFab: '3D-моделирование (STL/STEP), FDM-печать, пайка плат',
      software: 'Astro, Tailwind CSS, Linux, Git, Telegram Bot API',
    },
    achievements: [
      'Разработка автономных роботов для соревнований Eurobot',
      'Проектирование собственных робототехнических платформ REM и Робо-ришка',
      'Создание open-source утилит, ботов и веб-платформ',
    ],
  },

  // Настройки Giscus (комментарии и обсуждения)
  giscus: {
    repo: 'sh1ft1pro/teambb',
    repoId: 'R_kgDOVccawQ',
    category: 'Announcements',
    categoryId: 'DIC_kwDOVccawc4DNutn',
  },
};
