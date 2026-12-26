/**
 * EVERYTHING ABOUT THE CELEBRATION IS EDITED HERE.
 * No other file contains dates, names, places or texts.
 */
export type ProgramIcon = 'welcome' | 'ceremony' | 'wishes' | 'party';

export interface ProgramItem {
  time: string;
  icon: ProgramIcon;
}
export type Language = 'kk' | 'en';

export const eventConfig = {
  /** Language for guests who have not chosen one. A link ending in ?lang=en opens in English. */
  defaultLanguage: 'kk' as Language,

  /** Start of the celebration, Atyrau time (+05:00). Drives the date and the countdown. */
  startsAt: '2027-03-19T19:00:00+05:00',

  venue: {
    name: 'Royal Hall',
    lat: 47.1196752,
    lng: 51.8651727,
    /** Google place id: makes the button open this exact venue. Leave '' to use lat/lng. */
    googlePlaceId: 'ChIJQeDip-npo0ERgJ_5ugCUFuk',
    /** Optional second map link. '' hides it. */
    twoGisUrl: 'https://2gis.kz/atyrau/geo/70000001035680236/51.865278,47.119764',
  },

  /** Replace the files in public/media, or put full https:// addresses here. */
  media: {
    videoMobile: 'media/hero-mobile.mp4',
    videoDesktop: 'media/hero-desktop.mp4',
    posterMobile: 'media/hero-mobile.jpg',
    posterDesktop: 'media/hero-desktop.jpg',
    /** Moving silk behind the other sections: dark ones, and the ivory invitation. */
    silk: {
      dark: {
        videoMobile: 'media/silk-mobile.mp4',
        videoDesktop: 'media/silk-desktop.mp4',
        posterMobile: 'media/silk-mobile.jpg',
        posterDesktop: 'media/silk-desktop.jpg',
      },
      ivory: {
        videoMobile: 'media/ivory-mobile.mp4',
        videoDesktop: 'media/ivory-desktop.mp4',
        posterMobile: 'media/ivory-mobile.jpg',
        posterDesktop: 'media/ivory-desktop.jpg',
      },
    },
    /**
     * 0: the film repeats without any transition (its end matches its start).
     * For footage that does not loop by itself, try 1: it then softens into the still picture, never into black.
     */
    fadeSeconds: 0,
  },

  /** false removes every қошқар мүйіз ornament from the site. */
  showOrnaments: true,

  /** Flowing silk behind every section. false keeps a still picture. */
  movingBackground: true,

  /** Slow gold dust floating over the page. */
  goldDust: true,

  /** Hours of the evening. Titles and descriptions are in the texts below, under the same icon name. */
  program: [
    { time: '19:00', icon: 'welcome' },
    { time: '20:00', icon: 'ceremony' },
    { time: '21:00', icon: 'wishes' },
    { time: '22:00', icon: 'party' },
  ] satisfies ProgramItem[],

  rsvp: { maxGuests: 10, maxMessageLength: 500 },
};

/** ALL TEXTS, in both languages. */
const kk = {
  title: 'Қыз Ұзату',
  bride: 'Мадина',
  hosts: 'Ахмет – Батима',
  address: 'Атырау қаласы',
  months: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
  nav: { home: 'Басты бет', program: 'Бағдарлама', location: 'Мекенжай', openMenu: 'Мәзір', closeMenu: 'Жабу' },
  hero: {
    label: 'Сіздерді қуанышымызға ортақтасуға шақырамыз',
    subtitle:
      'Өміріміздің ең ерекше сәттерінің бірінде сіздерді ортамыздан көру біз үшін үлкен қуаныш.',
    cta: 'Шақыруды қабылдау',
  },
  invitation: {
    heading: 'Құрметті қонақтар!',
    paragraphs: [
      'Сіздерді аяулы қызымыздың жаңа өмірге қадам басар ерекше күні — Қыз Ұзату салтанатына арналған ақ дастарханымыздың қадірлі қонағы болуға шақырамыз.',
      'Осы қуанышты күнімізде ортамыздан табылып, ақ тілектеріңізді арнасаңыздар, біз үшін үлкен мәртебе.',
    ],
  },
  countdown: {
    heading: 'Тойға дейін',
    /** [for 1, for other numbers] */
    units: { days: ['күн', 'күн'], hours: ['сағат', 'сағат'], minutes: ['минут', 'минут'], seconds: ['секунд', 'секунд'] },
    finished: 'Той басталды!',
  },
  program: {
    heading: 'Той бағдарламасы',
    items: {
      welcome: { title: 'Қонақтарды қарсы алу', description: 'Қонақтарымызды қарсы алып, естелік суретке түсеміз.' },
      ceremony: { title: 'Қыз ұзату салтанаты', description: 'Аяулы қызымызды ақ батамен шығарып салатын салтанатты сәт.' },
      wishes: { title: 'Ақ тілектер мен құттықтаулар', description: 'Туған-туыс пен дос-жаранның жүрекжарды лебіздері.' },
      party: { title: 'Мерекелік кеш', description: 'Ән мен биге толы көңілді кеш.' },
    },
  },
  location: { heading: 'Мерекелік кештің мекенжайы', cta: 'Картадан көру', twoGis: '2ГИС-те ашу' },
  rsvp: {
    heading: 'Қатысатыныңызды растаңыз',
    subtitle: 'Келуіңізді алдын ала хабарласаңыз, бізге үлкен көмек болар еді.',
    name: 'Аты-жөніңіз',
    attendance: 'Тойға келесіз бе?',
    yes: 'Иә, қуана қатысамын',
    no: 'Өкінішке қарай, қатыса алмаймын',
    guests: 'Қонақтар саны',
    guestsHint: 'Өзіңізді қоса есептегенде',
    less: 'Азайту',
    more: 'Көбейту',
    message: 'Той иелеріне тілегіңіз',
    optional: 'міндетті емес',
    submit: 'Жауапты жіберу',
    sending: 'Жіберілуде…',
    again: 'Тағы бір жауап жіберу',
    thanks: 'Рақмет!',
    successYes: 'Жауабыңыз қабылданды. Сізді тойымызда асыға күтеміз.',
    successNo: 'Жауабыңыз қабылданды. Ақ тілегіңіз біз үшін қымбат.',
    errors: {
      name: 'Аты-жөніңізді жазыңыз.',
      attendance: 'Жауаптың бірін таңдаңыз.',
      network: 'Жіберу мүмкін болмады. Интернетті тексеріп, қайта жіберіңіз.',
      notConfigured: 'Жауап қабылдау әлі қосылмаған. Той иелеріне хабарласыңыз.',
    },
  },
  closing: { heading: 'Сіздерді асыға күтеміз!', regards: 'Ізгі тілекпен,' },
};

export type SiteText = typeof kk;

const en: SiteText = {
  title: 'Qyz Uzatu',
  bride: 'Madina',
  hosts: 'Akhmet & Batima',
  address: 'Atyrau, Kazakhstan',
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  nav: { home: 'Home', program: 'Programme', location: 'Venue', openMenu: 'Menu', closeMenu: 'Close' },
  hero: {
    label: 'We invite you to share in our joy',
    subtitle: 'It would be a great joy to have you with us at one of the most special moments of our lives.',
    cta: 'Accept the invitation',
  },
  invitation: {
    heading: 'Dear guests,',
    paragraphs: [
      'We warmly invite you to the Qyz Uzatu of our beloved daughter, the Kazakh celebration in which a family sees its daughter off to her new life. It would be an honour to welcome you at our festive table.',
      'Your presence and your kind wishes on this happy day will mean a great deal to us.',
    ],
  },
  countdown: {
    heading: 'Until the celebration',
    units: { days: ['day', 'days'], hours: ['hour', 'hours'], minutes: ['minute', 'minutes'], seconds: ['second', 'seconds'] },
    finished: 'The celebration has begun!',
  },
  program: {
    heading: 'The evening',
    items: {
      welcome: { title: 'Welcoming the guests', description: 'We greet our guests and take photographs together.' },
      ceremony: { title: 'Qyz Uzatu ceremony', description: 'The moment we give our dear daughter our blessing and see her off.' },
      wishes: { title: 'Wishes and congratulations', description: 'Heartfelt words from family and friends.' },
      party: { title: 'Festive evening', description: 'A joyful evening of song and dance.' },
    },
  },
  location: { heading: 'Where we celebrate', cta: 'View on the map', twoGis: 'Open in 2GIS' },
  rsvp: {
    heading: 'Please confirm your attendance',
    subtitle: 'Letting us know in advance would help us a great deal.',
    name: 'Your full name',
    attendance: 'Will you join us?',
    yes: 'Yes, with great pleasure',
    no: 'Unfortunately, I can’t attend',
    guests: 'Number of guests',
    guestsHint: 'Including yourself',
    less: 'Fewer',
    more: 'More',
    message: 'A message for the hosts',
    optional: 'optional',
    submit: 'Send reply',
    sending: 'Sending…',
    again: 'Send another reply',
    thanks: 'Thank you!',
    successYes: 'Your reply has been received. We look forward to seeing you.',
    successNo: 'Your reply has been received. Thank you for letting us know.',
    errors: {
      name: 'Please enter your full name.',
      attendance: 'Please choose one of the answers.',
      network: 'Your reply could not be sent. Check your connection and try again.',
      notConfigured: 'Replies are not being accepted yet. Please contact the hosts.',
    },
  },
  closing: { heading: 'We look forward to seeing you!', regards: 'With warm wishes,' },
};

export const siteText: Record<Language, SiteText> = { kk, en };
