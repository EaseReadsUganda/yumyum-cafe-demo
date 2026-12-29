export interface MenuFavourite {
  id: string;
  index: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  category: string;
  image: string;
  alt: string;
  backdrop: string;
}

export interface TakeHomeItem {
  id: string;
  categoryLabel: string;
  badgeTag: string;
  name: string;
  summary: string;
  accentBg: string;
  cardHeadline: string;
  cardSubline: string;
  image: string;
  alt: string;
  mailtoSubject: string;
}

export interface VisitStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  icon: 'visit' | 'choose' | 'order' | 'unwind' | 'enjoy';
  scale: 'sm' | 'md' | 'lg';
  images: { src: string; alt: string }[];
}

export interface OutletLocation {
  id: string;
  number: string;
  name: string;
  city: string;
  note?: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: 'pastries' | 'outlets' | 'team';
}

export const BRAND_CONTACT = {
  email: 'INFO@YUMYUM-CAFE.COM.NG',
  mailto: 'mailto:INFO@YUMYUM-CAFE.COM.NG',
  instagramHandle: '@yyc_ng',
  instagramFollowers: '8.9K followers',
  instagramUrl: 'https://instagram.com/yyc_ng',
  city: 'Lagos, Nigeria',
  teamSize: '51–200 employees',
  eventRate: '₦30,000–₦40,000/hour',
  outletCount: '5 outlets in Lagos',
};

export const HERO_MEDIA = {
  lifestylePortrait:
    'https://images.unsplash.com/photo-1507914372368-b2b085b925a1?auto=format&fit=crop&w=1200&q=85',
  alt: 'Guest enjoying fresh coffee and café hospitality at Yum-Yum Café & Pastries',
};

export const COLLAGE_PHOTOS = {
  leftTall: {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
    alt: 'Freshly brewed coffee cups served on a bright café table',
  },
  centerWide: {
    src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1100&q=85',
    alt: 'Warm café interior ready for coffee, pastries, and conversation',
  },
  centerBottom: {
    src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85',
    alt: 'Freshly baked golden pastries and breads arranged for serving',
  },
  rightTop: {
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85',
    alt: 'Warm café drinks prepared and ready on a serving tray',
  },
  rightBottom: {
    src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
    alt: 'Chilled iced café drinks raised together in bright daylight',
  },
};

export const PILLARS: PillarItem[] = [
  {
    id: 'cafe-pastries',
    title: 'CAFÉ & PASTRIES',
    description:
      'Coffee, freshly baked pastries, cakes, and breakfast served every day across Lagos.',
    icon: 'pastries',
  },
  {
    id: 'five-outlets',
    title: 'FIVE LAGOS OUTLETS',
    description:
      'Located in Alimosho, Ijegun, Abule Egba, Baruwa-Ipaja, and Idimu (5th outlet opened July 2026).',
    icon: 'outlets',
  },
  {
    id: 'our-team',
    title: 'OUR TEAM',
    description:
      'A growing café and pastries hospitality team of 51–200 employees serving communities across Lagos.',
    icon: 'team',
  },
];

export const MENU_FAVOURITES: MenuFavourite[] = [
  {
    id: 'coffee',
    index: '01',
    name: 'COFFEE',
    shortDesc: 'Hot and iced café brews made to order.',
    longDesc:
      'Classic espresso-based drinks, creamy lattes, and smooth iced coffee options prepared fresh to pair with any pastry or breakfast plate.',
    category: 'Café Drinks',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85',
    alt: 'Freshly poured latte art in a café cup and saucer',
    backdrop: '#F0D5C2',
  },
  {
    id: 'pastries',
    index: '02',
    name: 'PASTRIES',
    shortDesc: 'Warm, flaky bakes straight from the counter.',
    longDesc:
      'A rotating counter selection of sweet and savoury pastries—croissants, rolls, and baked treats made for morning pauses or afternoon cravings.',
    category: 'Bakery Counter',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85',
    alt: 'Golden flaky croissants freshly baked at the pastry counter',
    backdrop: '#E4D5BD',
  },
  {
    id: 'cakes',
    index: '03',
    name: 'CAKES',
    shortDesc: 'Rich cake slices and celebration bakes.',
    longDesc:
      'Soft sponges, layered slices, and take-home celebration cakes baked for everyday treats, birthdays, and family gatherings.',
    category: 'Patisserie',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85',
    alt: 'Freshly baked cakes and sweet counter bakes',
    backdrop: '#EAD4C3',
  },
  {
    id: 'breakfast',
    index: '04',
    name: 'BREAKFAST',
    shortDesc: 'Hearty morning plates and bakery pairings.',
    longDesc:
      'Satisfying breakfast dishes paired with warm bakery favourites and freshly brewed café drinks to start your day comfortably.',
    category: 'Morning Plates',
    image:
      'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=700&q=85',
    alt: 'Warm breakfast coffee and café spread on a sunlit table',
    backdrop: '#E6DEC9',
  },
  {
    id: 'chilled-drinks',
    index: '05',
    name: 'CHILLED DRINKS',
    shortDesc: 'Cool iced blends and café refreshers.',
    longDesc:
      'Layered iced coffees and refreshing chilled café beverages made for warm Lagos afternoons.',
    category: 'Iced Bar',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=85',
    alt: 'Chilled layered iced coffee in a clear tall glass',
    backdrop: '#E3E5DF',
  },
];

export const COMFORT_SECTION = {
  image:
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1600&q=85',
  alt: 'Freshly baked pastries and chilled drinks set out on a sunlit café table',
  stripItems: [
    '5 LAGOS OUTLETS',
    'ALIMOSHO',
    'IJEGUN',
    'ABULE EGBA',
    'BARUWA-IPAJA',
    'IDIMU',
  ],
};

export const TAKE_HOME_ITEMS: TakeHomeItem[] = [
  {
    id: 'pastry-boxes',
    categoryLabel: 'FRESHLY BAKED',
    badgeTag: 'TAKE HOME',
    name: 'PASTRY BOXES',
    summary: 'Flaky · Warm · Ready to share',
    accentBg: '#DF5A34',
    cardHeadline: 'YUM-YUM',
    cardSubline: 'PASTRY BOX',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85',
    alt: 'Assorted freshly baked pastries ready to take home from Yum-Yum',
    mailtoSubject: 'Pastry Box Enquiry — Yum-Yum Café & Pastries',
  },
  {
    id: 'celebration-cakes',
    categoryLabel: 'PATISSERIE',
    badgeTag: 'TAKE HOME',
    name: 'CELEBRATION CAKES',
    summary: 'Layered · Soft · Made for gatherings',
    accentBg: '#3D5B38',
    cardHeadline: 'YUM-YUM',
    cardSubline: 'CAKES',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85',
    alt: 'Freshly prepared cakes and bakery treats packed to take home',
    mailtoSubject: 'Cake Order Enquiry — Yum-Yum Café & Pastries',
  },
  {
    id: 'breakfast-trays',
    categoryLabel: 'CAFÉ & BAKERY',
    badgeTag: 'GROUP ORDERS',
    name: 'BREAKFAST & TREAT TRAYS',
    summary: 'Coffee · Pastries · For home or office',
    accentBg: '#D95736',
    cardHeadline: 'YYC',
    cardSubline: 'LAGOS',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85',
    alt: 'Café drinks and breakfast treats ready for home or office orders',
    mailtoSubject: 'Breakfast & Treat Tray Enquiry — Yum-Yum Café & Pastries',
  },
];

export const VISIT_STEPS: VisitStep[] = [
  {
    id: 'visit',
    number: '01',
    title: 'VISIT',
    summary: 'Stop by any of our five Yum-Yum outlets across Lagos.',
    icon: 'visit',
    scale: 'sm',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80',
        alt: 'Welcoming café seating inside a sunlit lounge',
      },
      {
        src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=500&q=80',
        alt: 'Warm café counter space ready for guests',
      },
    ],
  },
  {
    id: 'choose',
    number: '02',
    title: 'CHOOSE',
    summary: 'Browse coffee, warm pastries, cakes, and breakfast favourites.',
    icon: 'choose',
    scale: 'md',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=650&q=80',
        alt: 'Freshly baked breads and pastries on display',
      },
      {
        src: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=650&q=80',
        alt: 'Rich freshly pulled coffee ready at the bar',
      },
    ],
  },
  {
    id: 'order',
    number: '03',
    title: 'ORDER',
    summary: 'Order at the counter or email us ahead for cakes and event spaces.',
    icon: 'order',
    scale: 'lg',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=700&q=80',
        alt: 'Café barista preparing an order with care',
      },
      {
        src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80',
        alt: 'Freshly prepared drinks placed on a wooden serving tray',
      },
    ],
  },
  {
    id: 'unwind',
    number: '04',
    title: 'UNWIND',
    summary: 'Settle into a comfortable table for a quiet pause or catch-up.',
    icon: 'unwind',
    scale: 'md',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=650&q=80',
        alt: 'Two coffee cups shared across a calm café table',
      },
      {
        src: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=650&q=80',
        alt: 'Warm sunlight over a freshly brewed coffee carafe',
      },
    ],
  },
  {
    id: 'enjoy',
    number: '05',
    title: 'ENJOY',
    summary: 'Dine in with friends or take pastries and cakes home to share.',
    icon: 'enjoy',
    scale: 'sm',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=500&q=80',
        alt: 'Fresh cappuccino ready to enjoy at the table',
      },
      {
        src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80',
        alt: 'Friends enjoying chilled drinks together',
      },
    ],
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=85',
    alt: 'Warm morning light across freshly brewed café coffee',
    caption: 'Fresh café brews',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85',
    alt: 'Two warm café drinks on a sunlit table',
    caption: 'Unhurried catch-ups',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85',
    alt: 'Tray of freshly poured café drinks ready to serve',
    caption: 'Counter favourites',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85',
    alt: 'Iced café drinks held up in bright daylight',
    caption: 'Chilled Lagos pours',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=85',
    alt: 'Comfortable interior seating inside a warm café space',
    caption: 'Welcoming seating',
  },
];

export const OUTLET_LOCATIONS: OutletLocation[] = [
  {
    id: 'alimosho',
    number: '01',
    name: 'Alimosho',
    city: 'Lagos, Nigeria',
  },
  {
    id: 'ijegun',
    number: '02',
    name: 'Ijegun',
    city: 'Lagos, Nigeria',
  },
  {
    id: 'abule-egba',
    number: '03',
    name: 'Abule Egba',
    city: 'Lagos, Nigeria',
  },
  {
    id: 'baruwa-ipaja',
    number: '04',
    name: 'Baruwa-Ipaja',
    city: 'Lagos, Nigeria',
  },
  {
    id: 'idimu',
    number: '05',
    name: 'Idimu',
    city: 'Lagos, Nigeria',
    note: '5th outlet · Opened July 2026',
  },
];

export const FOOTER_SIGNATURE_DRINK = {
  src: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=85',
  alt: 'Signature layered iced café drink served on a metallic pedestal at Yum-Yum Café & Pastries',
};
