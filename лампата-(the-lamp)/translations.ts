import { Language } from "./types";

export const TRANSLATIONS = {
  en: {
    nav: {
      menu: 'Menu',
      locations: 'Locations',
      book: 'Book',
      ask: 'Ask The Lamp',
      order: 'Order',
      orderDelivery: 'Order Delivery'
    },
    hero: {
      subtitle: 'Eat Under The Light',
      cta: 'Book a Table'
    },
    menu: {
      title: 'Our Menu',
      currency: 'BGN',
      details: 'Details',
      contains: 'Contains',
      askAi: 'Lamp Suggest',
      askAgain: 'Ask Again',
      consulting: 'Consulting...'
    },
    booking: {
      title: 'Reserve a Table',
      subtitle: 'Join us under the lights.',
      fullName: 'Full Name',
      email: 'Email Address',
      date: 'Date',
      time: 'Time',
      guests: 'Guests',
      location: 'Location',
      guest: 'Guest',
      guestsPlural: 'Guests',
      callUs: 'Call us',
      confirm: 'Confirm Reservation',
      successTitle: 'Reservation Confirmed',
      successMsg: 'Your table awaits.',
      table: 'Table',
      pending: 'Pending',
      confirmedStamp: 'Confirmed',
      makeAnother: 'Make Another Reservation',
      stickyBtn: 'Reserve Table'
    },
    ai: {
      badge: 'AI Butler',
      title: 'Ask The Lamp',
      desc: 'Not sure what to order? Tell the lamp how you\'re feeling (e.g., "Romantic", "Adventurous", "Hungry for meat"), and it will illuminate the perfect choice.',
      placeholder: 'How are you feeling tonight?',
      send: 'Send'
    },
    footer: {
      hours: 'Opening Hours',
      connect: 'Connect',
      monThu: 'Mon - Thu',
      friSat: 'Fri - Sat',
      sun: 'Sun',
      rights: 'Лампата Restaurant Group. All rights reserved.',
      description: 'Waiting for you to share a good night with you!'
    },
    map: {
      directions: 'Get Directions'
    }
  },
  bg: {
    nav: {
      menu: 'Меню',
      locations: 'Локации',
      book: 'Резервация',
      ask: 'Питай Лампата',
      order: 'Поръчай',
      orderDelivery: 'Поръчка за вкъщи'
    },
    hero: {
      subtitle: 'Вечеряй под светлината',
      cta: 'Запази маса'
    },
    menu: {
      title: 'Нашето Меню',
      currency: 'ЛВ',
      details: 'Детайли',
      contains: 'Съдържа',
      askAi: 'Лампата Съветва',
      askAgain: 'Питай Отново',
      consulting: 'Консултиране...'
    },
    booking: {
      title: 'Направи Резервация',
      subtitle: 'Елате при нас под светлините.',
      fullName: 'Име и Фамилия',
      email: 'Имейл',
      date: 'Дата',
      time: 'Час',
      guests: 'Гости',
      location: 'Локация',
      guest: 'Гост',
      guestsPlural: 'Гости',
      callUs: 'Обадете ни се',
      confirm: 'Потвърди Резервация',
      successTitle: 'Резервацията е потвърдена',
      successMsg: 'Вашата маса ви очаква.',
      table: 'Маса',
      pending: 'Обработка',
      confirmedStamp: 'Потвърдено',
      makeAnother: 'Направи нова резервация',
      stickyBtn: 'Запази Маса'
    },
    ai: {
      badge: 'AI Иконом',
      title: 'Питай Лампата',
      desc: 'Не сте сигурни какво да поръчате? Споделете как се чувствате (напр. "Романтично", "Приключенски", "Гладен за месо") и Лампата ще осветли идеалния избор.',
      placeholder: 'Как се чувствате тази вечер?',
      send: 'Изпрати'
    },
    footer: {
      hours: 'Работно Време',
      connect: 'Контакти',
      monThu: 'Пон - Чет',
      friSat: 'Пет - Съб',
      sun: 'Нед',
      rights: 'Лампата Restaurant Group. Всички права запазени.',
      description: 'Очакваме ви, за да споделим една хубава вечер с вас!'
    },
    map: {
      directions: 'Упътване'
    }
  }
};

export const useTranslations = (lang: Language) => TRANSLATIONS[lang];