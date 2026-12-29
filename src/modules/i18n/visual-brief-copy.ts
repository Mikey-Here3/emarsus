import type { LanguageCode } from './languages';

export interface VisualBriefCopy {
  // Brand & Header
  brandSub: string;
  navFindHome: string;
  navCommunity: string;
  navLandlords: string;
  navHelp: string;
  navLogin: string;
  navSignUp: string;
  navSignOut: string;
  navLanguage: string;
  navCurrency: string;
  subBrowseTitle: string;
  subBrowseDesc: string;
  subSearchTitle: string;
  subSearchDesc: string;
  subDistrictsTitle: string;
  subDistrictsDesc: string;
  subHowTitle: string;
  subHowDesc: string;
  subHelpTitle: string;
  subHelpDesc: string;
  subFaqTitle: string;
  subFaqDesc: string;
  subAboutTitle: string;
  subAboutDesc: string;
  subContactTitle: string;
  subContactDesc: string;

  // Hero
  heroBoardSub: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix: string;
  heroSubheadline: string;
  heroRotate1: string;
  heroRotate2: string;
  heroRotate3: string;
  heroBeginning: string;
  heroCommunityCta: string;
  heroBrowseWarsaw: string;
  fieldCity: string;
  fieldDistrict: string;
  fieldAllDistricts: string;
  fieldMoveIn: string;
  fieldChooseMonth: string;
  fieldStayLength: string;
  monthsUnit: string;
  ctaFindMyHome: string;

  // Featured Listings
  featuredTitlePrefix: string;
  featuredTitleAccent: string;
  featuredSub: string;
  featuredBrowseAll: string;
  viewDetails: string;
  sampleListingsNote: string;

  // Community
  communityTitle: string;
  communityPrompt: string;
  samplePostsBadge: string;
  viewPost: string;
  createStudentPost: string;
  exploreCommunity: string;
  connectWith: string;
  publishPost: string;

  // How It Works
  howTitlePrefix: string;
  howTitleAccent: string;
  howSub: string;
  howStep1Code: string;
  howStep1Title: string;
  howStep1Body: string;
  howStep2Code: string;
  howStep2Title: string;
  howStep2Body: string;
  howStep3Code: string;
  howStep3Title: string;
  howStep3Body: string;
  howClosing: string;

  // Trust & Benefits
  trustTitle: string;
  trustStrikeOld: string;
  trustStrikeNew: string;
  trustSub: string;
  trust1Title: string;
  trust1Body: string;
  trust2Title: string;
  trust2Body: string;
  trust3Title: string;
  trust3Body: string;
  trust4Title: string;
  trust4Body: string;
  trustBannerTitle: string;
  trustBannerBody: string;

  // Persistent Shortcuts
  shortcutFindHome: string;
  shortcutFindHomeDesc: string;
  shortcutBudget: string;
  shortcutEmail: string;
  shortcutSend: string;
  shortcutSending: string;
  shortcutCommunity: string;
  shortcutCommunityShort: string;

  // Footer
  footerDesc: string;
  footerColFind: string;
  footerColCommunity: string;
  footerColLandlords: string;
  footerColHelp: string;
  footerRights: string;
  footerDisclaimer: string;
}

export const VISUAL_BRIEF_COPY: Record<LanguageCode, VisualBriefCopy> = {
  en: {
    brandSub: 'Warsaw · Student Living & Community',
    navFindHome: 'Find a Home',
    navCommunity: 'Community',
    navLandlords: 'For Landlords',
    navHelp: 'Help',
    navLogin: 'Log in',
    navSignUp: 'Sign up',
    navSignOut: 'Sign out',
    navLanguage: 'Language',
    navCurrency: 'Currency',
    subBrowseTitle: 'Browse Accommodation',
    subBrowseDesc: 'Rooms, studios & shared flats in Warsaw',
    subSearchTitle: 'Search with Filters',
    subSearchDesc: 'Filter by district, budget & stay length',
    subDistrictsTitle: 'Warsaw Districts Guide',
    subDistrictsDesc: 'Compare campuses & metro corridors',
    subHowTitle: 'How ErasmusHousing Works',
    subHowDesc: 'Step-by-step discovery and booking',
    subHelpTitle: 'Help Center',
    subHelpDesc: 'Student and landlord guidance',
    subFaqTitle: 'FAQ',
    subFaqDesc: 'Answers on pricing, deposits & holds',
    subAboutTitle: 'About ErasmusHousing',
    subAboutDesc: 'Our mission and Warsaw operations',
    subContactTitle: 'Contact Support',
    subContactDesc: 'Speak directly with our team',

    heroBoardSub: 'Student accommodation & community',
    heroTitlePrefix: 'Live the',
    heroTitleHighlight: 'Erasmus',
    heroTitleSuffix: 'dream.',
    heroSubheadline: "Big adventure ahead. Let's find you a home.",
    heroRotate1: 'Affordable stays.',
    heroRotate2: 'Cosy spaces.',
    heroRotate3: 'Unforgettable experiences.',
    heroBeginning: 'Your room is the beginning of everything.',
    heroCommunityCta: 'Meet your Erasmus community',
    heroBrowseWarsaw: 'Browse all Warsaw rooms',
    fieldCity: 'City',
    fieldDistrict: 'District',
    fieldAllDistricts: 'All districts',
    fieldMoveIn: 'Move-in',
    fieldChooseMonth: 'Choose month',
    fieldStayLength: 'Stay length',
    monthsUnit: 'months',
    ctaFindMyHome: 'Find my home',

    featuredTitlePrefix: 'Find a safe student place to',
    featuredTitleAccent: 'call home',
    featuredSub: 'Featured student accommodation',
    featuredBrowseAll: 'Browse all accommodation',
    viewDetails: 'View details',
    sampleListingsNote:
      'Sample listings shown for development preview — live landlord inventory connects once the database is enabled.',

    communityTitle: 'Your Erasmus community',
    communityPrompt:
      'Looking for a buddy? Post here. Find flatmates, search together, and meet Erasmus students before arriving.',
    samplePostsBadge: 'Sample posts (development preview)',
    viewPost: 'View post',
    createStudentPost: 'Create a student post',
    exploreCommunity: 'Explore the community',
    connectWith: 'Connect with',
    publishPost: 'Publish post',

    howTitlePrefix: "From 'Where to?' to",
    howTitleAccent: "'I'm home!'",
    howSub: "Your journey has a beginning. Let's make it a good one.",
    howStep1Code: '01 · THE EXCITEMENT',
    howStep1Title: 'A new city awaits!',
    howStep1Body: "Got your acceptance letter? Now it's time to find the place you'll call home.",
    howStep2Code: '02 · THE HOME',
    howStep2Title: 'Find your little corner.',
    howStep2Body: 'Discover affordable spaces that fit your budget, lifestyle and student plans.',
    howStep3Code: '03 · THE MEMORIES',
    howStep3Title: 'Make this chapter yours.',
    howStep3Body: 'Meet new people, explore new places and enjoy every moment abroad.',
    howClosing: 'Your adventure deserves a happy beginning.',

    trustTitle: 'Your Erasmus journey, supported at every step.',
    trustStrikeOld: 'Guesswork and hidden fees',
    trustStrikeNew: 'Simple, transparent and secure discovery.',
    trustSub: "We're here to help you make informed decisions with confidence.",
    trust1Title: 'Personal assistance',
    trust1Body:
      'Get guidance from our support team in your preferred available language, from your first enquiry to your booking.',
    trust2Title: 'Safer accommodation choices',
    trust2Body:
      'Verified listings are clearly identified, with property and provider information available for review.',
    trust3Title: 'Transparent pricing',
    trust3Body:
      'Compare student-friendly prices, deposits and additional charges before making your decision.',
    trust4Title: '100% online discovery',
    trust4Body:
      'Explore accommodation from anywhere, review the details and contact providers before travelling.',
    trustBannerTitle: 'Your confidence matters',
    trustBannerBody:
      'Clear information. Transparent costs. Support when you need it. Every step should help you feel more confident about finding your new home.',

    shortcutFindHome: 'Find me a home',
    shortcutFindHomeDesc:
      'Share your monthly budget and email — our team will help you narrow down Warsaw options.',
    shortcutBudget: 'Monthly budget',
    shortcutEmail: 'Your email',
    shortcutSend: 'Send enquiry',
    shortcutSending: 'Sending…',
    shortcutCommunity: 'Meet your Erasmus people',
    shortcutCommunityShort: 'Community',

    footerDesc:
      'Student accommodation discovery and student community for international students in Warsaw and Poland. Live the Erasmus dream.',
    footerColFind: 'Find a Home',
    footerColCommunity: 'Community',
    footerColLandlords: 'Landlords',
    footerColHelp: 'Help & Policies',
    footerRights: 'All rights reserved.',
    footerDisclaimer:
      'Independent student accommodation platform — not affiliated with Erasmus+ or ESN.',
  },

  pl: {
    brandSub: 'Warszawa · Zakwaterowanie i Społeczność',
    navFindHome: 'Znajdź mieszkanie',
    navCommunity: 'Społeczność',
    navLandlords: 'Dla właścicieli',
    navHelp: 'Pomoc',
    navLogin: 'Zaloguj się',
    navSignUp: 'Dołącz',
    navSignOut: 'Wyloguj się',
    navLanguage: 'Język',
    navCurrency: 'Waluta',
    subBrowseTitle: 'Przeglądaj oferty',
    subBrowseDesc: 'Pokoje, kawalerki i mieszkania w Warszawie',
    subSearchTitle: 'Szukaj z filtrami',
    subSearchDesc: 'Filtruj według dzielnicy, budżetu i długości pobytu',
    subDistrictsTitle: 'Przewodnik po dzielnicach',
    subDistrictsDesc: 'Porównaj uczelnie i dojazd metrem',
    subHowTitle: 'Jak działa ErasmusHousing',
    subHowDesc: 'Wyszukiwanie i rezerwacja krok po kroku',
    subHelpTitle: 'Centrum pomocy',
    subHelpDesc: 'Wsparcie dla studentów i właścicieli',
    subFaqTitle: 'FAQ',
    subFaqDesc: 'Odpowiedzi o czynszu, kaucji i rezerwacji',
    subAboutTitle: 'O ErasmusHousing',
    subAboutDesc: 'Nasza misja i zespół w Warszawie',
    subContactTitle: 'Kontakt z pomocą',
    subContactDesc: 'Skontaktuj się bezpośrednio z zespołem',

    heroBoardSub: 'Zakwaterowanie studenckie i społeczność',
    heroTitlePrefix: 'Przeżyj',
    heroTitleHighlight: 'Erasmus',
    heroTitleSuffix: 'jak ze snu.',
    heroSubheadline: 'Wielka przygoda przed Tobą. Znajdźmy Ci dom.',
    heroRotate1: 'Przystępne pobyty.',
    heroRotate2: 'Przytulne pokoje.',
    heroRotate3: 'Niezapomniane chwile.',
    heroBeginning: 'Twój pokój to początek wszystkiego.',
    heroCommunityCta: 'Poznaj społeczność Erasmus',
    heroBrowseWarsaw: 'Zobacz wszystkie pokoje w Warszawie',
    fieldCity: 'Miasto',
    fieldDistrict: 'Dzielnica',
    fieldAllDistricts: 'Wszystkie dzielnice',
    fieldMoveIn: 'Wprowadzenie',
    fieldChooseMonth: 'Wybierz miesiąc',
    fieldStayLength: 'Długość pobytu',
    monthsUnit: 'mies.',
    ctaFindMyHome: 'Znajdź mój dom',

    featuredTitlePrefix: 'Znajdź bezpieczne miejsce studenckie, które',
    featuredTitleAccent: 'nazwiesz domem',
    featuredSub: 'Polecane zakwaterowanie studenckie',
    featuredBrowseAll: 'Zobacz wszystkie oferty',
    viewDetails: 'Zobacz szczegóły',
    sampleListingsNote:
      'Przykładowe oferty w trybie podglądu — prawdziwe ogłoszenia właścicieli łączą się po uruchomieniu bazy danych.',

    communityTitle: 'Twoja społeczność Erasmus',
    communityPrompt:
      'Szukasz współlokatora? Napisz tutaj. Znajdź znajomych, szukajcie razem i poznajcie się przed przyjazdem.',
    samplePostsBadge: 'Przykładowe posty (podgląd)',
    viewPost: 'Zobacz post',
    createStudentPost: 'Dodaj post studenta',
    exploreCommunity: 'Przeglądaj społeczność',
    connectWith: 'Połącz się z',
    publishPost: 'Opublikuj post',

    howTitlePrefix: 'Od „Dokąd?” do',
    howTitleAccent: '„Jestem w domu!”',
    howSub: 'Twoja podróż ma początek. Sprawmy, aby był udany.',
    howStep1Code: '01 · EKSCYTACJA',
    howStep1Title: 'Nowe miasto czeka!',
    howStep1Body: 'Masz list akceptacyjny? Czas znaleźć miejsce, które nazwiesz domem.',
    howStep2Code: '02 · DOM',
    howStep2Title: 'Znajdź swój kąt.',
    howStep2Body: 'Odkryj przystępne miejsca dopasowane do budżetu i planów studenckich.',
    howStep3Code: '03 · WSPOMNIENIA',
    howStep3Title: 'Uczyń ten rozdział swoim.',
    howStep3Body: 'Poznawaj ludzi, odkrywaj nowe miejsca i ciesz się każdą chwilą za granicą.',
    howClosing: 'Twoja przygoda zasługuje na szczęśliwy początek.',

    trustTitle: 'Twoja podróż Erasmus wspierana na każdym kroku.',
    trustStrikeOld: 'Zgadywanie i ukryte opłaty',
    trustStrikeNew: 'Proste, przejrzyste i bezpieczne wyszukiwanie.',
    trustSub: 'Pomagamy podejmować świadome decyzje ze spokojem.',
    trust1Title: 'Osobiste wsparcie',
    trust1Body:
      'Wsparcie naszego zespołu w wybranym dostępnym języku od pierwszego zapytania do rezerwacji.',
    trust2Title: 'Bezpieczniejsze wybory',
    trust2Body:
      'Zweryfikowane oferty są wyraźnie oznaczone wraz z informacjami o nieruchomości i właścicielu.',
    trust3Title: 'Przejrzyste ceny',
    trust3Body: 'Porównaj studenckie ceny, kaucje i opłaty dodatkowe przed podjęciem decyzji.',
    trust4Title: '100% wyszukiwanie online',
    trust4Body: 'Przeglądaj oferty z dowolnego miejsca i kontaktuj się z gospodarzami przed wyjazdem.',
    trustBannerTitle: 'Twoje zaufanie ma znaczenie',
    trustBannerBody:
      'Jasne informacje. Przejrzyste koszty. Wsparcie, kiedy go potrzebujesz. Każdy krok ma dawać pewność w wyborze domu.',

    shortcutFindHome: 'Znajdź mi dom',
    shortcutFindHomeDesc:
      'Podaj miesięczny budżet i e-mail — nasz zespół pomoże zawęzić opcje w Warszawie.',
    shortcutBudget: 'Miesięczny budżet',
    shortcutEmail: 'Twój e-mail',
    shortcutSend: 'Wyślij zapytanie',
    shortcutSending: 'Wysyłanie…',
    shortcutCommunity: 'Poznaj ludzi z Erasmusa',
    shortcutCommunityShort: 'Społeczność',

    footerDesc:
      'Platforma zakwaterowania i społeczność studencka dla studentów międzynarodowych w Warszawie i Polsce.',
    footerColFind: 'Znajdź mieszkanie',
    footerColCommunity: 'Społeczność',
    footerColLandlords: 'Właściciele',
    footerColHelp: 'Pomoc i zasady',
    footerRights: 'Wszelkie prawa zastrzeżone.',
    footerDisclaimer:
      'Niezależna platforma zakwaterowania studenckiego — brak oficjalnego powiązania z Erasmus+ lub ESN.',
  },

  de: {
    brandSub: 'Warschau · Studentisches Wohnen & Community',
    navFindHome: 'Zuhause finden',
    navCommunity: 'Community',
    navLandlords: 'Für Vermieter',
    navHelp: 'Hilfe',
    navLogin: 'Anmelden',
    navSignUp: 'Registrieren',
    navSignOut: 'Abmelden',
    navLanguage: 'Sprache',
    navCurrency: 'Währung',
    subBrowseTitle: 'Unterkünfte entdecken',
    subBrowseDesc: 'Zimmer, Studios & WGs in Warschau',
    subSearchTitle: 'Mit Filtern suchen',
    subSearchDesc: 'Nach Bezirk, Budget & Mietdauer filtern',
    subDistrictsTitle: 'Warschau-Bezirksguide',
    subDistrictsDesc: 'Hochschulen & Metro-Anbindung vergleichen',
    subHowTitle: 'So funktioniert ErasmusHousing',
    subHowDesc: 'Schritt-für-Schritt zur Unterkunft',
    subHelpTitle: 'Hilfecenter',
    subHelpDesc: 'Leitfäden für Studierende & Vermieter',
    subFaqTitle: 'FAQ',
    subFaqDesc: 'Antworten zu Miete, Kaution & Buchung',
    subAboutTitle: 'Über ErasmusHousing',
    subAboutDesc: 'Unsere Mission und unser Team in Warschau',
    subContactTitle: 'Support kontaktieren',
    subContactDesc: 'Direkt mit unserem Team sprechen',

    heroBoardSub: 'Studentenunterkünfte & Community',
    heroTitlePrefix: 'Lebe den',
    heroTitleHighlight: 'Erasmus',
    heroTitleSuffix: '-Traum.',
    heroSubheadline: 'Großes Abenteuer voraus. Lass uns dein Zuhause finden.',
    heroRotate1: 'Bezahlbare Unterkünfte.',
    heroRotate2: 'Gemütliche Zimmer.',
    heroRotate3: 'Unvergessliche Erlebnisse.',
    heroBeginning: 'Dein Zimmer ist der Anfang von allem.',
    heroCommunityCta: 'Triff deine Erasmus-Community',
    heroBrowseWarsaw: 'Alle Zimmer in Warschau ansehen',
    fieldCity: 'Stadt',
    fieldDistrict: 'Bezirk',
    fieldAllDistricts: 'Alle Bezirke',
    fieldMoveIn: 'Einzug',
    fieldChooseMonth: 'Monat wählen',
    fieldStayLength: 'Aufenthalt',
    monthsUnit: 'Monate',
    ctaFindMyHome: 'Mein Zuhause finden',

    featuredTitlePrefix: 'Finde einen sicheren Studentenort zum',
    featuredTitleAccent: 'Zuhausesein',
    featuredSub: 'Ausgewählte Studentenunterkünfte',
    featuredBrowseAll: 'Alle Unterkünfte ansehen',
    viewDetails: 'Details ansehen',
    sampleListingsNote:
      'Beispielinserate zur Entwicklungsvorschau — echte Angebote folgen nach Datenbankanbindung.',

    communityTitle: 'Deine Erasmus-Community',
    communityPrompt:
      'Auf der Suche nach Mitbewohnern? Poste hier, sucht gemeinsam und lernt Studierende vor der Ankunft kennen.',
    samplePostsBadge: 'Beispielbeiträge (Vorschau)',
    viewPost: 'Beitrag ansehen',
    createStudentPost: 'Beitrag erstellen',
    exploreCommunity: 'Community entdecken',
    connectWith: 'Verbinden mit',
    publishPost: 'Veröffentlichen',

    howTitlePrefix: 'Von „Wohin?“ bis',
    howTitleAccent: '„Ich bin zuhause!“',
    howSub: 'Deine Reise hat einen Anfang. Machen wir ihn großartig.',
    howStep1Code: '01 · VORFREUDE',
    howStep1Title: 'Eine neue Stadt wartet!',
    howStep1Body: 'Zulassung erhalten? Jetzt ist es Zeit für dein neues Zuhause.',
    howStep2Code: '02 · DAS ZUHAUSE',
    howStep2Title: 'Finde deinen Lieblingsplatz.',
    howStep2Body: 'Entdecke bezahlbare Unterkünfte passend zu Budget und Studium.',
    howStep3Code: '03 · ERINNERUNGEN',
    howStep3Title: 'Mach dieses Kapitel zu deinem.',
    howStep3Body: 'Lerne neue Leute kennen und genieße jeden Moment im Ausland.',
    howClosing: 'Dein Abenteuer verdient einen glücklichen Start.',

    trustTitle: 'Deine Erasmus-Reise, bei jedem Schritt begleitet.',
    trustStrikeOld: 'Rätselraten und versteckte Kosten',
    trustStrikeNew: 'Einfache, transparente und sichere Suche.',
    trustSub: 'Wir helfen dir, mit Vertrauen informierte Entscheidungen zu treffen.',
    trust1Title: 'Persönliche Unterstützung',
    trust1Body:
      'Hilfe von unserem Support-Team in deiner gewünschten verfügbaren Sprache von der ersten Anfrage bis zur Buchung.',
    trust2Title: 'Sicherere Unterkunftswahl',
    trust2Body:
      'Verifizierte Inserate sind klar gekennzeichnet, mit geprüften Objekt- und Anbieterangaben.',
    trust3Title: 'Transparente Preise',
    trust3Body: 'Vergleiche Mieten, Kautionen und Nebenkosten vor deiner Entscheidung.',
    trust4Title: '100% Online-Entdeckung',
    trust4Body: 'Entdecke Optionen von überall und kontaktiere Anbieter vor der Abreise.',
    trustBannerTitle: 'Dein Vertrauen zählt',
    trustBannerBody:
      'Klare Informationen. Transparente Kosten. Unterstützung, wenn du sie brauchst.',

    shortcutFindHome: 'Finde mir ein Zuhause',
    shortcutFindHomeDesc:
      'Teile Monatsbudget und E-Mail — unser Team hilft dir bei Optionen in Warschau.',
    shortcutBudget: 'Monatsbudget',
    shortcutEmail: 'Deine E-Mail',
    shortcutSend: 'Anfrage senden',
    shortcutSending: 'Wird gesendet…',
    shortcutCommunity: 'Triff deine Erasmus-Leute',
    shortcutCommunityShort: 'Community',

    footerDesc:
      'Studentenunterkünfte und Community für internationale Studierende in Warschau und Polen.',
    footerColFind: 'Zuhause finden',
    footerColCommunity: 'Community',
    footerColLandlords: 'Vermieter',
    footerColHelp: 'Hilfe & Richtlinien',
    footerRights: 'Alle Rechte vorbehalten.',
    footerDisclaimer:
      'Unabhängige Plattform für studentisches Wohnen — keine offizielle Verbindung zu Erasmus+ oder ESN.',
  },

  es: {
    brandSub: 'Varsovia · Alojamiento y Comunidad',
    navFindHome: 'Buscar hogar',
    navCommunity: 'Comunidad',
    navLandlords: 'Para propietarios',
    navHelp: 'Ayuda',
    navLogin: 'Iniciar sesión',
    navSignUp: 'Registrarse',
    navSignOut: 'Cerrar sesión',
    navLanguage: 'Idioma',
    navCurrency: 'Moneda',
    subBrowseTitle: 'Explorar alojamientos',
    subBrowseDesc: 'Habitaciones, estudios y pisos en Varsovia',
    subSearchTitle: 'Buscar con filtros',
    subSearchDesc: 'Filtra por distrito, presupuesto y estancia',
    subDistrictsTitle: 'Guía de distritos',
    subDistrictsDesc: 'Compara campus y líneas de metro',
    subHowTitle: 'Cómo funciona ErasmusHousing',
    subHowDesc: 'Búsqueda y reserva paso a paso',
    subHelpTitle: 'Centro de ayuda',
    subHelpDesc: 'Guías para estudiantes y propietarios',
    subFaqTitle: 'Preguntas frecuentes',
    subFaqDesc: 'Dudas sobre precios, fianzas y reservas',
    subAboutTitle: 'Sobre ErasmusHousing',
    subAboutDesc: 'Nuestra misión y equipo en Varsovia',
    subContactTitle: 'Contactar soporte',
    subContactDesc: 'Habla directamente con nuestro equipo',

    heroBoardSub: 'Alojamiento estudiantil y comunidad',
    heroTitlePrefix: 'Vive el sueño',
    heroTitleHighlight: 'Erasmus',
    heroTitleSuffix: '.',
    heroSubheadline: 'Gran aventura por delante. Encontremos tu hogar.',
    heroRotate1: 'Estancias asequibles.',
    heroRotate2: 'Espacios acogedores.',
    heroRotate3: 'Experiencias inolvidables.',
    heroBeginning: 'Tu habitación es el comienzo de todo.',
    heroCommunityCta: 'Conoce tu comunidad Erasmus',
    heroBrowseWarsaw: 'Ver habitaciones en Varsovia',
    fieldCity: 'Ciudad',
    fieldDistrict: 'Distrito',
    fieldAllDistricts: 'Todos los distritos',
    fieldMoveIn: 'Entrada',
    fieldChooseMonth: 'Elegir mes',
    fieldStayLength: 'Duración',
    monthsUnit: 'meses',
    ctaFindMyHome: 'Buscar mi hogar',

    featuredTitlePrefix: 'Encuentra un hogar estudiantil seguro para',
    featuredTitleAccent: 'sentirte en casa',
    featuredSub: 'Alojamiento estudiantil destacado',
    featuredBrowseAll: 'Ver todos los alojamientos',
    viewDetails: 'Ver detalles',
    sampleListingsNote:
      'Anuncios de muestra para vista previa — el inventario real se conecta con la base de datos.',

    communityTitle: 'Tu comunidad Erasmus',
    communityPrompt:
      '¿Buscas compañero de piso? Publica aquí y conoce a otros estudiantes antes de llegar.',
    samplePostsBadge: 'Publicaciones de muestra',
    viewPost: 'Ver publicación',
    createStudentPost: 'Crear publicación',
    exploreCommunity: 'Explorar la comunidad',
    connectWith: 'Conectar con',
    publishPost: 'Publicar',

    howTitlePrefix: 'De "¿A dónde?" a',
    howTitleAccent: '"¡Estoy en casa!"',
    howSub: 'Tu viaje tiene un comienzo. Hagamos que sea genial.',
    howStep1Code: '01 · LA EMOCIÓN',
    howStep1Title: '¡Una nueva ciudad te espera!',
    howStep1Body: '¿Recibiste tu carta de aceptación? Es hora de encontrar tu hogar.',
    howStep2Code: '02 · EL HOGAR',
    howStep2Title: 'Encuentra tu rincón.',
    howStep2Body: 'Descubre espacios asequibles adaptados a tu presupuesto y planes.',
    howStep3Code: '03 · LOS RECUERDOS',
    howStep3Title: 'Haz tuyo este capítulo.',
    howStep3Body: 'Conoce gente nueva, explora lugares y disfruta cada momento.',
    howClosing: 'Tu aventura merece un comienzo feliz.',

    trustTitle: 'Tu viaje Erasmus, acompañado en cada paso.',
    trustStrikeOld: 'Dudas y cargos ocultos',
    trustStrikeNew: 'Búsqueda simple, transparente y segura.',
    trustSub: 'Estamos aquí para ayudarte a decidir con confianza.',
    trust1Title: 'Asistencia personal',
    trust1Body:
      'Orientación de nuestro equipo en tu idioma disponible preferido, desde tu primera consulta hasta la reserva.',
    trust2Title: 'Opciones más seguras',
    trust2Body:
      'Los alojamientos verificados se identifican claramente con datos de la propiedad y del anfitrión.',
    trust3Title: 'Precios transparentes',
    trust3Body: 'Compara alquileres, fianzas y gastos adicionales antes de decidir.',
    trust4Title: '100% búsqueda online',
    trust4Body: 'Explora opciones desde cualquier lugar y contacta antes de viajar.',
    trustBannerTitle: 'Tu confianza importa',
    trustBannerBody:
      'Información clara. Costes transparentes. Apoyo cuando lo necesites.',

    shortcutFindHome: 'Encuéntrame hogar',
    shortcutFindHomeDesc:
      'Comparte tu presupuesto mensual y correo — te ayudamos a filtrar opciones en Varsovia.',
    shortcutBudget: 'Presupuesto mensual',
    shortcutEmail: 'Tu correo',
    shortcutSend: 'Enviar consulta',
    shortcutSending: 'Enviando…',
    shortcutCommunity: 'Conoce gente Erasmus',
    shortcutCommunityShort: 'Comunidad',

    footerDesc:
      'Plataforma de alojamiento estudiantil y comunidad para estudiantes internacionales en Varsovia y Polonia.',
    footerColFind: 'Buscar hogar',
    footerColCommunity: 'Comunidad',
    footerColLandlords: 'Propietarios',
    footerColHelp: 'Ayuda y políticas',
    footerRights: 'Todos los derechos reservados.',
    footerDisclaimer:
      'Plataforma independiente de alojamiento estudiantil — sin afiliación oficial con Erasmus+ ni ESN.',
  },

  fr: {
    brandSub: 'Varsovie · Logement & Communauté',
    navFindHome: 'Trouver un logement',
    navCommunity: 'Communauté',
    navLandlords: 'Propriétaires',
    navHelp: 'Aide',
    navLogin: 'Connexion',
    navSignUp: "S'inscrire",
    navSignOut: 'Déconnexion',
    navLanguage: 'Langue',
    navCurrency: 'Devise',
    subBrowseTitle: 'Parcourir les logements',
    subBrowseDesc: 'Chambres, studios et colocations à Varsovie',
    subSearchTitle: 'Recherche avec filtres',
    subSearchDesc: 'Filtrer par quartier, budget et durée',
    subDistrictsTitle: 'Guide des quartiers',
    subDistrictsDesc: 'Comparer les campus et lignes de métro',
    subHowTitle: 'Comment fonctionne ErasmusHousing',
    subHowDesc: 'Découverte et réservation étape par étape',
    subHelpTitle: "Centre d'aide",
    subHelpDesc: 'Conseils pour étudiants et propriétaires',
    subFaqTitle: 'FAQ',
    subFaqDesc: 'Réponses sur loyers, dépôts et réservations',
    subAboutTitle: "À propos d'ErasmusHousing",
    subAboutDesc: 'Notre mission et notre équipe à Varsovie',
    subContactTitle: 'Contacter le support',
    subContactDesc: 'Parlez directement à notre équipe',

    heroBoardSub: 'Logement étudiant et communauté',
    heroTitlePrefix: 'Vivez le rêve',
    heroTitleHighlight: 'Erasmus',
    heroTitleSuffix: '.',
    heroSubheadline: 'Une grande aventure vous attend. Trouvons votre logement.',
    heroRotate1: 'Séjours abordables.',
    heroRotate2: 'Espaces chaleureux.',
    heroRotate3: 'Expériences inoubliables.',
    heroBeginning: 'Votre chambre est le début de tout.',
    heroCommunityCta: 'Rejoindre la communauté Erasmus',
    heroBrowseWarsaw: 'Voir toutes les chambres à Varsovie',
    fieldCity: 'Ville',
    fieldDistrict: 'Quartier',
    fieldAllDistricts: 'Tous les quartiers',
    fieldMoveIn: 'Arrivée',
    fieldChooseMonth: 'Choisir un mois',
    fieldStayLength: 'Durée',
    monthsUnit: 'mois',
    ctaFindMyHome: 'Trouver mon logement',

    featuredTitlePrefix: 'Trouvez un endroit où',
    featuredTitleAccent: 'vous sentir chez vous',
    featuredSub: 'Logements étudiants en vedette',
    featuredBrowseAll: 'Voir tous les logements',
    viewDetails: 'Voir les détails',
    sampleListingsNote:
      'Annonces exemples pour aperçu — les offres réelles se connectent avec la base de données.',

    communityTitle: 'Votre communauté Erasmus',
    communityPrompt:
      'Vous cherchez un colocataire ? Publiez ici et rencontrez des étudiants avant votre arrivée.',
    samplePostsBadge: 'Exemples de publications',
    viewPost: 'Voir le post',
    createStudentPost: 'Créer un post',
    exploreCommunity: 'Explorer la communauté',
    connectWith: 'Contacter',
    publishPost: 'Publier',

    howTitlePrefix: 'De « Où aller ? » à',
    howTitleAccent: '« Je suis chez moi ! »',
    howSub: 'Votre voyage a un début. Rendons-le inoubliable.',
    howStep1Code: '01 · L’ENTHOUSIASME',
    howStep1Title: 'Une nouvelle ville vous attend !',
    howStep1Body: 'Lettre d’acceptation reçue ? Il est temps de trouver votre chez-vous.',
    howStep2Code: '02 · LE LOGEMENT',
    howStep2Title: 'Trouvez votre petit coin.',
    howStep2Body: 'Découvrez des espaces abordables adaptés à votre budget et vos études.',
    howStep3Code: '03 · LES SOUVENIRS',
    howStep3Title: 'Faites de ce chapitre le vôtre.',
    howStep3Body: 'Rencontrez du monde, explorez et profitez de chaque instant.',
    howClosing: 'Votre aventure mérite un beau commencement.',

    trustTitle: 'Votre séjour Erasmus, accompagné à chaque étape.',
    trustStrikeOld: 'Incertitudes et frais cachés',
    trustStrikeNew: 'Une recherche simple, transparente et sereine.',
    trustSub: 'Nous vous aidons à décider en toute confiance.',
    trust1Title: 'Assistance personnelle',
    trust1Body:
      'Accompagnement par notre équipe dans votre langue disponible préférée, de la première demande à la réservation.',
    trust2Title: 'Choix plus sûrs',
    trust2Body:
      'Les annonces vérifiées sont clairement identifiées avec les informations du logement et du propriétaire.',
    trust3Title: 'Tarifs transparents',
    trust3Body: 'Comparez loyers, dépôts et frais supplémentaires avant de décider.',
    trust4Title: 'Découverte 100% en ligne',
    trust4Body: 'Explorez depuis n’importe où et contactez les hôtes avant de voyager.',
    trustBannerTitle: 'Votre confiance compte',
    trustBannerBody:
      'Informations claires. Coûts transparents. Aide quand vous en avez besoin.',

    shortcutFindHome: 'Trouvez-moi un logement',
    shortcutFindHomeDesc:
      'Indiquez votre budget mensuel et votre e-mail — notre équipe vous aide à choisir à Varsovie.',
    shortcutBudget: 'Budget mensuel',
    shortcutEmail: 'Votre e-mail',
    shortcutSend: 'Envoyer la demande',
    shortcutSending: 'Envoi…',
    shortcutCommunity: 'Rencontrez vos pairs Erasmus',
    shortcutCommunityShort: 'Communauté',

    footerDesc:
      'Plateforme de logement étudiant et communauté pour les étudiants internationaux à Varsovie et en Pologne.',
    footerColFind: 'Trouver un logement',
    footerColCommunity: 'Communauté',
    footerColLandlords: 'Propriétaires',
    footerColHelp: 'Aide & Politiques',
    footerRights: 'Tous droits réservés.',
    footerDisclaimer:
      'Plateforme indépendante de logement étudiant — non affiliée à Erasmus+ ni ESN.',
  },

  it: {
    brandSub: 'Varsavia · Alloggi & Community',
    navFindHome: 'Trova casa',
    navCommunity: 'Community',
    navLandlords: 'Per proprietari',
    navHelp: 'Aiuto',
    navLogin: 'Accedi',
    navSignUp: 'Registrati',
    navSignOut: 'Esci',
    navLanguage: 'Lingua',
    navCurrency: 'Valuta',
    subBrowseTitle: 'Esplora alloggi',
    subBrowseDesc: 'Stanze, monolocali e appartamenti a Varsavia',
    subSearchTitle: 'Cerca con filtri',
    subSearchDesc: 'Filtra per quartiere, budget e durata',
    subDistrictsTitle: 'Guida ai quartieri',
    subDistrictsDesc: 'Confronta campus e linee metro',
    subHowTitle: 'Come funziona ErasmusHousing',
    subHowDesc: 'Ricerca e prenotazione passo dopo passo',
    subHelpTitle: 'Centro assistenza',
    subHelpDesc: 'Supporto per studenti e proprietari',
    subFaqTitle: 'FAQ',
    subFaqDesc: 'Risposte su prezzi, depositi e prenotazioni',
    subAboutTitle: 'Chi siamo',
    subAboutDesc: 'La nostra missione a Varsavia',
    subContactTitle: 'Contatta il supporto',
    subContactDesc: 'Parla direttamente con il nostro team',

    heroBoardSub: 'Alloggi per studenti e community',
    heroTitlePrefix: 'Vivi il sogno',
    heroTitleHighlight: 'Erasmus',
    heroTitleSuffix: '.',
    heroSubheadline: 'Una grande avventura ti aspetta. Troviamo la tua casa.',
    heroRotate1: 'Soggiorni accessibili.',
    heroRotate2: 'Spazi accoglienti.',
    heroRotate3: 'Esperienze indimenticabili.',
    heroBeginning: "La tua stanza è l'inizio di tutto.",
    heroCommunityCta: 'Incontra la tua community Erasmus',
    heroBrowseWarsaw: 'Vedi tutte le stanze a Varsavia',
    fieldCity: 'Città',
    fieldDistrict: 'Quartiere',
    fieldAllDistricts: 'Tutti i quartieri',
    fieldMoveIn: 'Arrivo',
    fieldChooseMonth: 'Scegli mese',
    fieldStayLength: 'Durata',
    monthsUnit: 'mesi',
    ctaFindMyHome: 'Trova la mia casa',

    featuredTitlePrefix: 'Trova un posto da',
    featuredTitleAccent: 'chiamare casa',
    featuredSub: 'Alloggi studenteschi in evidenza',
    featuredBrowseAll: 'Vedi tutti gli alloggi',
    viewDetails: 'Vedi dettagli',
    sampleListingsNote:
      'Annunci dimostrativi per anteprima — gli annunci reali si collegano al database.',

    communityTitle: 'La tua community Erasmus',
    communityPrompt:
      'Cerchi un coinquilino? Scrivi qui per cercare casa insieme e conoscere altri studenti.',
    samplePostsBadge: 'Post dimostrativi (anteprima)',
    viewPost: 'Vedi post',
    createStudentPost: 'Crea un post',
    exploreCommunity: 'Esplora la community',
    connectWith: 'Contatta',
    publishPost: 'Pubblica',

    howTitlePrefix: 'Da «Dove vado?» a',
    howTitleAccent: '«Sono a casa!»',
    howSub: 'Il tuo viaggio ha un inizio. Rendiamolo speciale.',
    howStep1Code: '01 · ENTUSIASMO',
    howStep1Title: 'Una nuova città ti aspetta!',
    howStep1Body: 'Hai ricevuto la lettera di accettazione? È ora di trovare la tua casa.',
    howStep2Code: '02 · LA CASA',
    howStep2Title: 'Trova il tuo angolo.',
    howStep2Body: 'Scopri spazi accessibili adatti al tuo budget e ai tuoi piani di studio.',
    howStep3Code: '03 · I RICORDI',
    howStep3Title: 'Rendi tuo questo capitolo.',
    howStep3Body: 'Incontra nuove persone, esplora e goditi ogni momento all’estero.',
    howClosing: 'La tua avventura merita un inizio felice.',

    trustTitle: 'Il tuo viaggio Erasmus, supportato ad ogni passo.',
    trustStrikeOld: 'Incertezza e costi nascosti',
    trustStrikeNew: 'Ricerca semplice, trasparente e sicura.',
    trustSub: 'Ti aiutiamo a prendere decisioni informate con serenità.',
    trust1Title: 'Assistenza personale',
    trust1Body:
      'Supporto dal nostro team nella tua lingua disponibile preferita, dalla prima richiesta alla prenotazione.',
    trust2Title: 'Scelte più sicure',
    trust2Body:
      'Gli annunci verificati sono chiaramente segnalati con informazioni su casa e proprietario.',
    trust3Title: 'Prezzi trasparenti',
    trust3Body: 'Confronta affitti, depositi e spese extra prima di decidere.',
    trust4Title: '100% ricerca online',
    trust4Body: 'Esplora da ovunque e contatta i proprietari prima di partire.',
    trustBannerTitle: 'La tua fiducia conta',
    trustBannerBody:
      'Informazioni chiare. Costi trasparenti. Supporto quando ti serve.',

    shortcutFindHome: 'Trovami casa',
    shortcutFindHomeDesc:
      'Indica budget mensile ed email — il nostro team ti aiuta a trovare opzioni a Varsavia.',
    shortcutBudget: 'Budget mensile',
    shortcutEmail: 'La tua email',
    shortcutSend: 'Invia richiesta',
    shortcutSending: 'Invio…',
    shortcutCommunity: 'Incontra studenti Erasmus',
    shortcutCommunityShort: 'Community',

    footerDesc:
      'Piattaforma di alloggi e community per studenti internazionali a Varsavia e in Polonia.',
    footerColFind: 'Trova casa',
    footerColCommunity: 'Community',
    footerColLandlords: 'Proprietari',
    footerColHelp: 'Aiuto & Politiche',
    footerRights: 'Tutti i diritti riservati.',
    footerDisclaimer:
      'Piattaforma indipendente di alloggi studenteschi — non affiliata a Erasmus+ o ESN.',
  },

  pt: {
    brandSub: 'Varsóvia · Alojamento & Comunidade',
    navFindHome: 'Encontrar casa',
    navCommunity: 'Comunidade',
    navLandlords: 'Para senhorios',
    navHelp: 'Ajuda',
    navLogin: 'Entrar',
    navSignUp: 'Criar conta',
    navSignOut: 'Sair',
    navLanguage: 'Idioma',
    navCurrency: 'Moeda',
    subBrowseTitle: 'Explorar alojamentos',
    subBrowseDesc: 'Quartos, estúdios e apartamentos em Varsóvia',
    subSearchTitle: 'Pesquisar com filtros',
    subSearchDesc: 'Filtrar por bairro, orçamento e duração',
    subDistrictsTitle: 'Guia de bairros',
    subDistrictsDesc: 'Comparar universidades e linhas de metro',
    subHowTitle: 'Como funciona o ErasmusHousing',
    subHowDesc: 'Descoberta e reserva passo a passo',
    subHelpTitle: 'Centro de ajuda',
    subHelpDesc: 'Apoio para estudantes e senhorios',
    subFaqTitle: 'FAQ',
    subFaqDesc: 'Respostas sobre rendas, cauções e reservas',
    subAboutTitle: 'Sobre o ErasmusHousing',
    subAboutDesc: 'A nossa missão e equipa em Varsóvia',
    subContactTitle: 'Contactar suporte',
    subContactDesc: 'Fale diretamente com a nossa equipa',

    heroBoardSub: 'Alojamento estudantil e comunidade',
    heroTitlePrefix: 'Vive o sonho',
    heroTitleHighlight: 'Erasmus',
    heroTitleSuffix: '.',
    heroSubheadline: 'Grande aventura pela frente. Vamos encontrar a tua casa.',
    heroRotate1: 'Estadias acessíveis.',
    heroRotate2: 'Espaços acolhedores.',
    heroRotate3: 'Experiências inesquecíveis.',
    heroBeginning: 'O teu quarto é o começo de tudo.',
    heroCommunityCta: 'Conhece a tua comunidade Erasmus',
    heroBrowseWarsaw: 'Ver todos os quartos em Varsóvia',
    fieldCity: 'Cidade',
    fieldDistrict: 'Bairro',
    fieldAllDistricts: 'Todos os bairros',
    fieldMoveIn: 'Entrada',
    fieldChooseMonth: 'Escolher mês',
    fieldStayLength: 'Duração',
    monthsUnit: 'meses',
    ctaFindMyHome: 'Encontrar a minha casa',

    featuredTitlePrefix: 'Encontra um lugar para',
    featuredTitleAccent: 'chamar de casa',
    featuredSub: 'Alojamento estudantil em destaque',
    featuredBrowseAll: 'Ver todos os alojamentos',
    viewDetails: 'Ver detalhes',
    sampleListingsNote:
      'Anúncios de exemplo para pré-visualização — o inventário real liga-se à base de dados.',

    communityTitle: 'A tua comunidade Erasmus',
    communityPrompt:
      'À procura de colega de casa? Publica aqui e conhece outros estudantes antes de chegar.',
    samplePostsBadge: 'Publicações de exemplo',
    viewPost: 'Ver publicação',
    createStudentPost: 'Criar publicação',
    exploreCommunity: 'Explorar a comunidade',
    connectWith: 'Conectar com',
    publishPost: 'Publicar',

    howTitlePrefix: 'De «Para onde?» a',
    howTitleAccent: '«Estou em casa!»',
    howSub: 'A tua jornada tem um início. Vamos torná-lo inesquecível.',
    howStep1Code: '01 · ENTUSIASMO',
    howStep1Title: 'Uma nova cidade espera por ti!',
    howStep1Body: 'Recebeste a carta de aceitação? Está na hora de encontrar o teu lar.',
    howStep2Code: '02 · A CASA',
    howStep2Title: 'Encontra o teu cantinho.',
    howStep2Body: 'Descobre espaços acessíveis ajustados ao teu orçamento e plano de estudos.',
    howStep3Code: '03 · MEMÓRIAS',
    howStep3Title: 'Torna este capítulo teu.',
    howStep3Body: 'Conhece novas pessoas, explora e aproveita cada momento no estrangeiro.',
    howClosing: 'A tua aventura merece um começo feliz.',

    trustTitle: 'A tua jornada Erasmus, apoiada em cada passo.',
    trustStrikeOld: 'Incerteza e taxas escondidas',
    trustStrikeNew: 'Descoberta simples, transparente e segura.',
    trustSub: 'Estamos aqui para ajudar-te a decidir com confiança.',
    trust1Title: 'Assistência pessoal',
    trust1Body:
      'Apoio da nossa equipa no teu idioma disponível preferido, do primeiro contacto à reserva.',
    trust2Title: 'Escolhas mais seguras',
    trust2Body:
      'Anúncios verificados são claramente assinalados com informação sobre o imóvel e o anfitrião.',
    trust3Title: 'Preços transparentes',
    trust3Body: 'Compara rendas, cauções e despesas adicionais antes de decidir.',
    trust4Title: '100% descoberta online',
    trust4Body: 'Explora a partir de qualquer lugar e contacta antes de viajar.',
    trustBannerTitle: 'A tua confiança importa',
    trustBannerBody:
      'Informação clara. Custos transparentes. Apoio quando precisares.',

    shortcutFindHome: 'Encontra-me casa',
    shortcutFindHomeDesc:
      'Partilha o teu orçamento mensal e email — a nossa equipa ajuda a selecionar opções em Varsóvia.',
    shortcutBudget: 'Orçamento mensal',
    shortcutEmail: 'O teu email',
    shortcutSend: 'Enviar pedido',
    shortcutSending: 'A enviar…',
    shortcutCommunity: 'Conhece estudantes Erasmus',
    shortcutCommunityShort: 'Comunidade',

    footerDesc:
      'Plataforma de alojamento estudantil e comunidade para estudantes internacionais em Varsóvia e na Polónia.',
    footerColFind: 'Encontrar casa',
    footerColCommunity: 'Comunidade',
    footerColLandlords: 'Senhorios',
    footerColHelp: 'Ajuda e Políticas',
    footerRights: 'Todos os direitos reservados.',
    footerDisclaimer:
      'Plataforma independente de alojamento estudantil — sem afiliação oficial com Erasmus+ ou ESN.',
  },
};
