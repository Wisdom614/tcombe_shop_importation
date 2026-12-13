import { Dictionary } from './types';

export const fr: Dictionary = {
  locale: 'fr',
  htmlLang: 'fr',
  nav: {
    items: [
      { href: '#accueil', label: 'Accueil' },
      { href: '#boutique', label: 'Boutique' },
      { href: '#comment-ca-marche', label: 'Comment ça marche' },
      { href: '#demander-produit', label: 'Demander un produit' },
      { href: '#a-propos', label: 'À propos' },
    ],
    cta: 'WhatsApp',
    menu: 'Menu',
    close: 'Fermer',
  },
  hero: {
    kicker: 'Yaoundé · Importation Chine → Cameroun',
    titleTop: 'Vos envies technologiques,',
    titleBottom: 'notre expertise à l\u2019import.',
    lead: 'Découvrez des produits électroniques, commandez depuis la Chine et recevez vos achats au Cameroun en toute simplicité.',
    ctaPrimary: 'Explorer la boutique',
    ctaSecondary: 'Demander un produit',
    stamp: 'CHINE ⇄ CAMEROUN · TSI · YAOUNDÉ · ',
    planeLabel: 'Vol TSI — fret électronique',
    routeFrom: 'Guangzhou',
    routeTo: 'Yaoundé',
    note: 'Précommande → devis → acompte → livraison',
    shippedLabel: 'Expédié vers',
    destination: 'Yaoundé, Cameroun',
    inFlight: 'En vol',
    mediaMainAlt: 'Smartphone premium en présentation soignée, sélection électronique TSI',
    mediaSecondaryAlt: 'Casque audio et ordinateur portable, gamme d\u2019accessoires importés par TSI',
    mediaSecondaryTag: 'Audio · Informatique',
    routeAria: 'Route d\u2019importation aérienne de Guangzhou (Chine) à Yaoundé (Cameroun)',
  },
  strip: {
    items: [
      'Importation depuis la Chine',
      'Commandes sur précommande',
      'Paiement par acompte convenu',
      'Livraison au Cameroun',
    ],
  },
  categories: {
    index: '01 — Catalogue',
    title: 'Le monde de l\u2019électronique, à portée de main.',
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
    index: '02 — Sélection',
    title: 'Une sélection d\u2013hui, importée demain.',
    lead: 'Une sélection de produits avec leurs prix affichés en FCFA. Les montants présentés ici sont indicatifs pour la sélection actuelle.',
    available: 'Disponible',
    preorder: 'Précommande',
    priceLabel: 'Prix affiché',
    hotTag: 'Populaire',
    newTag: 'Nouveau',
    view: 'Voir le produit',
    ctaOrder: 'Commander sur WhatsApp',
    ctaPreorder: 'Précommander sur WhatsApp',
    searchPlaceholder: 'Rechercher un produit ou une marque',
    filterStatus: 'Statut',
    filterCategory: 'Catégorie',
    all: 'Tous',
    noResults: 'Aucun produit ne correspond à votre recherche.',
    clearFilters: 'Réinitialiser les filtres',
    resultsLabel: 'produits affichés',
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
        model: 'AirPods Pro (2ᵉ gén.)',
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
    kicker: 'Service de sourcing',
    title: 'Vous cherchez un produit introuvable dans notre boutique ?',
    lead: 'Envoyez-nous une photo, un lien ou une description. Nous vous aiderons à trouver le produit qui vous convient.',
    cta: 'Faire une demande',
    hint: 'Réponse rapide sur WhatsApp',
    stamps: ['TSI · SOURCING', 'CHINE → CAMEROUN'],
  },
  steps: {
    index: '03 — Mode d\u2019emploi',
    title: 'Comment ça marche.',
    lead: 'Un parcours simple, de la boutique à la livraison.',
    depositNote:
      'Le montant de l\u2019acompte et les modalités du solde sont convenus individuellement, selon le produit et votre accord avec TSI.',
    items: [
      {
        num: '01',
        title: 'Choisissez votre produit',
        text: 'Parcourez la boutique ou demandez un produit précis directement sur WhatsApp.',
      },
      {
        num: '02',
        title: 'Recevez votre devis',
        text: 'Nous confirmons la disponibilité en Chine et vous transmettons un devis final.',
      },
      {
        num: '03',
        title: 'Confirmez avec un acompte',
        text: 'Vous validez votre commande en réglant l\u2019acompte convenu. Le solde suit les modalités convenues.',
      },
      {
        num: '04',
        title: 'Recevez votre commande',
        text: 'Nous vous tenons informé par WhatsApp jusqu\u2019au retrait ou à la livraison au Cameroun.',
      },
    ],
  },
  why: {
    index: '04 — Pourquoi TSI',
    title: 'Pourquoi choisir TSI ?',
    items: [
      {
        title: 'Accès aux produits chinois',
        text: 'Des circuits d\u2019approvisionnement directs pour trouver ce qui n\u2019arrive pas jusqu\u2019ici.',
      },
      {
        title: 'Assistance dans le choix',
        text: 'Nous vous aidons à comparer les modèles et à choisir le bon produit.',
      },
      {
        title: 'Devis avant confirmation',
        text: 'Vous savez exactement quoi payer avant toute confirmation de commande.',
      },
      {
        title: 'Accompagnement pendant l\u2019importation',
        text: 'Nous suivons chaque étape et vous informons jusqu\u2019à l\u2019arrivée.',
      },
      {
        title: 'Livraison au Cameroun',
        text: 'Retrait à Yaoundé ou livraison organisée selon votre localisation.',
      },
    ],
  },
  faq: {
    index: '05 — FAQ',
    title: 'Questions fréquentes.',
    items: [
      {
        question: 'Comment passer une précommande ?',
        answer:
          'Choisissez un produit de la boutique ou envoyez votre demande sur WhatsApp. Nous confirmons la disponibilité et le devis, puis vous confirmez avec un acompte convenu.',
      },
      {
        question: 'Comment fonctionne le paiement par acompte ?',
        answer:
          'Un acompte, convenu ensemble selon le produit, permet de lancer l\u2019importation. Le solde est réglé selon les modalités convenues avec TSI.',
      },
      {
        question: 'Puis-je demander un produit absent du catalogue ?',
        answer:
          'Oui. Envoyez une photo, un lien ou une simple description sur WhatsApp et nous recherchons le produit pour vous.',
      },
      {
        question: 'Comment suivre ma commande ?',
        answer:
          'Nous vous envoyons des mises à jour directement sur WhatsApp, de la confirmation jusqu\u2019à l\u2019arrivée du produit.',
      },
      {
        question: 'Livrez-vous hors de Yaoundé ?',
        answer:
          'La collecte se fait à Yaoundé, et la livraison peut être organisée vers d\u2019autres villes du Cameroun selon l\u2019accord.',
      },
      {
        question: 'Comment connaître le prix final ?',
        answer:
          'Les produits du catalogue affichent leur prix en FCFA. Pour une précommande, nous confirmons la disponibilité et les modalités finales avec vous avant validation.'
      },
    ],
  },
  finalCta: {
    title: 'Un produit en tête ? Parlons-en.',
    lead: 'Écrivez-nous sur WhatsApp, nous répondons à toutes les questions d\u2019importation.',
    button: 'Contacter TSI sur WhatsApp',
  },
  footer: {
    tagline: 'Sourcing électronique Chine → Cameroun, sur précommande.',
    navTitle: 'Navigation',
    contactTitle: 'Contact',
    langTitle: 'Langue',
    location: 'Yaoundé, Cameroun',
    socials: [
      { label: 'Facebook', href: '#' },
      { label: 'Instagram', href: '#' },
      { label: 'TikTok', href: '#' },
    ],
    rights: 'Tous droits réservés.',
    backToTop: 'Retour en haut',
  },
  enquiry: {
    title: 'Demander un produit',
    lead: 'Envoyez-nous votre demande directement sur WhatsApp.',
    steps: [
      'Décrivez le produit (marque, modèle, caractéristiques).',
      'Ajoutez une photo ou un lien si vous en avez un.',
      'Précisez votre quartier ou ville de livraison.',
    ],
    close: 'Fermer',
    whatsapp: 'Écrire sur WhatsApp',
  },
  productDialog: {
    available: 'Disponible',
    preorder: 'Précommande',
    close: 'Fermer',
    availableLead: 'Écrivez-nous sur WhatsApp pour confirmer la disponibilité, le retrait ou la livraison.',
    preorderLead: 'Confirmez ce produit sur WhatsApp — nous vous répondons avec les modalités de précommande.',
    availableNote: 'Le prix affiché est indicatif pour la sélection actuelle. La disponibilité et les modalités de livraison sont à confirmer.',
    preorderNote: 'Le prix affiché est indicatif pour la sélection actuelle. Acompte et solde convenus individuellement.',
  },
};
