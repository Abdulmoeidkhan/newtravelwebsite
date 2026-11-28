/**
 * Guide page content migrated from the published source page
 * (https://rihlatravelandtours.com/umrah-guide/).
 *
 * Approved editorial decisions applied:
 *  - "UMMRAH" normalized to "Umrah" in headings
 *  - Garbled "(Ungraphically)" heading removed
 *  - Duplicate verbatim step blocks removed (confirmed no unique content)
 *
 * Content policy:
 *  - Arabic text, transliterations and translations are preserved exactly
 *    as captured from the source. Any field not captured in the source is
 *    left undefined and is rendered with a "Pending religious review" flag.
 *    Nothing is invented or corrected.
 */

export interface GuideDua {
  label: string;
  /** Arabic text exactly as published in the source */
  arabic?: string;
  /** Transliteration exactly as published in the source */
  transliteration?: string;
  /** English translation exactly as published in the source */
  translation?: string;
  /** Shown when source content is missing — routes the item to religious review */
  flagNote?: string;
}

export interface GuideReference {
  label: string;
  url: string;
  /** e.g. "Cited in Step 3" */
  note?: string;
}

export interface GuideStep {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
  duas: GuideDua[];
  reference?: GuideReference;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideTocItem {
  id: string;
  label: string;
}

export interface GuideRelatedItem {
  eyebrow: string;
  title: string;
  description: string;
  to: string;
}

export interface GuidePageContent {
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
  };
  intro: string[];
  stepsHeading: string;
  stepsLede: string;
  steps: GuideStep[];
  referencesHeading: string;
  referencesNote: string;
  references: GuideReference[];
  faqHeading: string;
  faqNote: string;
  faqs: GuideFaq[];
  tocExtra: GuideTocItem[];
  relatedHeading: string;
  related: GuideRelatedItem[];
  packagesLine: string;
  /** Call-to-action shown beside packagesLine at the end of the guide. */
  resourceLink: { label: string; to: string };
  cta: { title: string; text: string };
}

/**
 * Destination ziyarat pages. Places are not ritual steps: each entry is a
 * commonly visited location with historical context and practical visitor
 * notes. `certainty` marks what is broadly established versus what is
 * commonly said but disputed, so later city guides can reuse the same shape.
 */
export type PlaceCertainty = 'established' | 'disputed';

export interface ZiyaratPlace {
  id: string;
  name: string;
  /** Also known as — only where a second name is in common use */
  alsoKnownAs?: string;
  summary: string;
  history: string[];
  visiting: string[];
  certainty: PlaceCertainty;
  /** Required when certainty is disputed: what is uncertain, in plain language */
  certaintyNote?: string;
}

export interface ZiyaratGuideContent {
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  path: string;
  hero: GuidePageContent['hero'];
  intro: string[];
  /** Shown once, above the places — visits are optional, not obligations */
  disclaimer: string;
  placesHeading: string;
  placesLede: string;
  places: ZiyaratPlace[];
  faqHeading: string;
  faqNote: string;
  faqs: GuideFaq[];
  relatedHeading: string;
  related: GuideRelatedItem[];
  packagesLine: string;
  resourceLink: { label: string; to: string };
  cta: { title: string; text: string };
}

/** Hub cards. A card without `to` is shown as coming soon and is not a link. */
export interface ZiyaratHubCard {
  id: string;
  title: string;
  description: string;
  to?: string;
  status: 'available' | 'coming-soon';
}

export const umrahGuide: GuidePageContent = {
  seoTitle: 'Umrah Guide',
  seoDescription:
    'Step-by-step Umrah guide covering the seven rituals of Umrah — Niyyah & Ihram, Tawaf, prayer at the Maqam-e-Ibrahim, Zamzam, Sa\'i and Halq or Taqsir — with Arabic duas, transliterations and translations.',
  seoKeywords:
    'Umrah guide, how to perform Umrah, Tawaf, Sa\'i, Ihram, Talbiyah, Zamzam water, Maqam-e-Ibrahim, Halq, Taqsir, Umrah rituals Karachi',
  hero: {
    eyebrow: 'TRAVEL GUIDES',
    title: 'Umrah Guide',
    subtitle:
      'A step-by-step guide to the seven rituals of Umrah, with the Arabic duas, transliterations and translations — so you can prepare for your journey with confidence.',
    image: '/makkah.jpg',
    imageAlt: 'A view of Makkah, home to the Kaaba and Masjid al-Haram',
  },
  intro: [
    'This guide walks you through the seven steps of Umrah, preserved from Rihla\'s published Umrah Guide — including the Arabic duas, transliterations and translations cited in the original.',
    'Headings have been normalized (for example, "UMMRAH" becomes "Umrah") and duplicate blocks from the source page have been removed. Ritual instructions and duas are retained as published; anything that could not be fully verified from the source is clearly flagged for religious review rather than completed by us.',
  ],
  stepsHeading: 'How to Perform Umrah',
  stepsLede: 'The seven steps below are preserved from the published Rihla Umrah Guide.',
  steps: [
    {
      id: 'step-1',
      title: 'Niyyah & Ihram',
      paragraphs: [
        'Make your intention (niyyah) for Umrah and put on the Ihram before Meeqat.',
        'Recite the Talbiyah while heading to the Haram.',
      ],
      duas: [
        {
          label: 'Talbiyah',
          arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ لَا شَرِيكَ لَكَ',
          transliteration:
            'Labbaik Allahumma labbaik. Labbaik la sharika laka labbaik. Innal hamda wan-ni\'mata laka wal-mulku la sharika laka.',
          translation:
            'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, all blessings and all sovereignty belong to You. You have no partner.',
          flagNote:
            'Source: Sahih Muslim 1184a — https://sunnah.com/muslim/15',
        },
      ],
      reference: { label: 'Ihram — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ihram' },
    },
    {
      id: 'step-2',
      title: 'Entering Masjid Al-Haram',
      paragraphs: ['Recite the following dua before entering Masjid Al-Haram.'],
      duas: [
        {
          label: 'Dua before entering Masjid Al-Haram',
          arabic: 'اللهم افتح لي أبواب رحمتك',
          transliteration: 'Allahummaftah li abwaba rahmatik',
          translation: 'O Allah! Open for me the doors of Your mercy.',
        },
      ],
      reference: { label: 'Masjid al-Haram — Wikipedia', url: 'https://en.wikipedia.org/wiki/Masjid_al-Haram' },
    },
    {
      id: 'step-3',
      title: 'Tawaf (Circumambulation) – 7 Rounds',
      paragraphs: [
        'Begin Tawaf from the Black Stone (Hajr-e-Aswad) and complete seven counter-clockwise rounds around the Kaaba.',
        'Men perform Ramal (a brisk walk) during the first three rounds, as described in the source guide.',
      ],
      duas: [
        {
          label: 'At the Black Stone',
          arabic: 'بسم الله والله أكبر',
          transliteration: 'Bismillah, Allahu Akbar',
          translation: 'In the name of Allah, Allah is the Greatest.',
        },
        {
          label: 'Recited during Tawaf ("Third Kalima", as published in the source)',
          arabic:
            'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
          transliteration:
            'Subhanallahi wal Hamdulillahi wa La ilaha illallah wa Allahu Akbar, wa La hawla wa la quwwata illa billahil Aliyyil Azeem.',
          flagNote:
            'An English translation of this kalima was not included in the source guide.',
        },
        {
          label: 'Between Rukn Yamani and the Black Stone',
          arabic:
            'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ وَأَدْخِلْنَا الْجَنَّةَ مَعَ الْأَبْرَارِ يَا عَزِيزُ يَا غَفَّارُ يَا رَبَّ الْعَالَمِينَ',
          transliteration:
            "Rabbana Atina Fid-Dunya Hasanah, Wa Fil-Akhirati Hasanah, Wa Qina 'Azabannar, Wa Adkhilnal Jannata Ma'al Abrar, Ya Aziz, Ya Ghaffar, Ya Rabbal 'Alamin.",
          flagNote:
            'An English translation of this dua was not included in the source guide.',
        },
      ],
      reference: { label: 'Kaaba — Tawaf (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Kaaba#Tawaf' },
    },
    {
      id: 'step-4',
      title: "Pray 2 Rak'ahs at Maqam-e-Ibrahim",
      paragraphs: [
        "After Tawaf, pray 2 rak'ahs behind the Maqam-e-Ibrahim.",
        "Recite Surah Al-Kafirun in the first rak'ah and Surah Al-Ikhlas in the second rak'ah — the second is optional, as published in the source guide.",
      ],
      duas: [],
      reference: { label: 'Maqam Ibrahim — Wikipedia', url: 'https://en.wikipedia.org/wiki/Maqam_Ibrahim' },
    },
    {
      id: 'step-5',
      title: 'Drink Zamzam Water',
      paragraphs: [
        'Drink Zamzam water — face the Qibla and drink with the intention of purification and blessings, as described in the source guide.',
      ],
      duas: [],
      reference: { label: 'Zamzam — Wikipedia', url: 'https://en.wikipedia.org/wiki/Zamzam' },
    },
    {
      id: 'step-6',
      title: "Sa'i (Walking Between Safa & Marwah) – 7 Laps",
      paragraphs: [
        "Complete seven laps of Sa'i between Safa and Marwah.",
        'Men walk briskly between the green lights; women walk at a normal pace.',
      ],
      duas: [
        {
          label: "Recited for Sa'i",
          arabic: 'إن الصفا والمروة من شعائر الله',
          transliteration: "Innas-Safa wal-Marwah min Sha'a'irillah",
          translation: 'Indeed, Safa and Marwah are among the symbols of Allah.',
        },
      ],
      reference: { label: 'Safa and Marwa — Wikipedia', url: 'https://en.wikipedia.org/wiki/Safa_and_Marwa' },
    },
    {
      id: 'step-7',
      title: 'Halq (Shaving the Head Completely) or Taqsir (Trimming the Hair)',
      paragraphs: [
        'Complete Umrah by shaving the head completely (Halq) or trimming the hair (Taqsir).',
        'Men shave the head completely or trim it evenly; women cut about an inch of hair, as described in the source guide.',
      ],
      duas: [],
      reference: {
        label: 'Halq and Taqsir — Al-Islam Encyclopedia',
        url: 'https://en.wikishia.net/view/Halq_and_Taqsir',
      },
    },
  ],
  referencesHeading: 'References',
  referencesNote:
    'The source guide cites the following external references. They are provided for further reading and are not part of Rihla\'s service terms.',
  references: [
    { label: 'Sahih Muslim 1184a — The Talbiyah', url: 'https://sunnah.com/muslim/15', note: 'Cited in Step 1' },
    { label: 'Ihram — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ihram', note: 'Cited in Step 1' },
    { label: 'Masjid al-Haram — Wikipedia', url: 'https://en.wikipedia.org/wiki/Masjid_al-Haram', note: 'Cited in Step 2' },
    { label: 'Kaaba — Tawaf (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Kaaba#Tawaf', note: 'Cited in Step 3' },
    { label: 'Maqam Ibrahim — Wikipedia', url: 'https://en.wikipedia.org/wiki/Maqam_Ibrahim', note: 'Cited in Step 4' },
    { label: 'Zamzam — Wikipedia', url: 'https://en.wikipedia.org/wiki/Zamzam', note: 'Cited in Step 5' },
    { label: 'Safa and Marwa — Wikipedia', url: 'https://en.wikipedia.org/wiki/Safa_and_Marwa', note: 'Cited in Step 6' },
    { label: 'Halq and Taqsir — Al-Islam Encyclopedia', url: 'https://en.wikishia.net/view/Halq_and_Taqsir', note: 'Cited in Step 7' },
  ],
  faqHeading: 'Common Questions',
  faqNote:
    'The answers below are based strictly on the source guide\'s step content and are provided for orientation only — they are not religious rulings. For rulings, please consult a qualified scholar.',
  faqs: [
    {
      question: 'How many rounds of Tawaf are performed?',
      answer:
        'Seven counter-clockwise rounds around the Kaaba, starting from the Black Stone (Hajr-e-Aswad). Men perform Ramal (a brisk walk) during the first three rounds, as described in Step 3.',
    },
    {
      question: 'What is recited while performing Tawaf?',
      answer:
        'During Tawaf, the kalima "Subhanallahi wal Hamdulillahi wa La ilaha illallah wa Allahu Akbar, wa La hawla wa la quwwata illa billahil Aliyyil Azeem" is recited, and the dua "Rabbana Atina Fid-Dunya Hasanah…" is recited between Rukn Yamani and the Black Stone, as listed in Step 3.',
    },
    {
      question: 'How many laps of Sa\'i are performed?',
      answer:
        'Seven laps between Safa and Marwah. Before starting, recite "Innas-Safa wal-Marwah min Sha\'a\'irillah" — "Indeed, Safa and Marwah are among the symbols of Allah" (Step 6).',
    },
    {
      question: 'What prayer is performed after Tawaf?',
      answer:
        "After Tawaf, pray 2 rak'ahs behind the Maqam-e-Ibrahim: Surah Al-Kafirun in the first rak'ah and Surah Al-Ikhlas in the second rak'ah (optional, as published in the source) — Step 4.",
    },
    {
      question: 'How is Umrah completed?',
      answer:
        'Umrah is completed by Halq (shaving the head completely) or Taqsir (trimming the hair): men shave completely or trim evenly, and women cut about an inch, as described in Step 7.',
    },
  ],
  tocExtra: [
    { id: 'guide-refs', label: 'References' },
    { id: 'guide-faq', label: 'Common Questions' },
    { id: 'guide-related', label: 'Related Guides & Resources' },
  ],
  relatedHeading: 'Related Guides & Resources',
  related: [
    {
      eyebrow: 'Guide',
      title: 'Hajj Guide',
      description:
        'Step-by-step overview of the Hajj journey, from entering Ihram to the farewell Tawaf.',
      to: '/hajj-guide',
    },
    {
      eyebrow: 'Explore',
      title: 'Travel Guides & Resources',
      description: 'Ziyarat guides for Makkah and Madinah, with more destinations to follow.',
      to: '/ziyarat',
    },
    {
      eyebrow: 'Packages',
      title: 'Umrah Packages',
      description: 'Browse available Umrah packages and request a personalized quote — the source guide\'s "To view packages" call.',
      to: '/#packages',
    },
    {
      eyebrow: 'Planning',
      title: 'Hajj 2027',
      description: 'Express interest in Hajj 2027 and our Karachi team will guide you through the next steps.',
      to: '/#hajj',
    },
  ],
  packagesLine: 'Ready to book? View the Umrah packages and request a personalized quote.',
  resourceLink: { label: 'View Umrah Packages', to: '/#packages' },
  cta: {
    title: 'Plan Your Umrah With Rihla',
    text: 'Request a quote and tell us your dates, travellers and preferences — our Karachi team will arrange the details and send you a personalized quote.',
  },
};

/**
 * Hajj guide content.
 *
 * Authored for this site (the previously flagged source Hajj page contained
 * Umrah-related text and was not usable). It describes the widely documented
 * sequence of Hajj rites at a general, orientational level only. It does not
 * state religious rulings, cite hadith, or claim scholarly review or
 * endorsement. Travellers should consult a qualified scholar for rulings.
 */
export const hajjGuide: GuidePageContent = {
  seoTitle: 'Hajj Guide',
  seoDescription:
    'A step-by-step Hajj guide covering the sequence of Hajj rites — Ihram, Mina, Arafat, Muzdalifah, Rami, sacrifice, Tawaf al-Ifadah, Sa\'i and Tawaf al-Wada — with practical preparation notes and common questions.',
  seoKeywords:
    'Hajj guide, how to perform Hajj, Hajj steps, Ihram, Arafat, Muzdalifah, Rami, Jamarat, Tawaf al-Ifadah, Sa\'i, Tawaf al-Wada, Hajj 2027 Karachi',
  hero: {
    eyebrow: 'TRAVEL GUIDES',
    title: 'Hajj Guide',
    subtitle:
      'A clear, step-by-step overview of the Hajj journey — the sequence of rites from Ihram to the farewell Tawaf, with practical preparation notes so you can plan with confidence.',
    image: '/makkah.jpg',
    imageAlt: 'A view of Makkah, home to the Kaaba and Masjid al-Haram',
  },
  intro: [
    'This guide walks through the sequence of Hajj in the order the rites are generally performed, from entering Ihram to the farewell Tawaf. It is an orientational overview prepared for planning purposes.',
    'The steps are presented in their widely documented order. This guide does not state religious rulings, cite hadith, or claim scholarly review — for rulings and personal circumstances, please consult a qualified scholar.',
  ],
  stepsHeading: 'The Journey of Hajj, Step by Step',
  stepsLede: 'The rites below are presented in their generally documented sequence.',
  steps: [
    {
      id: 'step-1',
      title: 'Enter Ihram and Make the Intention',
      paragraphs: [
        'Hajj begins by entering the state of Ihram at the Miqat appropriate to your route, having made the intention for Hajj. The Talbiyah is recited as you set out.',
        'Travellers should review the Ihram requirements and restrictions with their group organizer before departure.',
      ],
      duas: [
        {
          label: 'Talbiyah',
          arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ لَا شَرِيكَ لَكَ',
          transliteration:
            'Labbaik Allahumma labbaik. Labbaik la sharika laka labbaik. Innal hamda wan-ni\'mata laka wal-mulku la sharika laka.',
          translation:
            'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, all blessings and all sovereignty belong to You. You have no partner.',
        },
      ],
      reference: { label: 'Ihram — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ihram' },
    },
    {
      id: 'step-2',
      title: 'Arrive in Makkah and Perform Tawaf al-Qudum',
      paragraphs: [
        'On arriving in Makkah, pilgrims traditionally perform Tawaf al-Qudum (the arrival Tawaf) around the Kaaba before proceeding to Mina.',
        'This arrival Tawaf is part of the traditional sequence; your group organizer will confirm the arrangements for your Hajj package.',
      ],
      duas: [],
      reference: { label: 'Tawaf — Wikipedia', url: 'https://en.wikipedia.org/wiki/Tawaf' },
    },
    {
      id: 'step-3',
      title: 'Travel to Mina',
      paragraphs: [
        'Pilgrims travel to Mina, where they spend the day and night in preparation for the central day of Hajj.',
        'Accommodation and movement between the holy sites are coordinated by the Hajj authorities and your group organizer.',
      ],
      duas: [],
      reference: { label: 'Mina, Saudi Arabia — Wikipedia', url: 'https://en.wikipedia.org/wiki/Mina,_Saudi_Arabia' },
    },
    {
      id: 'step-4',
      title: 'Stand at Arafat',
      paragraphs: [
        'The central rite of Hajj is the standing at Arafat on the day of Arafat, when pilgrims gather on the plain of Arafat.',
        'This is the pivotal day of Hajj; pilgrims spend the day in worship and supplication as their circumstances allow.',
      ],
      duas: [],
      reference: { label: 'Arafat — Wikipedia', url: 'https://en.wikipedia.org/wiki/Arafat' },
    },
    {
      id: 'step-5',
      title: 'Spend the Night at Muzdalifah',
      paragraphs: [
        'After sunset, pilgrims move to Muzdalifah, where they spend the night and gather pebbles for the stoning ritual.',
        'The night at Muzdalifah precedes the stoning at Mina the following day.',
      ],
      duas: [],
      reference: { label: 'Muzdalifah — Wikipedia', url: 'https://en.wikipedia.org/wiki/Muzdalifah' },
    },
    {
      id: 'step-6',
      title: 'Rami — Stoning the Jamarat',
      paragraphs: [
        'Pilgrims perform Rami by casting pebbles at the Jamarat in Mina, beginning with the stoning on the day of Eid.',
        'The stoning is performed over the days of Hajj in the sequence set out by the authorities; follow your group\'s schedule.',
      ],
      duas: [],
      reference: { label: 'Ramy al-Jamarat — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ramy_al-Jamarat' },
    },
    {
      id: 'step-7',
      title: 'Sacrifice, Then Shave or Trim (Halq or Taqsir)',
      paragraphs: [
        'Following the stoning, pilgrims perform the sacrifice (Hady) and then shave the head completely (Halq) or trim the hair (Taqsir).',
        'Men shave or trim; women typically trim a portion of their hair, as is generally described.',
      ],
      duas: [],
      reference: { label: 'Hajj — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hajj' },
    },
    {
      id: 'step-8',
      title: 'Tawaf al-Ifadah and Sa\'i',
      paragraphs: [
        'Pilgrims perform Tawaf al-Ifadah around the Kaaba, followed by Sa\'i between Safa and Marwah.',
        'These rites complete the essential acts of Hajj; your group organizer will confirm the timing and order for your package.',
      ],
      duas: [
        {
          label: "Recited for Sa'i",
          arabic: 'إن الصفا والمروة من شعائر الله',
          transliteration: "Innas-Safa wal-Marwah min Sha'a'irillah",
          translation: 'Indeed, Safa and Marwah are among the symbols of Allah.',
        },
      ],
      reference: { label: 'Safa and Marwa — Wikipedia', url: 'https://en.wikipedia.org/wiki/Safa_and_Marwa' },
    },
    {
      id: 'step-9',
      title: 'Return to Mina and Perform Tawaf al-Wada',
      paragraphs: [
        'Pilgrims return to Mina for the remaining days of stoning, then perform Tawaf al-Wada (the farewell Tawaf) before departing Makkah.',
        'The farewell Tawaf marks the conclusion of the Hajj journey.',
      ],
      duas: [],
      reference: { label: 'Tawaf — Wikipedia', url: 'https://en.wikipedia.org/wiki/Tawaf' },
    },
  ],
  referencesHeading: 'References',
  referencesNote:
    'The references below are provided for further reading and general context. They are not part of Rihla\'s service terms and are not religious rulings.',
  references: [
    { label: 'Ihram — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ihram', note: 'Step 1' },
    { label: 'Tawaf — Wikipedia', url: 'https://en.wikipedia.org/wiki/Tawaf', note: 'Steps 2 & 9' },
    { label: 'Mina, Saudi Arabia — Wikipedia', url: 'https://en.wikipedia.org/wiki/Mina,_Saudi_Arabia', note: 'Step 3' },
    { label: 'Arafat — Wikipedia', url: 'https://en.wikipedia.org/wiki/Arafat', note: 'Step 4' },
    { label: 'Muzdalifah — Wikipedia', url: 'https://en.wikipedia.org/wiki/Muzdalifah', note: 'Step 5' },
    { label: 'Ramy al-Jamarat — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ramy_al-Jamarat', note: 'Step 6' },
    { label: 'Hajj — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hajj', note: 'Steps 7 & 8' },
    { label: 'Safa and Marwa — Wikipedia', url: 'https://en.wikipedia.org/wiki/Safa_and_Marwa', note: 'Step 8' },
  ],
  faqHeading: 'Common Questions',
  faqNote:
    'The answers below are a general orientation based on the widely documented sequence of Hajj. They are not religious rulings. For rulings and personal circumstances, please consult a qualified scholar.',
  faqs: [
    {
      question: 'What is the sequence of the Hajj rites?',
      answer:
        'In general terms: enter Ihram (Step 1), arrive in Makkah and perform Tawaf al-Qudum (Step 2), travel to Mina (Step 3), stand at Arafat (Step 4), spend the night at Muzdalifah (Step 5), perform Rami at the Jamarat (Step 6), then sacrifice and shave or trim (Step 7), followed by Tawaf al-Ifadah and Sa\'i (Step 8), and finally Tawaf al-Wada before departure (Step 9).',
    },
    {
      question: 'What is the most important day of Hajj?',
      answer:
        'The day of Arafat, when pilgrims stand on the plain of Arafat, is the central day of Hajj (Step 4).',
    },
    {
      question: 'What is Rami?',
      answer:
        'Rami is the stoning of the Jamarat in Mina, performed by casting pebbles (Step 6). Your group\'s schedule sets out the days and order for the stoning.',
    },
    {
      question: 'What is Tawaf al-Ifadah?',
      answer:
        'Tawaf al-Ifadah is the Tawaf performed after the stoning and sacrifice, followed by Sa\'i between Safa and Marwah (Step 8).',
    },
    {
      question: 'How does Hajj end?',
      answer:
        'After the remaining days of stoning in Mina, pilgrims perform Tawaf al-Wada, the farewell Tawaf, before leaving Makkah (Step 9).',
    },
  ],
  tocExtra: [
    { id: 'guide-refs', label: 'References' },
    { id: 'guide-faq', label: 'Common Questions' },
    { id: 'guide-related', label: 'Related Guides & Resources' },
  ],
  relatedHeading: 'Related Guides & Resources',
  related: [
    {
      eyebrow: 'Guide',
      title: 'Umrah Guide',
      description:
        'Step-by-step guidance for performing Umrah, with Arabic duas, transliterations and translations.',
      to: '/umrah-guide',
    },
    {
      eyebrow: 'Explore',
      title: 'Travel Guides & Resources',
      description: 'Ziyarat guides for Makkah and Madinah, with more destinations to follow.',
      to: '/ziyarat',
    },
    {
      eyebrow: 'Packages',
      title: 'Umrah Packages',
      description: 'Browse available Umrah packages and request a personalized quote.',
      to: '/#packages',
    },
    {
      eyebrow: 'Planning',
      title: 'Hajj 2027',
      description: 'Express interest in Hajj 2027 and our Karachi team will guide you through the next steps.',
      to: '/#hajj',
    },
  ],
  packagesLine: 'Ready to plan? Express your interest in Hajj 2027 and request a personalized quote.',
  resourceLink: { label: 'Register Interest for Hajj 2027', to: '/#hajj' },
  cta: {
    title: 'Plan Your Hajj With Rihla',
    text: 'Register your interest in Hajj 2027 and tell us your dates, travellers and preferences — our Karachi team will guide you through the preparation and next steps.',
  },
};
