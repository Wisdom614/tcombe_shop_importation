export type Lang = 'fr' | 'en';

export type Product = {
  id: string;
  brand: string;
  model: string;
  image: string;
  alt: { fr: string; en: string };
  category: 'smartphones' | 'ordinateurs' | 'accessoires' | 'electronique';
  price: number;
  status: 'available' | 'preorder';
  tag: 'new' | 'hot' | null;
};

export type Category = {
  id: string;
  href: string;
  name: { fr: string; en: string };
  description: { fr: string; en: string };
  image: string;
  alt: { fr: string; en: string };
};

export type NavItem = { href: string; label: string };

export type FaqItem = { question: string; answer: string };

export type Dictionary = {
  locale: Lang;
  htmlLang: string;
  nav: {
    items: NavItem[];
    cta: string;
    menu: string;
    close: string;
  };
  hero: {
    kicker: string;
    titleTop: string;
    titleBottom: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stamp: string;
    planeLabel: string;
    routeFrom: string;
    routeTo: string;
    note: string;
    shippedLabel: string;
    destination: string;
    inFlight: string;
    mediaMainAlt: string;
    mediaSecondaryAlt: string;
    mediaSecondaryTag: string;
    routeAria: string;
  };
  strip: { items: string[] };
  categories: {
    index: string;
    title: string;
    items: Category[];
  };
  products: {
    index: string;
    title: string;
    lead: string;
    available: string;
    preorder: string;
    priceLabel: string;
    hotTag: string;
    newTag: string;
    view: string;
    ctaOrder: string;
    ctaPreorder: string;
    searchPlaceholder: string;
    filterStatus: string;
    filterCategory: string;
    all: string;
    noResults: string;
    clearFilters: string;
    resultsLabel: string;
    items: Product[];
  };
  sourcing: {
    kicker: string;
    title: string;
    lead: string;
    cta: string;
    hint: string;
    stamps: string[];
  };
  steps: {
    index: string;
    title: string;
    lead: string;
    depositNote: string;
    items: {
      num: string;
      title: string;
      text: string;
    }[];
  };
  why: {
    index: string;
    title: string;
    items: { title: string; text: string }[];
  };
  faq: {
    index: string;
    title: string;
    items: FaqItem[];
  };
  finalCta: {
    title: string;
    lead: string;
    button: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    langTitle: string;
    location: string;
    socials: { label: string; href: string }[];
    rights: string;
    backToTop: string;
  };
  enquiry: {
    title: string;
    lead: string;
    steps: string[];
    close: string;
    whatsapp: string;
  };
  productDialog: {
    available: string;
    preorder: string;
    close: string;
    availableLead: string;
    preorderLead: string;
    availableNote: string;
    preorderNote: string;
  };
};
