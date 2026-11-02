import { format as formatFns } from "date-fns";
import { uz, ru, enUS } from "date-fns/locale";

export type Language = "uz" | "ru" | "en";

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: "uz", label: "O'zbek", flag: "🇺🇿" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

export const translations = {
  uz: {
    nav: {
      blog: "Blog",
      brandName: "Shohruz",
      brandSub: "blogi",
      toggleTheme: "Ko'rinishni o'zgartirish",
      menuOpen: "Menyuni ochish",
      menuClose: "Menyuni yopish",
      selectLanguage: "Tilni tanlang",
    },
    hero: {
      roles: ["Frontend dasturchi", "Software Engineer", "Frontend o'qituvchi"],
      bio: "Shaxsiy fikrlarim va o'rganayotgan narsalarimni sizlar bilan ham bo'lishmoqchiman.",
      readBlog: "Blogni o'qish",
      subscribe: "Obuna bo'lish",
    },
    latestPosts: {
      title: "So'nggi maqolalar",
      subtitle: "Blogdagi eng yangi yozuvlar",
      viewAll: "Barchasini ko'rish",
    },
    blog: {
      title: "Blog",
      subtitle: "Dasturlash, frontend, kitoblar va hayotiy saboqlar haqida maqolalar.",
      noPosts: "Hali maqolalar yo'q. Tez orada qo'shiladi.",
      loadMore: "Yana yuklash",
      telegramTitle: "Telegram kanali",
      telegramDesc: "Eng so'nggi maqolalarimni birinchilardan bo'lib",
      telegramChannelName: "@shohruzisroilov",
      telegramDescEnd: "kanalida o'qing.",
      joinChannel: "Kanalga qo'shilish",
      breadcrumb: "Blog",
      previous: "Oldingi",
      next: "Keyingi",
      allPosts: "Barcha maqolalar",
      foundMistake: "Xatolik topdingizmi yoki fikringiz bormi?",
    },
    footer: {
      bio: "Dasturlash, kitoblar, startaplar va hayotiy saboqlar haqida qaydlar.",
      explore: "Bo'limlar",
      contact: "Aloqa",
      home: "Bosh sahifa",
      blog: "Blog",
      links: "Havolalar",
      rightsReserved: "Barcha huquqlar himoyalangan.",
    },
    notFound: {
      title: "Sahifa topilmadi",
      subtitle: "Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.",
      backHome: "Bosh sahifaga qaytish",
    },
    links: {
      pageTitle: "Havolalar",
      title: "Shohruz Isroilov",
      badge: "Frontend dasturchi",
      bio: "Mening barcha ijtimoiy tarmoqlarim, loyihalarim va rasmiy havolalarim bir sahifada.",
      backHome: "Bosh sahifa",
      share: "Ulashish",
      shareTitle: "Shohruz Isroilov — Havolalar",
      shareText: "Shohruz Isroilovning barcha rasmiy sahifalari va ijtimoiy tarmoqlari.",
      copiedToast: "Havola nusxalandi!",
      copyLink: "Havolani nusxalash",
      openLink: "Sahifani ochish",
      allLinks: "Ijtimoiy tarmoqlar va havolalar",
      availableForWork: "Hamkorlik va loyihalar uchun ochiqman",
      platforms: {
        instagram: {
          title: "Instagram",
          handle: "@shokhruzisroilov",
          desc: "Kundalik storislar, shaxsiy fikrlar va dasturchi hayoti",
        },
        telegram: {
          title: "Telegram",
          handle: "@shohruzisroilov",
          desc: "Shaxsiy aloqa, tezkor yozishmalar va blog xabarlari",
        },
        youtube: {
          title: "YouTube",
          handle: "@shokhruzisroilov",
          desc: "Frontend, zamonaviy dasturlash va video darslar",
        },
        linkedin: {
          title: "LinkedIn",
          handle: "shohruzisroilov",
          desc: "Professional tajriba, martaba va biznes aloqalar",
        },
        github: {
          title: "GitHub",
          handle: "shohruzisroilov",
          desc: "Ochiq kodli loyihalar, repozitoriylar va kodlar",
        },
        website: {
          title: "Websayt",
          handle: "shohruzisroilov.uz",
          desc: "Portfolio, rezyume, tajribalar va eng so'nggi blog maqolalar",
        },
      },
    },
  },
  ru: {
    nav: {
      blog: "Блог",
      brandName: "Блог",
      brandSub: "Shohruz",
      toggleTheme: "Сменить тему",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
      selectLanguage: "Выберите язык",
    },
    hero: {
      roles: ["Frontend-разработчик", "Software Engineer", "Преподаватель Frontend-разработки"],
      bio: "Хочу поделиться с вами своими личными мыслями и тем, что изучаю.",
      readBlog: "Читать блог",
      subscribe: "Подписаться",
    },
    latestPosts: {
      title: "Последние статьи",
      subtitle: "Свежие публикации из блога",
      viewAll: "Смотреть все",
    },
    blog: {
      title: "Блог",
      subtitle: "Статьи о программировании, фронтенде, книгах и жизненных уроках.",
      noPosts: "Пока нет статей. Заходите позже.",
      loadMore: "Загрузить ещё",
      telegramTitle: "Telegram-канал",
      telegramDesc: "Читайте мои свежие статьи первыми на канале",
      telegramChannelName: "@shohruzisroilov",
      telegramDescEnd: ".",
      joinChannel: "Подписаться на канал",
      breadcrumb: "Блог",
      previous: "Предыдущая",
      next: "Следующая",
      allPosts: "Все статьи",
      foundMistake: "Нашли ошибку или есть мысли?",
    },
    footer: {
      bio: "Заметки о программировании, книгах, стартапах и жизненных уроках.",
      explore: "Разделы",
      contact: "Контакты",
      home: "Главная",
      blog: "Блог",
      links: "Ссылки",
      rightsReserved: "Все права защищены.",
    },
    notFound: {
      title: "Страница не найдена",
      subtitle: "Запрашиваемая страница не существует или была перемещена.",
      backHome: "На главную",
    },
    links: {
      pageTitle: "Ссылки",
      title: "Шохруз Исроилов",
      badge: "Frontend-разработчик",
      bio: "Все мои социальные сети, проекты и официальные ссылки в одном месте.",
      backHome: "На главную",
      share: "Поделиться",
      shareTitle: "Шохруз Исроилов — Ссылки",
      shareText: "Все официальные страницы и социальные сети Шохруза Исроилова.",
      copiedToast: "Ссылка скопирована!",
      copyLink: "Скопировать ссылку",
      openLink: "Перейти",
      allLinks: "Социальные сети и ссылки",
      availableForWork: "Открыт для сотрудничества и проектов",
      platforms: {
        instagram: {
          title: "Instagram",
          handle: "@shokhruzisroilov",
          desc: "Истории из жизни, личные заметки и будни разработчика",
        },
        telegram: {
          title: "Telegram",
          handle: "@shohruzisroilov",
          desc: "Личные сообщения, оперативная связь и анонсы блога",
        },
        youtube: {
          title: "YouTube",
          handle: "@shokhruzisroilov",
          desc: "Фронтенд, современная веб-разработка и обучающие видео",
        },
        linkedin: {
          title: "LinkedIn",
          handle: "shohruzisroilov",
          desc: "Профессиональный опыт, карьера и деловые контакты",
        },
        github: {
          title: "GitHub",
          handle: "shohruzisroilov",
          desc: "Проекты с открытым исходным кодом, репозитории и код",
        },
        website: {
          title: "Веб-сайт",
          handle: "shohruzisroilov.uz",
          desc: "Портфолио, опыт работы и свежие статьи в блоге",
        },
      },
    },
  },
  en: {
    nav: {
      blog: "Blog",
      brandName: "Shohruz's",
      brandSub: "blog",
      toggleTheme: "Toggle theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      selectLanguage: "Select language",
    },
    hero: {
      roles: ["Frontend Developer", "Software Engineer", "Frontend Instructor"],
      bio: "I want to share my personal thoughts and the things I'm learning with you.",
      readBlog: "Read the blog",
      subscribe: "Subscribe",
    },
    latestPosts: {
      title: "Latest posts",
      subtitle: "Recent writing from the blog",
      viewAll: "View all",
    },
    blog: {
      title: "Blog",
      subtitle: "Articles on programming, frontend, books, and lessons along the way.",
      noPosts: "No posts yet. Check back soon.",
      loadMore: "Load more",
      telegramTitle: "Telegram Channel",
      telegramDesc: "Get my latest articles first on",
      telegramChannelName: "@shohruzisroilov",
      telegramDescEnd: ".",
      joinChannel: "Join channel",
      breadcrumb: "Blog",
      previous: "Previous",
      next: "Next",
      allPosts: "All posts",
      foundMistake: "Found a mistake or have a thought?",
    },
    footer: {
      bio: "Notes on programming, books, startups, and the lessons I learn along the way.",
      explore: "Explore",
      contact: "Contact",
      home: "Home",
      blog: "Blog",
      links: "Links",
      rightsReserved: "All rights reserved.",
    },
    notFound: {
      title: "Page not found",
      subtitle: "The page you're looking for doesn't exist or has been moved.",
      backHome: "Back to home",
    },
    links: {
      pageTitle: "Links",
      title: "Shohruz Isroilov",
      badge: "Frontend Developer",
      bio: "All my social media profiles, open projects, and official links in one place.",
      backHome: "Home",
      share: "Share",
      shareTitle: "Shohruz Isroilov — Links",
      shareText: "All official profiles and links of Shohruz Isroilov.",
      copiedToast: "Link copied to clipboard!",
      copyLink: "Copy link",
      openLink: "Open link",
      allLinks: "Social networks & links",
      availableForWork: "Available for collaboration & projects",
      platforms: {
        instagram: {
          title: "Instagram",
          handle: "@shokhruzisroilov",
          desc: "Daily stories, personal thoughts & developer life",
        },
        telegram: {
          title: "Telegram",
          handle: "@shohruzisroilov",
          desc: "Direct messages, personal blog posts & quick updates",
        },
        youtube: {
          title: "YouTube",
          handle: "@shokhruzisroilov",
          desc: "Frontend, modern programming tutorials & tech talks",
        },
        linkedin: {
          title: "LinkedIn",
          handle: "shohruzisroilov",
          desc: "Professional career, work experience & network",
        },
        github: {
          title: "GitHub",
          handle: "shohruzisroilov",
          desc: "Open source projects, repositories and code",
        },
        website: {
          title: "Website",
          handle: "shohruzisroilov.uz",
          desc: "Main portfolio, engineering blog & projects",
        },
      },
    },
  },
};

const dateLocales = {
  uz,
  ru,
  en: enUS,
};

export function formatDate(
  date: Date | string | number,
  formatStr: string,
  lang: Language = "uz"
): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  return formatFns(d, formatStr, { locale: dateLocales[lang] || uz });
}
