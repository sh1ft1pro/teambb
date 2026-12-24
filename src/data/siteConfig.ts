export const siteConfig = {
  siteName: 'Team BB',
  fullName: 'Team Big Brains',
  tagline: 'Robotics & Software Engineering',

  // Верхняя плашка техработ
  maintenance: {
    active: false,
    text: 'Обновляем документацию и репозитории Team Big Brains',
  },

  // Верхнее объявление на главной
  announcement: {
    active: true,
    badge: 'TEAM BB',
    text: 'Инженерный портал команды Team Big Brains: автономная робототехника, Eurobot, встраиваемые системы и софт.',
    link: '/projects',
    linkText: 'Наши проекты →',
  },

  // Профиль команды для главной и страницы «О команде»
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

  // Настройки Giscus (комментарии и обсуждения для sh1ft1pro/teambb)
  giscus: {
    repo: 'sh1ft1pro/teambb',
    repoId: 'R_kgDOWelwzA',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWelwzM4DORXb',
  },
};
