export interface ResumeCard {
  id: number;
  type: string;
  title: string;
  subtitle?: string;
  description?: string;
  content?: any;
  isSuperLike?: boolean;
}

export const resumeCards: ResumeCard[] = [
  {
    id: 1,
    type: "intro",
    title: "Junior Product & Communications Specialist",
    description: "Развиваю продукты, нахожу точки роста и умею упаковывать идеи так, чтобы в них хотелось инвестировать — временем, вниманием и деньгами.",
    content: {
      highlights: [
        "Product mindset",
        "Market analysis",
        "CustDev",
        "Presentation skills"
      ]
    }
  },
  {
    id: 2,
    type: "experience",
    title: "СПАО «Ингосстрах»",
    subtitle: "Junior Product Manager (страхование жилья)",
    description: "Работаю с продуктом, который защищает дома — и развиваю его так, чтобы он находил новых пользователей.",
    content: {
      points: [
        "Масштабирую продукт через новые каналы и партнёрства",
        "Провожу CustDev и тестирую гипотезы",
        "Считаю юнит-экономику и бизнес-модель",
        "Ставлю задачи разработке",
        "Работу с агентствами и агрегаторами"
      ]
    }
  },
  {
    id: 3,
    type: "project",
    title: "Product Development",
    subtitle: "Oral Care, SPLAT",
    description: "Создала продуктовую концепцию с нуля — от анализа рынка до публичной защиты.",
    isSuperLike: true,
    content: {
      points: [
        "Анализ глобальных трендов (вкл. Южную Корею)",
        "Сегментация ЦА и пользовательские сценарии",
        "Качественные и количественные исследования",
        "Питч перед аудиторией 50+ человек"
      ],
      tag: "Проект ожидает запуска 🚀"
    }
  },
  {
    id: 4,
    type: "skills",
    title: "Навыки",
    content: {
      hardSkills: {
        title: "Hard skills",
        items: [
          "Анализ рынка и конкурентов",
          "CustDev (качественные и количественные интервью)",
          "Unit-экономика (базовый уровень)",
          "Excel (базовый)"
        ]
      },
      tools: {
        title: "Tools",
        items: [
          "PowerPoint / Canva (продвинутый)",
          "Word"
        ]
      },
      softSkills: {
        title: "Soft skills",
        items: [
          "Адаптивность",
          "Самодисциплина",
          "Быстрая обучаемость"
        ]
      }
    }
  },
  {
    id: 5,
    type: "achievements",
    title: "Достижения",
    content: {
      items: [
        "Защита продуктового проекта перед 50+ слушателями",
        "Разработка обучающего продукта (бизнес-игра)",
        "Опыт работы с реальными бизнес-задачами и партнёрами"
      ]
    }
  },
  {
    id: 6,
    type: "education",
    title: "Образование",
    content: {
      main: {
        institution: "МГУ им. М.В. Ломоносова",
        program: "Предпринимательство и управление бизнесом",
        years: "2023–2027"
      },
      additional: [
        "BONNIE&SLIDE — дизайн презентаций",
        "REFORMA LAB — ораторское мастерство",
        "Campus Finance — Private Equity & VC"
      ]
    }
  },
  {
    id: 7,
    type: "personality",
    title: "Почему мы смэтчимся?",
    description: "Если вам нужен человек, который быстро учится, берет ответственность и не боится неопределенности — свайп вправо будет хорошим решением.",
    content: {
      traits: [
        "Высокая мотивация",
        "Ответственность",
        "Гибкость",
        "Пунктуальность"
      ]
    }
  }
];
