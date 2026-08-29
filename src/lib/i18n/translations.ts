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
      brandSub: "blogi",
      toggleTheme: "Mavzuni o'zgartirish",
      menuOpen: "Menuni ochish",
      menuClose: "Menuni yopish",
      selectLanguage: "Tilni tanlang",
    },
    hero: {
      roles: ["Frontend Dasturchi", "Software Engineer", "Frontend O'qituvchisi"],
      bio: "Hayotim davomida o'rganayotgan narsalarim va shaxsiy fikrlarim haqida yozaman — dasturlash, kitoblar, startaplar va oraliqdagi barcha narsalar.",
      readBlog: "Bloglarni o'qish",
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
      noPosts: "Hali maqolalar yo'q. Tez orada tekshiring.",
      loadMore: "Yana yuklash",
      telegramTitle: "Telegram Kanal",
      telegramDesc: "Eng so'nggi maqolalarimni birinchilardan bo'lib",
      telegramChannelName: "@shohruzblog",
      telegramDescEnd: "kanalida o'qing.",
      joinChannel: "Kanalga qo'shilish",
      breadcrumb: "Blog",
      previous: "Oldingi",
      next: "Keyingi",
      allPosts: "Barcha maqolalar",
      foundMistake: "Xatolik topsangiz yoki fikringiz bo'lsa?",
    },
    footer: {
      bio: "Dasturlash, kitoblar, startaplar va hayotiy saboqlar haqida qaydlar.",
      explore: "Bo'limlar",
      contact: "Aloqa",
      home: "Bosh sahifa",
      blog: "Blog",
      rightsReserved: "Barcha huquqlar himoyalangan.",
    },
    notFound: {
      title: "Sahifa topilmadi",
      subtitle: "Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.",
      backHome: "Bosh sahifaga qaytish",
    },
  },
  ru: {
    nav: {
      blog: "Блог",
      brandSub: "блог",
      toggleTheme: "Сменить тему",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
      selectLanguage: "Выберите язык",
    },
    hero: {
      roles: ["Frontend-разработчик", "Software Engineer", "Преподаватель Frontend"],
      bio: "Я пишу о том, что изучаю в течение жизни, и о своих личных мыслях — программирование, книги, стартапы и всё между ними.",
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
      loadMore: "Загрузить еще",
      telegramTitle: "Telegram Канал",
      telegramDesc: "Читайте мои свежие статьи первыми на канале",
      telegramChannelName: "@shohruzblog",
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
      rightsReserved: "Все права защищены.",
    },
    notFound: {
      title: "Страница не найдена",
      subtitle: "Запрашиваемая страница не существует или была перемещена.",
      backHome: "На главную",
    },
  },
  en: {
    nav: {
      blog: "Blog",
      brandSub: "blog",
      toggleTheme: "Toggle theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      selectLanguage: "Select language",
    },
    hero: {
      roles: ["Frontend Developer", "Software Engineer", "Frontend Teacher"],
      bio: "I write about what I'm learning throughout my life and my personal thoughts — programming, books, startups, and everything in between.",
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
      telegramChannelName: "@shohruzblog",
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
      rightsReserved: "All rights reserved.",
    },
    notFound: {
      title: "Page not found",
      subtitle: "The page you're looking for doesn't exist or has been moved.",
      backHome: "Back to home",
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
