import { Dictionary } from './types';

export const en: Dictionary = {
  locale: 'en',
  htmlLang: 'en',
  nav: {
    items: [
      { href: '#accueil', label: 'Home' },
      { href: '#boutique', label: 'Shop' },
      { href: '#comment-ca-marche', label: 'How it works' },
      { href: '#demander-produit', label: 'Request a product' },
      { href: '#a-propos', label: 'About' },
    ],
    cta: 'WhatsApp',
    menu: 'Menu',
    close: 'Close',
  },
  hero: {
    kicker: 'Yaoundé · Importing China → Cameroon',
    titleTop: 'The tech you want,',
    titleBottom: 'imported with expertise.',
    lead: 'Discover electronic products, order from China and receive your purchases in Cameroon, hassle-free.',
    ctaPrimary: 'Explore the shop',
    ctaSecondary: 'Request a product',
    stamp: 'CHINA ⇄ CAMEROON · TSI · YAOUNDÉ · ',
    planeLabel: 'TSI flight — electronics freight',
    routeFrom: 'Guangzhou',
    routeTo: 'Yaoundé',
    note: 'Pre-order → quote → deposit → delivery',
    shippedLabel: 'Shipped to',
    destination: 'Yaoundé, Cameroon',
    inFlight: 'In flight',
    mediaMainAlt: 'Premium smartphone in a curated studio presentation, TSI electronics selection',
    mediaSecondaryAlt: 'Headphones and laptop, the range of accessories imported by TSI',
    mediaSecondaryTag: 'Audio · Computing',
    routeAria: 'Air import route from Guangzhou (China) to Yaoundé (Cameroon)',
  },
  strip: {
    items: [
      'Imported from China',
      'Pre-order based',
      'Agreed deposit payment',
      'Delivery within Cameroon',
    ],
  },
  categories: {
    index: '01 — Catalogue',
    title: 'The world of electronics, within reach.',
    items: [
      {
        id: 'smartphones',
        href: '#boutique',
        name: { fr: 'Smartphones', en: 'Smartphones' },
        description: {
          fr: 'Les derniers modèles, sourcés directement en Chine.',
          en: 'The latest models, sourced directly from China.',
        },
        image:
          'https://images.pexels.com/photos/14168781/pexels-photo-14168781.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Smartphone moderne présenté sur fond sombre',
          en: 'Modern smartphone on a dark backdrop',
        },
      },
      {
        id: 'ordinateurs',
        href: '#boutique',
        name: { fr: 'Ordinateurs', en: 'Computers' },
        description: {
          fr: 'Portables et machines de travail pour tous les usages.',
          en: 'Laptops and work machines for every need.',
        },
        image:
          'https://images.pexels.com/photos/93405/pexels-photo-93405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Ordinateur portable fin vu de profil',
          en: 'Sleek laptop seen from the side',
        },
      },
      {
        id: 'accessoires',
        href: '#boutique',
        name: { fr: 'Accessoires', en: 'Accessories' },
        description: {
          fr: 'Écouteurs, montres et petits gadgets du quotidien.',
          en: 'Earbuds, watches and everyday gadgets.',
        },
        image:
          'https://images.pexels.com/photos/3892372/pexels-photo-3892372.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Accessoires et écouteurs disposés sur fond sombre',
          en: 'Accessories and headphones arranged on a dark surface',
        },
      },
      {
        id: 'electronique',
        href: '#boutique',
        name: { fr: 'Électronique et équipements', en: 'Electronics & equipment' },
        description: {
          fr: 'Du son, de l\u2019image et du matériel pour la maison.',
          en: 'Sound, image and gear for the home.',
        },
        image:
          'https://images.pexels.com/photos/29271204/pexels-photo-29271204.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Système audio stéréo noir avec cadrans',
          en: 'Black stereo audio system with dials',
        },
      },
    ],
  },
  products: {
    index: '02 — Selection',
    title: 'Selected today, imported tomorrow.',
    lead: 'A selection of products with prices displayed in FCFA. The amounts shown are illustrative for the current selection.',
    available: 'Available',
    preorder: 'Pre-order',
    priceLabel: 'Listed price',
    hotTag: 'Popular',
    newTag: 'New',
    view: 'View product',
    ctaOrder: 'Order on WhatsApp',
    ctaPreorder: 'Pre-order on WhatsApp',
    searchPlaceholder: 'Search a product or brand',
    filterStatus: 'Status',
    filterCategory: 'Category',
    all: 'All',
    noResults: 'No products match your search.',
    clearFilters: 'Reset filters',
    resultsLabel: 'products shown',
    items: [
      {
        id: 'p1',
        brand: 'Samsung',
        model: 'Galaxy S24 Ultra',
        category: 'smartphones',
        image:
          'https://images.pexels.com/photos/27062307/pexels-photo-27062307.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Smartphone au fini cuir sur fond sombre',
          en: 'Leather-finish smartphone on a dark surface',
        },
        price: 650000,
        status: 'available',
        tag: 'hot',
      },
      {
        id: 'p2',
        brand: 'Apple',
        model: 'MacBook Air M3',
        category: 'ordinateurs',
        image:
          'https://images.pexels.com/photos/4884111/pexels-photo-4884111.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Ordinateur portable moderne sur surface claire',
          en: 'Modern laptop on a light surface',
        },
        price: 750000,
        status: 'preorder',
        tag: null,
      },
      {
        id: 'p3',
        brand: 'Apple',
        model: 'AirPods Pro (2nd gen.)',
        category: 'accessoires',
        image:
          'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Écouteurs sans fil avec boîtier de charge',
          en: 'Wireless earbuds with charging case',
        },
        price: 110000,
        status: 'available',
        tag: 'new',
      },
      {
        id: 'p4',
        brand: 'Xiaomi',
        model: 'Redmi Note 13 Pro',
        category: 'smartphones',
        image:
          'https://images.pexels.com/photos/256198/pexels-photo-256198.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Smartphone au fini chromé élégant',
          en: 'Elegant chrome-finish smartphone',
        },
        price: 150000,
        status: 'available',
        tag: null,
      },
      {
        id: 'p5',
        brand: 'DJI',
        model: 'Mini 4K',
        category: 'electronique',
        image:
          'https://images.pexels.com/photos/9216597/pexels-photo-9216597.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Drone compact posé sur surface sombre',
          en: 'Compact drone resting on a dark surface',
        },
        price: 350000,
        status: 'preorder',
        tag: null,
      },
      {
        id: 'p6',
        brand: 'JBL',
        model: 'Charge 5',
        category: 'electronique',
        image:
          'https://images.pexels.com/photos/776101/pexels-photo-776101.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        alt: {
          fr: 'Enceinte et équipement audio dans un salon',
          en: 'Speaker and audio gear in a living room',
        },
        price: 85000,
        status: 'available',
        tag: 'hot',
      },
    ],
  },
  sourcing: {
    kicker: 'Sourcing service',
    title: 'Looking for a product you can\u2019t find in our shop?',
    lead: 'Send us a photo, a link or a description. We\u2019ll help you find the product that suits you.',
    cta: 'Make a request',
    hint: 'Fast reply on WhatsApp',
    stamps: ['TSI · SOURCING', 'CHINA → CAMEROON'],
  },
  steps: {
    index: '03 — How it works',
    title: 'How ordering works.',
    lead: 'A simple journey, from the shop to your door.',
    depositNote:
      'The deposit amount and the balance arrangements are agreed individually, depending on the product and your agreement with TSI.',
    items: [
      {
        num: '01',
        title: 'Choose your product',
        text: 'Browse the shop or ask for a specific product directly on WhatsApp.',
      },
      {
        num: '02',
        title: 'Receive your quotation',
        text: 'We confirm availability in China and send you a final quotation.',
      },
      {
        num: '03',
        title: 'Confirm with a deposit',
        text: 'You confirm your order by paying the agreed deposit. The balance follows the agreed terms.',
      },
      {
        num: '04',
        title: 'Receive your order',
        text: 'We keep you updated on WhatsApp until collection or delivery in Cameroon.',
      },
    ],
  },
  why: {
    index: '04 — Why TSI',
    title: 'Why choose TSI?',
    items: [
      {
        title: 'Access to Chinese products',
        text: 'Direct supply channels to find what never makes it to Cameroon.',
      },
      {
        title: 'Help choosing',
        text: 'We help you compare models and pick the right product.',
      },
      {
        title: 'Quote before confirmation',
        text: 'You know exactly what you\u2019ll pay before confirming any order.',
      },
      {
        title: 'Guidance during import',
        text: 'We follow every step and keep you informed until arrival.',
      },
      {
        title: 'Delivery in Cameroon',
        text: 'Collection in Yaoundé or arranged delivery, depending on your location.',
      },
    ],
  },
  faq: {
    index: '05 — FAQ',
    title: 'Frequently asked questions.',
    items: [
      {
        question: 'How do I place a pre-order?',
        answer:
          'Pick a product from the shop or send your request on WhatsApp. We confirm availability and the quotation, then you confirm with an agreed deposit.',
      },
      {
        question: 'How does the deposit payment work?',
        answer:
          'A deposit, agreed together depending on the product, starts the import. The balance is paid under the terms agreed with TSI.',
      },
      {
        question: 'Can I request a product that isn\u2019t in the catalogue?',
        answer:
          'Yes. Send a photo, a link or a simple description on WhatsApp and we\u2019ll search for the product for you.',
      },
      {
        question: 'How do I track my order?',
        answer:
          'We send you updates directly on WhatsApp, from confirmation to the product\u2019s arrival.',
      },
      {
        question: 'Do you deliver outside Yaoundé?',
        answer:
          'Collection happens in Yaoundé, and delivery can be arranged to other cities in Cameroon depending on the agreement.',
      },
      {
        question: 'How do I find out the final price?',
        answer:
          'Catalogue products display their price in FCFA. For a pre-order, we confirm availability and the final terms with you before confirmation.'
      },
    ],
  },
  finalCta: {
    title: 'A product on your mind? Let\u2019s talk.',
    lead: 'Message us on WhatsApp — we answer every import question.',
    button: 'Contact TSI on WhatsApp',
  },
  footer: {
    tagline: 'Electronics sourcing China → Cameroon, by pre-order.',
    navTitle: 'Navigation',
    contactTitle: 'Contact',
    langTitle: 'Language',
    location: 'Yaoundé, Cameroon',
    socials: [
      { label: 'Facebook', href: '#' },
      { label: 'Instagram', href: '#' },
      { label: 'TikTok', href: '#' },
    ],
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
  enquiry: {
    title: 'Request a product',
    lead: 'Send us your request directly on WhatsApp.',
    steps: [
      'Describe the product (brand, model, features).',
      'Add a photo or a link if you have one.',
      'Tell us your neighbourhood or delivery city.',
    ],
    close: 'Close',
    whatsapp: 'Write on WhatsApp',
  },
  productDialog: {
    available: 'Available',
    preorder: 'Pre-order',
    close: 'Close',
    availableLead: 'Message us on WhatsApp to confirm availability, collection or delivery.',
    preorderLead: 'Confirm this product on WhatsApp — we\u2019ll reply with the pre-order terms.',
    availableNote: 'The listed price is illustrative for the current selection. Availability and delivery terms are to be confirmed.',
    preorderNote: 'The listed price is illustrative for the current selection. Deposit and balance are agreed individually.',
  },
};
