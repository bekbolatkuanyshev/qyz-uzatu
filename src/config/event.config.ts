/**
 * EVERYTHING ABOUT THE CELEBRATION IS EDITED HERE.
 * No other file contains dates, names, places or texts.
 */
export type Language = 'kk' | 'en';

export const eventConfig = {
  /** Language for guests who have not chosen one. A link ending in ?lang=en opens in English. */
  defaultLanguage: 'kk' as Language,

  /** Start of the celebration, Atyrau time (+05:00). Drives the date and the countdown. */
  startsAt: '2027-03-19T19:00:00+05:00',

  venue: {
    name: 'Royal Hall',
    /** 2GIS: the number at the end of the venue's address, 2gis.kz/atyrau/firm/NUMBER */
    twoGis: { city: 'atyrau', firmId: '70000001035680236', lat: 47.119764, lng: 51.865278, zoom: 16 },
  },

  /** Replace the files in public/media, or put full https:// addresses here. */
  media: {
    /** The still photo on the first screen: vertical for phones, horizontal for wide screens. */
    heroPhoto: { mobile: 'media/madina-light-mobile.webp', desktop: 'media/madina-light-desktop.webp' },
    /** Moving dusty rose silk under the text of the first screen. */
    heroSilk: {
      videoMobile: 'media/rose-silk-mobile.mp4',
      videoDesktop: 'media/rose-silk-desktop.mp4',
      posterMobile: 'media/rose-silk-mobile.jpg',
      posterDesktop: 'media/rose-silk-desktop.jpg',
    },
    /** Moving silk behind everything below the first screen. */
    silk: {
      videoMobile: 'media/ivory-mobile.mp4',
      videoDesktop: 'media/ivory-desktop.mp4',
      posterMobile: 'media/ivory-mobile.jpg',
      posterDesktop: 'media/ivory-desktop.jpg',
    },
  },

  /** false removes every қошқар мүйіз ornament from the site. */
  showOrnaments: true,

  /** Flowing silk behind every section. false keeps a still picture. */
  movingBackground: true,

  rsvp: { maxGuests: 10, maxMessageLength: 500 },
};

/** ALL TEXTS, in both languages. */
const kk = {
  title: 'Қыз Ұзату',
  bride: 'Мадина',
  hosts: 'Ахмет – Батима',
  address: 'Атырау қаласы, Сұлтан Бейбарыс даңғылы, 460',
  months: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
  hero: {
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
  location: { heading: 'Мерекелік кештің мекенжайы', cta: '2ГИС-те ашу', street: 'Сұлтан Бейбарыс даңғылы' },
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
  address: '460 Sultan Beibarys Avenue, Atyrau',
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  hero: {
    subtitle: 'It would be a great joy to have you with us at one of the most special moments of our lives.',
    cta: 'Accept the invitation',
  },
  invitation: {
    heading: 'Dear Guests,',
    paragraphs: [
      'We warmly invite you to join us for the Qyz Uzatu ceremony of our beloved daughter — a cherished Kazakh tradition marking the beginning of a new chapter in her life as she embarks on her own journey.',
      'It would be our greatest honour to have you with us on this special occasion and welcome you to share in this beautiful celebration.',
      'Your presence, warm wishes, and blessings will mean the world to us.',
    ],
  },
  countdown: {
    heading: 'Until the celebration',
    units: { days: ['day', 'days'], hours: ['hour', 'hours'], minutes: ['minute', 'minutes'], seconds: ['second', 'seconds'] },
    finished: 'The celebration has begun!',
  },
  location: { heading: 'Where we celebrate', cta: 'Open in 2GIS', street: 'Sultan Beibarys Avenue' },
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
