import { Lang, PageId, ProductCategory } from './types';

export const LANG_OPTIONS: { code: Lang; label: string; nativeName: string }[] = [
  { code: 'it', label: 'IT', nativeName: 'Italiano' },
  { code: 'de', label: 'DE', nativeName: 'Deutsch' },
  { code: 'fr', label: 'FR', nativeName: 'Français' },
  { code: 'en', label: 'EN', nativeName: 'English' },
];

export interface Dictionary {
  brand: string;
  nav: Record<PageId, string>;
  header: {
    cart: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stamp: string;
    stats: { label: string; value: string }[];
  };
  home: {
    featuredEyebrow: string;
    featuredTitle: string;
    featuredLink: string;
    craftEyebrow: string;
    craftTitle: string;
    craftLead: string;
    craftCta: string;
    craftPoints: { num: string; title: string; text: string }[];
    journalEyebrow: string;
    journalTitle: string;
    journalLink: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    resultsCount: (n: number) => string;
    emptyState: string;
    resetFilters: string;
    categories: Record<'tutti' | ProductCategory, string>;
    addToCart: string;
    viewDetails: string;
    giftEyebrow: string;
    giftTitle: string;
    giftBody: string;
    giftCta: string;
  };
  bottega: {
    eyebrow: string;
    title: string;
    intro: string;
    quote: string;
    quoteAuthor: string;
    processEyebrow: string;
    processTitle: string;
    steps: { num: string; title: string; subtitle: string; text: string }[];
    valleysEyebrow: string;
    valleysTitle: string;
    valleys: { name: string; altitude: string; harvest: string; note: string }[];
    voicesEyebrow: string;
    voicesTitle: string;
    testimonials: { quote: string; author: string; role: string; product: string }[];
  };
  journal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategories: string;
    categories: Record<'raccolta' | 'ricette' | 'legno', string>;
    readArticle: string;
    closeArticle: string;
    pairedProducts: string;
  };
  shipping: {
    eyebrow: string;
    title: string;
    subtitle: string;
    postTitle: string;
    postDesc: string;
    postRows: { label: string; value: string }[];
    payTitle: string;
    payDesc: string;
    payRows: { label: string; value: string }[];
    pickupEyebrow: string;
    pickupTitle: string;
    pickupAddress: string;
    pickupHours: string;
    pickupNote: string;
    faqEyebrow: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
    contactEyebrow: string;
    contactTitle: string;
    contactSubtitle: string;
    contactName: string;
    contactEmail: string;
    contactMessage: string;
    contactSubmit: string;
    contactSuccess: string;
  };
  modal: {
    close: string;
    origin: string;
    ingredients: string;
    weight: string;
    expiry: string;
    pairing: string;
    howToUseTitle: string;
    howToUseSteps: string[];
    addToCart: string;
  };
  cart: {
    title: string;
    close: string;
    empty: string;
    browseProducts: string;
    each: string;
    subtotal: string;
    shipping: string;
    shippingFree: string;
    total: string;
    proceedCheckout: string;
    shippingHeader: string;
    fullName: string;
    fullNamePlaceholder: string;
    address: string;
    addressPlaceholder: string;
    postalCode: string;
    city: string;
    paymentMethod: string;
    paymentOptions: { value: string; label: string }[];
    back: string;
    confirmOrder: string;
    orderSuccessTitle: string;
    orderSuccessBody: string;
    backToShop: string;
  };
  footer: {
    tagline: string;
    address: string;
    colNav: string;
    colShop: string;
    colInfo: string;
    rights: string;
    madeIn: string;
  };
}

export const TRANSLATIONS: Record<Lang, Dictionary> = {
  it: {
    brand: 'Bottega Ticinese',
    nav: {
      home: 'Home',
      catalogo: 'Catalogo',
      bottega: 'Bottega',
      giornale: 'Giornale',
      spedizioni: 'Spedizioni',
    },
    header: {
      cart: 'Carrello',
      languageLabel: 'Lingua',
      menuOpen: 'Apri menu',
      menuClose: 'Chiudi menu',
    },
    hero: {
      eyebrow: 'Laboratorio artigianale · Bellinzona',
      titlePart1: 'Raccogliamo, cuociamo, ',
      titleHighlight: 'invasiamo',
      titlePart2: ' in piccoli lotti.',
      subtitle:
        'Conserve tradizionali, salse di valle e oggetti in legno massello nati dall’incontro tra materie prime ticinesi e gesti antichi.',
      primaryCta: 'Esplora il catalogo',
      secondaryCta: 'Scopri il metodo',
      stamp: 'Fatto a mano in Ticino',
      stats: [
        { label: 'Lotti annuali', value: '9 collezioni' },
        { label: 'Spedizione A-Post', value: '2–3 giorni CH' },
        { label: 'Legno stagionato', value: '36 mesi' },
      ],
    },
    home: {
      featuredEyebrow: 'Selezione di stagione',
      featuredTitle: 'Dalla dispensa e dal banco da lavoro',
      featuredLink: 'Vedi tutti i 9 prodotti',
      craftEyebrow: 'Lotto 312 · Sopraceneri',
      craftTitle: 'Paioli di rame e nessun compromesso chimico',
      craftLead:
        'Lavoriamo al massimo 40 kg per cottura per preservare colore, struttura e profumi originali di ogni raccolto.',
      craftCta: 'Entra in bottega',
      craftPoints: [
        {
          num: '01',
          title: 'Raccolta selettiva',
          text: 'Solo frutti colti a mano sui pendii soleggiati tra Monte Carasso, Blenio e Mendrisiotto.',
        },
        {
          num: '02',
          title: 'Cottura lenta in rame',
          text: 'Evaporazione naturale senza pectine industriali, conservanti o coloranti aggiunti.',
        },
        {
          num: '03',
          title: 'Tracciabilità di lotto',
          text: 'Ogni vasetto riporta origine esatta, data di invasatura e numero progressivo.',
        },
      ],
      journalEyebrow: 'Appunti dalle valli',
      journalTitle: 'Dal giornale di bottega',
      journalLink: 'Leggi tutti gli articoli',
    },
    catalog: {
      eyebrow: 'Dispensa attuale',
      title: 'Tutti i vasetti e i manufatti',
      subtitle: 'Piccoli lotti stagionali disponibili in pronta consegna da Bellinzona.',
      searchPlaceholder: 'Cerca prodotto, ingrediente o valle...',
      sortLabel: 'Ordina',
      sortFeatured: 'In evidenza',
      sortPriceAsc: 'Prezzo crescente',
      sortPriceDesc: 'Prezzo decrescente',
      resultsCount: (n) => `${n} ${n === 1 ? 'prodotto' : 'prodotti'}`,
      emptyState: 'Nessun prodotto corrisponde alla ricerca selezionata.',
      resetFilters: 'Mostra tutto il catalogo',
      categories: {
        tutti: 'Tutti',
        salse: 'Salse',
        conserve: 'Conserve',
        oggetti: 'Oggetti',
        regali: 'Regali',
      },
      addToCart: 'Aggiungi',
      viewDetails: 'Scheda',
      giftEyebrow: 'Regali & Aziende',
      giftTitle: 'Cassette degustazione su misura',
      giftBody:
        'Componiamo cassette in cartone grezzo per regali privati o aziendali con biglietti scritti a mano e consegna in tutta la Svizzera.',
      giftCta: 'Aggiungi Set Valli Ticinesi',
    },
    bottega: {
      eyebrow: 'Chi siamo',
      title: 'La terra, il rame e il legno lavorati a mano',
      intro:
        'Dal 2019 lavoriamo in piccoli lotti nel nostro laboratorio di Via Cantonale 42 a Bellinzona. Collaboriamo con piccoli orticoltori e boscaioli del Cantone per trasformare raccolti stagionali e legnami locali in oggetti e sapori essenziali.',
      quote:
        '«Non cerchiamo la quantità. Ogni stagione porta frutti diversi e rispettiamo i tempi che la terra richiede.»',
      quoteAuthor: 'Davide & Elena, fondatori di Bottega Ticinese',
      processEyebrow: 'Metodo di lavoro',
      processTitle: 'Quattro passaggi dal pendio alla dispensa',
      steps: [
        {
          num: '01',
          title: 'Raccolta a mano',
          subtitle: 'Pendii del Sopraceneri e Mendrisiotto',
          text: 'Raccogliamo peperoncini, fichi e castagne al punto esatto di maturazione, in piccoli cesti areati.',
        },
        {
          num: '02',
          title: 'Cottura nel rame',
          subtitle: 'Lotti massimi da 40 kg',
          text: 'Cuociamo lentamente in paioli di rame stagnato senza addensanti, mantenendo intatti aromi e consistenza.',
        },
        {
          num: '03',
          title: 'Invasatura a caldo',
          subtitle: 'Zero conservanti chimici',
          text: 'Sterilizziamo i vasetti in vetro spesso e invasiamo subito a caldo per garantire lunga tenuta naturale.',
        },
        {
          num: '04',
          title: 'Numerazione di lotto',
          subtitle: 'Origine certificata',
          text: 'Ogni etichetta indica la valle di provenienza, l’anno di raccolto e il numero di vasetti prodotti.',
        },
      ],
      valleysEyebrow: 'Territorio',
      valleysTitle: 'Le valli dei nostri raccolti',
      valleys: [
        {
          name: 'Monte Carasso · Bellinzona',
          altitude: '320–550 m',
          harvest: 'Peperoncini rossi',
          note: 'Terrazzamenti a secco esposti a sud.',
        },
        {
          name: 'Mendrisiotto & Coldrerio',
          altitude: '290–420 m',
          harvest: 'Fichi neri & Olivo',
          note: 'Clima mite ideale per frutteti tardivi e olivi.',
        },
        {
          name: 'Valle di Blenio',
          altitude: '650–900 m',
          harvest: 'Castagne di selva',
          note: 'Selvicoltura tradizionale e castagneti secolari.',
        },
        {
          name: 'Vallemaggia & Verzasca',
          altitude: '480–850 m',
          harvest: 'Noce & Erbe alpine',
          note: 'Legname stagionato tre anni e orti di montagna.',
        },
      ],
      voicesEyebrow: 'Voci dal territorio',
      voicesTitle: 'Chi porta la bottega in tavola',
      testimonials: [
        {
          quote:
            'La salsa ai peperoncini di Monte Carasso ha il profumo autentico del nostro sud. La abbiniamo ai formaggi d’alpeggio ogni domenica.',
          author: 'Tiziano Bernasconi',
          role: 'Ristoratore · Lugano',
          product: 'Salsa ai Peperoncini di Bellinzona',
        },
        {
          quote:
            'Il tagliere in legno d’olivo arrivato da Coldrerio è un pezzo scultoreo. Dopo due anni d’uso quotidiano la venatura è ancora più calda.',
          author: 'Elena Martignoni',
          role: 'Architetta · Bellinzona',
          product: "Tagliere in Legno d'Olivo",
        },
        {
          quote:
            'La confettura di castagne sul pane di segale è una colazione che riconcilia con l’autunno. Imballaggio curato e consegna puntualissima.',
          author: 'Mattia Valli',
          role: 'Agronomo · Locarno',
          product: 'Confettura di Castagne delle Valli',
        },
      ],
    },
    journal: {
      eyebrow: 'Giornale di bottega',
      title: 'Raccolti, abbinamenti e note sul legno',
      subtitle: 'Storie dalle valli ticinesi, ricette essenziali e cura dei materiali.',
      allCategories: 'Tutti gli articoli',
      categories: {
        raccolta: 'Raccolta',
        ricette: 'Ricette & Abbinamenti',
        legno: 'Lavorazione Legno',
      },
      readArticle: 'Leggi articolo',
      closeArticle: 'Chiudi articolo',
      pairedProducts: 'Prodotti citati nell’articolo',
    },
    shipping: {
      eyebrow: 'Logistica, pagamenti & assistenza',
      title: 'Spedizioni in Svizzera & Domande Frequenti',
      subtitle: 'Consegne rapide con Posta Svizzera A-Post, pagamenti trasparenti IVA inclusa e ritiro gratuito a Bellinzona.',
      postTitle: 'Posta Svizzera A-Post',
      postDesc:
        'Imballiamo ogni vasetto con protezioni in cartone riciclato e spediamo ogni martedì e giovedì su tutto il territorio svizzero e nel Liechtenstein.',
      postRows: [
        { label: 'Tariffa standard A-Post (2–3 giorni)', value: 'CHF 7.00' },
        { label: 'Spedizione gratuita', value: 'Da CHF 80.00' },
        { label: 'Ritiro in bottega (Bellinzona)', value: 'Gratuito' },
      ],
      payTitle: 'Pagamenti sicuri & Fattura',
      payDesc: 'Tutti i prezzi esposti nel catalogo includono l’IVA svizzera di legge (CH-VAT Reg.).',
      payRows: [
        { label: 'TWINT & PostFinance', value: 'Istantaneo' },
        { label: 'Carte di credito (Visa / Mastercard)', value: 'Crittografato' },
        { label: 'Fattura QR-bill (30 giorni)', value: 'Clienti CH registrati' },
      ],
      pickupEyebrow: 'Ritiro diretto',
      pickupTitle: 'Passa in laboratorio a Bellinzona',
      pickupAddress: 'Via Cantonale 42, 6500 Bellinzona, Svizzera',
      pickupHours: 'Martedì – Venerdì: 09:30–12:30 / 14:00–18:00 · Sabato: 09:30–13:00',
      pickupNote: 'Seleziona il ritiro o scrivici prima di passare per trovare la cassetta già pronta.',
      faqEyebrow: 'Chiarimenti utili',
      faqTitle: 'Domande frequenti',
      faqs: [
        {
          q: 'Quali sono i tempi di spedizione in Svizzera?',
          a: 'Spediamo ogni martedì e giovedì tramite Posta Svizzera A-Post. I pacchi arrivano in 2–3 giorni lavorativi in tutta la Svizzera e nel Liechtenstein.',
        },
        {
          q: 'Come funzionano i regali aziendali e le cassette personalizzate?',
          a: 'Prepariamo cassette in cartone grezzo con prodotti a vostra scelta o con i set stagionali pronti, includendo biglietti scritti a mano con il vostro messaggio.',
        },
        {
          q: 'Come conservare salse e confetture dopo l’apertura?',
          a: 'Tutti i vasetti aperti vanno conservati in frigorifero tra 4°C e 6°C e consumati entro trenta giorni utilizzando sempre un cucchiaio pulito.',
        },
        {
          q: 'Come si pulisce il tagliere in legno d’olivo?',
          a: 'Lavare esclusivamente a mano con acqua tiepida e asciugare subito con un panno. Non inserire mai in lavastoviglie; nutrire due volte l’anno con poche gocce di olio di lino.',
        },
        {
          q: 'È possibile ritirare l’ordine di persona a Bellinzona?',
          a: 'Sì, il ritiro presso la nostra sede in Via Cantonale 42 è sempre gratuito. Avvisiamo via e-mail o SMS appena il pacco è pronto.',
        },
      ],
      contactEyebrow: 'Contatto diretto',
      contactTitle: 'Hai una richiesta speciale o un ordine aziendale?',
      contactSubtitle: 'Rispondiamo direttamente dal laboratorio entro un giorno lavorativo.',
      contactName: 'Nome e cognome',
      contactEmail: 'Indirizzo e-mail',
      contactMessage: 'Messaggio o prodotti richiesti',
      contactSubmit: 'Invia richiesta',
      contactSuccess: 'Richiesta ricevuta. Ti risponderemo al più presto da Bellinzona.',
    },
    modal: {
      close: 'Chiudi',
      origin: 'Origine',
      ingredients: 'Ingredienti e materiali',
      weight: 'Peso / Formato',
      expiry: 'Conservazione',
      pairing: 'Abbinamento consigliato',
      howToUseTitle: 'Consigli d’uso',
      howToUseSteps: [
        'Aprire o servire a temperatura ambiente per sprigionare tutti i profumi naturali.',
        'Abbinare secondo la scheda a formaggi stagionati, carni o pane rustico.',
        'Per i vasetti: conservare in frigorifero dopo l’apertura e consumare entro 30 giorni.',
      ],
      addToCart: 'Aggiungi al carrello',
    },
    cart: {
      title: 'Carrello della spesa',
      close: 'Chiudi',
      empty: 'Il carrello è attualmente vuoto.',
      browseProducts: 'Vai al catalogo',
      each: 'cad.',
      subtotal: 'Subtotale prodotti',
      shipping: 'Spedizione (A-Post Svizzera)',
      shippingFree: 'Gratuita (da CHF 80)',
      total: 'Totale (IVA incl.)',
      proceedCheckout: 'Procedi al checkout',
      shippingHeader: 'Indirizzo di spedizione Svizzera',
      fullName: 'Nome e cognome',
      fullNamePlaceholder: 'es. Tiziano Bernasconi',
      address: 'Via e numero civico',
      addressPlaceholder: 'es. Via San Gottardo 15',
      postalCode: 'CAP',
      city: 'Località',
      paymentMethod: 'Modalità di pagamento',
      paymentOptions: [
        { value: 'twint', label: 'TWINT (Istantaneo)' },
        { value: 'card', label: 'Carta di credito (Visa / Mastercard)' },
        { value: 'invoice', label: 'Fattura QR-bill (30 giorni)' },
      ],
      back: 'Indietro',
      confirmOrder: 'Conferma ordine',
      orderSuccessTitle: 'Ordine registrato',
      orderSuccessBody:
        'Grazie per aver scelto Bottega Ticinese. Prepareremo i vostri vasetti a Bellinzona per la spedizione A-Post.',
      backToShop: 'Torna alla bottega',
    },
    footer: {
      tagline: 'Laboratorio artigianale di salse, conserve e oggetti in legno massello delle valli ticinesi.',
      address: 'Via Cantonale 42, 6500 Bellinzona, Svizzera · Tel. +41 91 825 44 10',
      colNav: 'Pagine',
      colShop: 'Dispensa',
      colInfo: 'Informazioni',
      rights: '© 2026 Bottega Ticinese Sagl. Tutti i diritti riservati.',
      madeIn: 'Fatto a mano in Ticino',
    },
  },

  de: {
    brand: 'Bottega Ticinese',
    nav: {
      home: 'Start',
      catalogo: 'Katalog',
      bottega: 'Werkstatt',
      giornale: 'Journal',
      spedizioni: 'Versand',
    },
    header: {
      cart: 'Warenkorb',
      languageLabel: 'Sprache',
      menuOpen: 'Menü öffnen',
      menuClose: 'Menü schliessen',
    },
    hero: {
      eyebrow: 'Handwerksmanufaktur · Bellinzona',
      titlePart1: 'Wir ernten, kochen und ',
      titleHighlight: 'füllen ab',
      titlePart2: ' in kleinen Losen.',
      subtitle:
        'Traditionelle Konserven, Talsaucen und Massivholzobjekte aus der Verbindung von Tessiner Rohstoffen und alter Handwerkskunst.',
      primaryCta: 'Katalog entdecken',
      secondaryCta: 'Unsere Methode',
      stamp: 'Handgemacht im Tessin',
      stats: [
        { label: 'Aktuelle Kollektion', value: '9 Produkte' },
        { label: 'A-Post Versand', value: '2–3 Tage CH' },
        { label: 'Holzreifung', value: '36 Monate' },
      ],
    },
    home: {
      featuredEyebrow: 'Saisonale Auswahl',
      featuredTitle: 'Aus Vorratskammer und Holzwerkstatt',
      featuredLink: 'Alle 9 Produkte ansehen',
      craftEyebrow: 'Los 312 · Sopraceneri',
      craftTitle: 'Kupferkessel ohne chemische Abkürzungen',
      craftLead:
        'Wir kochen maximal 40 kg pro Gang, um Farbe, Textur und das natürliche Aroma jeder Ernte zu bewahren.',
      craftCta: 'Zur Werkstatt',
      craftPoints: [
        {
          num: '01',
          title: 'Handverlesene Ernte',
          text: 'Nur sonnengereifte Früchte von den Hängen zwischen Monte Carasso, Blenio und Mendrisiotto.',
        },
        {
          num: '02',
          title: 'Langsam im Kupferkessel',
          text: 'Natürliche Reduktion ganz ohne Industriepektin, Konservierungsstoffe oder Farbstoffe.',
        },
        {
          num: '03',
          title: 'Lückenlose Herkunft',
          text: 'Jedes Glas trägt das genaue Tal, das Erntejahr und eine fortlaufende Losnummer.',
        },
      ],
      journalEyebrow: 'Notizen aus den Tälern',
      journalTitle: 'Aus dem Werkstatt-Journal',
      journalLink: 'Alle Artikel lesen',
    },
    catalog: {
      eyebrow: 'Aktueller Vorrat',
      title: 'Alle Gläser und Holzobjekte',
      subtitle: 'Saisonale Kleinserien direkt ab unserem Labor in Bellinzona lieferbar.',
      searchPlaceholder: 'Produkt, Zutat oder Tal suchen...',
      sortLabel: 'Sortieren',
      sortFeatured: 'Empfohlen',
      sortPriceAsc: 'Preis aufsteigend',
      sortPriceDesc: 'Preis absteigend',
      resultsCount: (n) => `${n} ${n === 1 ? 'Produkt' : 'Produkte'}`,
      emptyState: 'Keine Produkte entsprechen Ihrer aktuellen Auswahl.',
      resetFilters: 'Alle Produkte anzeigen',
      categories: {
        tutti: 'Alle',
        salse: 'Saucen',
        conserve: 'Konserven',
        oggetti: 'Objekte',
        regali: 'Geschenke',
      },
      addToCart: 'Hinzufügen',
      viewDetails: 'Details',
      giftEyebrow: 'Privat- & Firmenkunden',
      giftTitle: 'Massgeschneiderte Geschenkboxen',
      giftBody:
        'Wir stellen Rohkarton-Geschenksets mit handgeschriebenen Grusskarten für besondere Anlässe und Firmenkunden zusammen.',
      giftCta: 'Geschenkset Tessiner Täler',
    },
    bottega: {
      eyebrow: 'Über uns',
      title: 'Erde, Kupfer und Holz von Hand geformt',
      intro:
        'Seit 2019 produzieren wir in unserer Manufaktur an der Via Cantonale 42 in Bellinzona in kleinen Serien. Gemeinsam mit lokalen Bauern und Förstern verwandeln wir saisonale Ernten und heimisches Holz in ehrliche Genussmittel.',
      quote:
        '«Wir suchen nicht die Masse. Jede Jahreszeit bringt andere Früchte, und wir respektieren den Rhythmus der Natur.»',
      quoteAuthor: 'Davide & Elena, Gründer von Bottega Ticinese',
      processEyebrow: 'Arbeitsweise',
      processTitle: 'Vier Schritte vom Hang ins Glas',
      steps: [
        {
          num: '01',
          title: 'Ernte von Hand',
          subtitle: 'Hänge des Sopraceneri & Mendrisiotto',
          text: 'Chilis, Feigen und Kastanien werden exakt bei voller Reife in belüfteten Körben geerntet.',
        },
        {
          num: '02',
          title: 'Kochen im Kupfer',
          subtitle: 'Maximal 40 kg pro Gang',
          text: 'Langsames Einkochen in verzinnten Kupferkesseln ohne künstliche Bindemittel.',
        },
        {
          num: '03',
          title: 'Heissabfüllung',
          subtitle: 'Ohne Konservierungsstoffe',
          text: 'Sterilisierte Starkwandgläser werden heiss abgefüllt für natürliche Haltbarkeit.',
        },
        {
          num: '04',
          title: 'Losnummerierung',
          subtitle: 'Geprüfte Herkunft',
          text: 'Jedes Etikett nennt das Herkunftstal, das Erntejahr und die genaue Stückzahl des Loses.',
        },
      ],
      valleysEyebrow: 'Herkunft',
      valleysTitle: 'Die Täler unserer Zutaten',
      valleys: [
        {
          name: 'Monte Carasso · Bellinzona',
          altitude: '320–550 m',
          harvest: 'Rote Chilischoten',
          note: 'Nach Süden ausgerichtete Trockenmauer-Terrassen.',
        },
        {
          name: 'Mendrisiotto & Coldrerio',
          altitude: '290–420 m',
          harvest: 'Schwarze Feigen & Olivenholz',
          note: 'Mildes Klima für Spätfeigen und alte Olivenhaine.',
        },
        {
          name: 'Bleniotal',
          altitude: '650–900 m',
          harvest: 'Waldkastanien',
          note: 'Traditionelle Kastanienselven im oberen Tessin.',
        },
        {
          name: 'Maggiatal & Verzasca',
          altitude: '480–850 m',
          harvest: 'Nussbaum & Alpenkräuter',
          note: 'Dreijährig luftgetrocknetes Holz und Berggärten.',
        },
      ],
      voicesEyebrow: 'Kundenstimmen',
      voicesTitle: 'Stimmen aus dem Tessin',
      testimonials: [
        {
          quote:
            'Die Chilisauce aus Monte Carasso trägt den echten Duft des Südens. Bei uns gehört sie jeden Sonntag zum Alpkäse.',
          author: 'Tiziano Bernasconi',
          role: 'Gastronom · Lugano',
          product: 'Bellinzona Chili-Sauce',
        },
        {
          quote:
            'Das Olivenholzbrett aus Coldrerio ist ein kleines Kunstwerk. Nach zwei Jahren täglicher Nutzung wirkt die Maserung noch wärmer.',
          author: 'Elena Martignoni',
          role: 'Architektin · Bellinzona',
          product: 'Schneidebrett aus Olivenholz',
        },
        {
          quote:
            'Die Kastanienkonfitüre auf geröstetem Roggenbrot ist der Inbegriff des Herbstes. Sorgfältig verpackt und blitzschnell geliefert.',
          author: 'Mattia Valli',
          role: 'Agronom · Locarno',
          product: 'Blenio Kastanienkonfitüre',
        },
      ],
    },
    journal: {
      eyebrow: 'Werkstatt-Journal',
      title: 'Ernteberichte, Küche & Holzpflege',
      subtitle: 'Geschichten aus den Tessiner Tälern, Genusstipps und Handwerkswissen.',
      allCategories: 'Alle Artikel',
      categories: {
        raccolta: 'Ernte',
        ricette: 'Rezepte & Käse',
        legno: 'Holzhandwerk',
      },
      readArticle: 'Artikel lesen',
      closeArticle: 'Artikel schliessen',
      pairedProducts: 'Passende Produkte aus dem Artikel',
    },
    shipping: {
      eyebrow: 'Logistik, Zahlung & Service',
      title: 'Versand in die Schweiz & Häufige Fragen',
      subtitle: 'Zuverlässiger A-Post-Versand, transparente Preise inkl. MwSt. und kostenlose Abholung in Bellinzona.',
      postTitle: 'Schweizerische Post A-Post',
      postDesc:
        'Wir verpacken jedes Glas bruchsicher in Recyclingkarton und versenden jeden Dienstag und Donnerstag schweizweit sowie nach Liechtenstein.',
      postRows: [
        { label: 'Standardtarif A-Post (2–3 Werktage)', value: 'CHF 7.00' },
        { label: 'Kostenloser Versand', value: 'Ab CHF 80.00' },
        { label: 'Abholung in Bellinzona', value: 'Kostenlos' },
      ],
      payTitle: 'Sichere Zahlung & Rechnung',
      payDesc: 'Alle angegebenen Preise verstehen sich inklusive gesetzlicher Schweizer Mehrwertsteuer (CH-VAT Reg.).',
      payRows: [
        { label: 'TWINT & PostFinance', value: 'Sofort' },
        { label: 'Kreditkarten (Visa / Mastercard)', value: 'Verschlüsselt' },
        { label: 'QR-Rechnung (30 Tage)', value: 'Für CH-Kunden' },
      ],
      pickupEyebrow: 'Direktabholung',
      pickupTitle: 'Besuchen Sie uns in Bellinzona',
      pickupAddress: 'Via Cantonale 42, 6500 Bellinzona, Schweiz',
      pickupHours: 'Dienstag – Freitag: 09:30–12:30 / 14:00–18:00 · Samstag: 09:30–13:00',
      pickupNote: 'Schreiben Sie uns kurz vor Ihrem Besuch, damit Ihre Bestellung abholbereit ist.',
      faqEyebrow: 'Hilfe & Hinweise',
      faqTitle: 'Häufig gestellte Fragen',
      faqs: [
        {
          q: 'Wie lange dauert der Versand innerhalb der Schweiz?',
          a: 'Wir versenden jeden Dienstag und Donnerstag per A-Post. Ihre Sendung trifft in 2–3 Werktagen in der gesamten Schweiz und in Liechtenstein ein.',
        },
        {
          q: 'Bieten Sie Firmengeschenke und individuelle Boxen an?',
          a: 'Ja, wir stellen individuelle Rohkarton-Sets mit Wunschprodukten und handgeschriebenen Karten für Teams, Kunden und Anlässe zusammen.',
        },
        {
          q: 'Wie lagere ich Saucen und Konfitüren nach dem Öffnen?',
          a: 'Geöffnete Gläser sollten bei 4°C bis 6°C im Kühlschrank gelagert und innerhalb von 30 Tagen mit einem sauberen Löffel verbraucht werden.',
        },
        {
          q: 'Wie pflege ich das Olivenholz-Schneidebrett?',
          a: 'Nur von Hand mit warmem Wasser abspülen und sofort abtrocknen. Niemals in die Spülmaschine geben und zweimal jährlich mit etwas Leinöl einreiben.',
        },
        {
          q: 'Kann ich meine Bestellung direkt in Bellinzona abholen?',
          a: 'Selbstverständlich. Die Abholung an der Via Cantonale 42 ist kostenlos; wir benachrichtigen Sie per E-Mail oder SMS, sobald alles bereitsteht.',
        },
      ],
      contactEyebrow: 'Direkter Kontakt',
      contactTitle: 'Haben Sie eine Sonderanfrage oder Firmenbestellung?',
      contactSubtitle: 'Wir antworten Ihnen innerhalb eines Werktags direkt aus unserer Manufaktur.',
      contactName: 'Vor- und Nachname',
      contactEmail: 'E-Mail-Adresse',
      contactMessage: 'Nachricht oder gewünschte Produkte',
      contactSubmit: 'Anfrage senden',
      contactSuccess: 'Anfrage erhalten. Wir melden uns in Kürze aus Bellinzona bei Ihnen.',
    },
    modal: {
      close: 'Schliessen',
      origin: 'Herkunft',
      ingredients: 'Zutaten & Material',
      weight: 'Gewicht / Inhalt',
      expiry: 'Haltbarkeit',
      pairing: 'Servierempfehlung',
      howToUseTitle: 'Anwendungshinweise',
      howToUseSteps: [
        'Bei Zimmertemperatur öffnen oder servieren, damit sich alle Aromen entfalten.',
        'Ideal zu gereiftem Alpkäse, geschmortem Fleisch oder Bauernbrot.',
        'Gläser nach dem Öffnen kühl lagern und innerhalb von 30 Tagen geniessen.',
      ],
      addToCart: 'In den Warenkorb',
    },
    cart: {
      title: 'Warenkorb',
      close: 'Schliessen',
      empty: 'Ihr Warenkorb ist derzeit leer.',
      browseProducts: 'Zum Katalog',
      each: 'Stk.',
      subtotal: 'Zwischensumme',
      shipping: 'Versand (A-Post Schweiz)',
      shippingFree: 'Kostenlos (ab CHF 80)',
      total: 'Gesamtbetrag (inkl. MwSt.)',
      proceedCheckout: 'Zur Kasse',
      shippingHeader: 'Lieferadresse Schweiz',
      fullName: 'Vor- und Nachname',
      fullNamePlaceholder: 'z.B. Tiziano Bernasconi',
      address: 'Strasse und Hausnummer',
      addressPlaceholder: 'z.B. Via San Gottardo 15',
      postalCode: 'PLZ',
      city: 'Ort',
      paymentMethod: 'Zahlungsart',
      paymentOptions: [
        { value: 'twint', label: 'TWINT (Sofort)' },
        { value: 'card', label: 'Kreditkarte (Visa / Mastercard)' },
        { value: 'invoice', label: 'QR-Rechnung (30 Tage)' },
      ],
      back: 'Zurück',
      confirmOrder: 'Bestellung abschliessen',
      orderSuccessTitle: 'Bestellung bestätigt',
      orderSuccessBody:
        'Vielen Dank für Ihre Bestellung bei Bottega Ticinese. Wir bereiten Ihr Paket in Bellinzona für den A-Post-Versand vor.',
      backToShop: 'Zurück zum Shop',
    },
    footer: {
      tagline: 'Handwerkliche Manufaktur für Saucen, Konserven und Massivholzobjekte aus den Tessiner Tälern.',
      address: 'Via Cantonale 42, 6500 Bellinzona, Schweiz · Tel. +41 91 825 44 10',
      colNav: 'Seiten',
      colShop: 'Sortiment',
      colInfo: 'Informationen',
      rights: '© 2026 Bottega Ticinese Sagl. Alle Rechte vorbehalten.',
      madeIn: 'Handgemacht im Tessin',
    },
  },

  fr: {
    brand: 'Bottega Ticinese',
    nav: {
      home: 'Accueil',
      catalogo: 'Catalogue',
      bottega: 'Atelier',
      giornale: 'Journal',
      spedizioni: 'Livraison',
    },
    header: {
      cart: 'Panier',
      languageLabel: 'Langue',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
    },
    hero: {
      eyebrow: 'Atelier artisanal · Bellinzone',
      titlePart1: 'Nous récoltons, cuisons et ',
      titleHighlight: 'mettons en bocal',
      titlePart2: ' en petits lots.',
      subtitle:
        'Conserves traditionnelles, sauces de vallée et objets en bois massif nés de la rencontre entre matières premières tessinoises et gestes anciens.',
      primaryCta: 'Explorer le catalogue',
      secondaryCta: 'Découvrir la méthode',
      stamp: 'Fait main au Tessin',
      stats: [
        { label: 'Collection actuelle', value: '9 créations' },
        { label: 'Poste A-Post', value: '2–3 jours CH' },
        { label: 'Séchage du bois', value: '36 mois' },
      ],
    },
    home: {
      featuredEyebrow: 'Sélection de saison',
      featuredTitle: 'Du garde-manger et de l’établi',
      featuredLink: 'Voir les 9 produits',
      craftEyebrow: 'Lot 312 · Sopraceneri',
      craftTitle: 'Chaudrons de cuivre sans raccourcis chimiques',
      craftLead:
        'Nous cuisinons au maximum 40 kg par fournée afin de préserver la couleur, la texture et les arômes originels de chaque récolte.',
      craftCta: 'Visiter l’atelier',
      craftPoints: [
        {
          num: '01',
          title: 'Cueillette sélective',
          text: 'Uniquement des fruits cueillis à la main entre Monte Carasso, Blenio et le Mendrisiotto.',
        },
        {
          num: '02',
          title: 'Cuisson lente au cuivre',
          text: 'Réduction naturelle sans pectine industrielle, conservateurs ni colorants ajoutés.',
        },
        {
          num: '03',
          title: 'Traçabilité par lot',
          text: 'Chaque bocal indique la vallée d’origine, l’année de récolte et son numéro exact.',
        },
      ],
      journalEyebrow: 'Carnets des vallées',
      journalTitle: 'Extrait du journal',
      journalLink: 'Lire tous les articles',
    },
    catalog: {
      eyebrow: 'Garde-manger actuel',
      title: 'Tous les bocaux et objets en bois',
      subtitle: 'Petits lots saisonniers prêts à être expédiés depuis Bellinzone.',
      searchPlaceholder: 'Rechercher un produit, ingrédient ou vallée...',
      sortLabel: 'Trier',
      sortFeatured: 'Sélection',
      sortPriceAsc: 'Prix croissant',
      sortPriceDesc: 'Prix décroissant',
      resultsCount: (n) => `${n} ${n === 1 ? 'produit' : 'produits'}`,
      emptyState: 'Aucun produit ne correspond à votre recherche.',
      resetFilters: 'Afficher tout le catalogue',
      categories: {
        tutti: 'Tous',
        salse: 'Sauces',
        conserve: 'Conserves',
        oggetti: 'Objets',
        regali: 'Coffrets',
      },
      addToCart: 'Ajouter',
      viewDetails: 'Détails',
      giftEyebrow: 'Cadeaux & Entreprises',
      giftTitle: 'Coffrets dégustation sur mesure',
      giftBody:
        'Nous composons des coffrets en carton brut pour particuliers ou entreprises avec cartes manuscrites et livraison dans toute la Suisse.',
      giftCta: 'Ajouter le Coffret Vallées',
    },
    bottega: {
      eyebrow: 'Notre histoire',
      title: 'La terre, le cuivre et le bois travaillés à la main',
      intro:
        'Depuis 2019, nous travaillons en petites séries dans notre atelier de la Via Cantonale 42 à Bellinzone. Nous collaborons avec de petits maraîchers et bûcherons du canton pour transformer récoltes saisonnières et bois locaux.',
      quote:
        '« Nous ne cherchons pas la quantité. Chaque saison apporte des fruits différents et nous respectons le temps que demande la terre. »',
      quoteAuthor: 'Davide & Elena, fondateurs de Bottega Ticinese',
      processEyebrow: 'Savoir-faire',
      processTitle: 'Quatre étapes du coteau au bocal',
      steps: [
        {
          num: '01',
          title: 'Récolte à la main',
          subtitle: 'Coteaux du Sopraceneri et Mendrisiotto',
          text: 'Piments, figues et châtaignes sont cueillis à pleine maturité dans de petits paniers aérés.',
        },
        {
          num: '02',
          title: 'Cuisson en chaudron',
          subtitle: 'Lots de 40 kg maximum',
          text: 'Cuisson douce en cuivre étamé sans épaississants pour garder intacte la richesse aromatique.',
        },
        {
          num: '03',
          title: 'Mise en bocal à chaud',
          subtitle: 'Zéro conservateur chimique',
          text: 'Bocaux en verre épais stérilisés et remplis à chaud pour une conservation naturelle durable.',
        },
        {
          num: '04',
          title: 'Numérotation du lot',
          subtitle: 'Origine certifiée',
          text: 'Chaque étiquette précise la vallée d’origine, la récolte et le nombre total de bocaux.',
        },
      ],
      valleysEyebrow: 'Territoire',
      valleysTitle: 'Les vallées de nos récoltes',
      valleys: [
        {
          name: 'Monte Carasso · Bellinzone',
          altitude: '320–550 m',
          harvest: 'Piments rouges',
          note: 'Terrasses en pierre sèche exposées au sud.',
        },
        {
          name: 'Mendrisiotto & Coldrerio',
          altitude: '290–420 m',
          harvest: 'Figues noires & Olivier',
          note: 'Climat doux propice aux vergers tardifs et oliviers.',
        },
        {
          name: 'Val di Blenio',
          altitude: '650–900 m',
          harvest: 'Châtaignes de forêt',
          note: 'Châtaigneraies centenaires de montagne.',
        },
        {
          name: 'Vallemaggia & Verzasca',
          altitude: '480–850 m',
          harvest: 'Noyer & Herbes alpines',
          note: 'Bois séché trois ans à l’air et jardins d’altitude.',
        },
      ],
      voicesEyebrow: 'Témoignages',
      voicesTitle: 'Parole à nos clients',
      testimonials: [
        {
          quote:
            'La sauce aux piments de Monte Carasso capture le parfum authentique du sud. Nous la servons chaque dimanche avec nos fromages d’alpage.',
          author: 'Tiziano Bernasconi',
          role: 'Restaurateur · Lugano',
          product: 'Sauce aux Piments de Bellinzone',
        },
        {
          quote:
            'La planche en bois d’olivier venue de Coldrerio est sculpturale. Après deux ans d’usage quotidien, ses veines sont encore plus belles.',
          author: 'Elena Martignoni',
          role: 'Architecte · Bellinzone',
          product: "Planche à Découper en Bois d'Olivier",
        },
        {
          quote:
            'La confiture de châtaignes sur du pain de seigle grillé est un petit-déjeuner d’automne parfait. Colis soigné et envoi rapide.',
          author: 'Mattia Valli',
          role: 'Agronome · Locarno',
          product: 'Confiture de Châtaignes des Vallées',
        },
      ],
    },
    journal: {
      eyebrow: 'Journal de l’atelier',
      title: 'Récoltes, accords et travail du bois',
      subtitle: 'Récits des vallées tessinoises, idées d’accords et entretien des matériaux.',
      allCategories: 'Tous les articles',
      categories: {
        raccolta: 'Récoltes',
        ricette: 'Recettes & Accords',
        legno: 'Travail du Bois',
      },
      readArticle: 'Lire l’article',
      closeArticle: 'Fermer l’article',
      pairedProducts: 'Produits associés à cet article',
    },
    shipping: {
      eyebrow: 'Logistique, paiements & aide',
      title: 'Livraison en Suisse & Foire aux questions',
      subtitle: 'Expédition rapide par Poste A-Post, prix TTC transparents et retrait gratuit à Bellinzone.',
      postTitle: 'Poste Suisse A-Post',
      postDesc:
        'Chaque bocal est protégé dans du carton recyclé et expédié les mardis et jeudis dans toute la Suisse et au Liechtenstein.',
      postRows: [
        { label: 'Tarif standard A-Post (2–3 jours ouvrés)', value: 'CHF 7.00' },
        { label: 'Livraison offerte', value: 'Dès CHF 80.00' },
        { label: 'Retrait à l’atelier (Bellinzone)', value: 'Gratuit' },
      ],
      payTitle: 'Paiements sécurisés & Facture',
      payDesc: 'Tous les prix affichés incluent la TVA suisse légale (CH-VAT Reg.).',
      payRows: [
        { label: 'TWINT & PostFinance', value: 'Instantané' },
        { label: 'Cartes bancaires (Visa / Mastercard)', value: 'Chiffré' },
        { label: 'Facture QR-bill (30 jours)', value: 'Clients CH enregistrés' },
      ],
      pickupEyebrow: 'Retrait sur place',
      pickupTitle: 'Passez à l’atelier de Bellinzone',
      pickupAddress: 'Via Cantonale 42, 6500 Bellinzone, Suisse',
      pickupHours: 'Mardi – Vendredi : 09:30–12:30 / 14:00–18:00 · Samedi : 09:30–13:00',
      pickupNote: 'Écrivez-nous avant de passer afin que votre coffret soit prêt à l’arrivée.',
      faqEyebrow: 'Questions fréquentes',
      faqTitle: 'Tout savoir avant de commander',
      faqs: [
        {
          q: 'Quels sont les délais de livraison en Suisse ?',
          a: 'Nous expédions chaque mardi et jeudi en Courrier A-Post. Les colis arrivent sous 2 à 3 jours ouvrables partout en Suisse et au Liechtenstein.',
        },
        {
          q: 'Proposez-vous des cadeaux d’entreprise et coffrets sur mesure ?',
          a: 'Oui, nous préparons des coffrets en carton brut avec les produits de votre choix et un mot manuscrit personnalisé pour vos équipes ou clients.',
        },
        {
          q: 'Comment conserver les sauces et confitures après ouverture ?',
          a: 'Après ouverture, conservez les bocaux au réfrigérateur entre 4°C et 6°C et consommez-les dans les 30 jours avec une cuillère propre.',
        },
        {
          q: 'Comment entretenir la planche en bois d’olivier ?',
          a: 'Lavez-la uniquement à la main à l’eau tiède et essuyez aussitôt. Évitez le lave-vaisselle et nourrissez-la deux fois par an à l’huile de lin.',
        },
        {
          q: 'Le retrait gratuit à Bellinzone est-il possible ?',
          a: 'Bien sûr. Le retrait au 42 Via Cantonale est gratuit ; nous vous prévenons par e-mail ou SMS dès que votre commande est prête.',
        },
      ],
      contactEyebrow: 'Contact direct',
      contactTitle: 'Une demande particulière ou commande d’entreprise ?',
      contactSubtitle: 'Nous vous répondons directement depuis l’atelier sous un jour ouvrable.',
      contactName: 'Nom et prénom',
      contactEmail: 'Adresse e-mail',
      contactMessage: 'Message ou produits souhaités',
      contactSubmit: 'Envoyer la demande',
      contactSuccess: 'Demande envoyée. Nous vous répondrons rapidement depuis Bellinzone.',
    },
    modal: {
      close: 'Fermer',
      origin: 'Origine',
      ingredients: 'Ingrédients & matériaux',
      weight: 'Poids / Format',
      expiry: 'Conservation',
      pairing: 'Accord conseillé',
      howToUseTitle: 'Conseils de dégustation',
      howToUseSteps: [
        'Ouvrir ou servir à température ambiante pour libérer tous les arômes naturels.',
        'Associer aux fromages d’alpage affinés, viandes ou pain rustique.',
        'Pour les bocaux : réfrigérer après ouverture et consommer sous 30 jours.',
      ],
      addToCart: 'Ajouter au panier',
    },
    cart: {
      title: 'Votre panier',
      close: 'Fermer',
      empty: 'Votre panier est actuellement vide.',
      browseProducts: 'Voir le catalogue',
      each: 'pce',
      subtotal: 'Sous-total',
      shipping: 'Livraison (A-Post Suisse)',
      shippingFree: 'Offerte (dès CHF 80)',
      total: 'Total (TVA incl.)',
      proceedCheckout: 'Passer la commande',
      shippingHeader: 'Adresse de livraison en Suisse',
      fullName: 'Nom et prénom',
      fullNamePlaceholder: 'ex. Tiziano Bernasconi',
      address: 'Rue et numéro',
      addressPlaceholder: 'ex. Via San Gottardo 15',
      postalCode: 'NPA',
      city: 'Localité',
      paymentMethod: 'Mode de paiement',
      paymentOptions: [
        { value: 'twint', label: 'TWINT (Instantané)' },
        { value: 'card', label: 'Carte bancaire (Visa / Mastercard)' },
        { value: 'invoice', label: 'Facture QR-bill (30 jours)' },
      ],
      back: 'Retour',
      confirmOrder: 'Confirmer la commande',
      orderSuccessTitle: 'Commande enregistrée',
      orderSuccessBody:
        'Merci pour votre confiance. Nous préparons vos bocaux à Bellinzone pour une expédition rapide en Courrier A-Post.',
      backToShop: 'Retour à la boutique',
    },
    footer: {
      tagline: 'Atelier artisanal de sauces, conserves et objets en bois massif des vallées tessinoises.',
      address: 'Via Cantonale 42, 6500 Bellinzone, Suisse · Tél. +41 91 825 44 10',
      colNav: 'Navigation',
      colShop: 'Garde-manger',
      colInfo: 'Informations',
      rights: '© 2026 Bottega Ticinese Sagl. Tous droits réservés.',
      madeIn: 'Fait main au Tessin',
    },
  },

  en: {
    brand: 'Bottega Ticinese',
    nav: {
      home: 'Home',
      catalogo: 'Catalog',
      bottega: 'Workshop',
      giornale: 'Journal',
      spedizioni: 'Shipping',
    },
    header: {
      cart: 'Cart',
      languageLabel: 'Language',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      eyebrow: 'Artisanal workshop · Bellinzona',
      titlePart1: 'Foraged, slow-cooked, and ',
      titleHighlight: 'jarred',
      titlePart2: ' in small batches.',
      subtitle:
        'Traditional valley sauces, fruit preserves, and solid hardwood utensils crafted from Ticino ingredients and time-honored methods.',
      primaryCta: 'Explore catalog',
      secondaryCta: 'Our method',
      stamp: 'Handmade in Ticino',
      stats: [
        { label: 'Seasonal range', value: '9 editions' },
        { label: 'Swiss A-Post', value: '2–3 days CH' },
        { label: 'Air-dried timber', value: '36 months' },
      ],
    },
    home: {
      featuredEyebrow: 'Seasonal selection',
      featuredTitle: 'From our pantry & carving bench',
      featuredLink: 'Browse all 9 products',
      craftEyebrow: 'Batch 312 · Sopraceneri',
      craftTitle: 'Copper kettles with zero chemical shortcuts',
      craftLead:
        'We cap every kitchen run at 40 kg to preserve the bright color, natural body, and aroma of each valley harvest.',
      craftCta: 'Visit the workshop',
      craftPoints: [
        {
          num: '01',
          title: 'Selective foraging',
          text: 'Hand-harvested produce from sun-warmed terraces across Monte Carasso, Blenio, and Mendrisiotto.',
        },
        {
          num: '02',
          title: 'Slow copper reduction',
          text: 'Natural evaporation without commercial pectin, synthetic thickeners, or artificial preservatives.',
        },
        {
          num: '03',
          title: 'Batch traceability',
          text: 'Every jar carries its valley of origin, harvest year, and numbered production batch.',
        },
      ],
      journalEyebrow: 'Notes from the valleys',
      journalTitle: 'From the workshop journal',
      journalLink: 'Read all stories',
    },
    catalog: {
      eyebrow: 'Current pantry',
      title: 'All jars & handcrafted woodwork',
      subtitle: 'Small seasonal batches ready to ship directly from Bellinzona.',
      searchPlaceholder: 'Search product, ingredient, or valley...',
      sortLabel: 'Sort',
      sortFeatured: 'Featured',
      sortPriceAsc: 'Price: low to high',
      sortPriceDesc: 'Price: high to low',
      resultsCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
      emptyState: 'No products match your current filter or search.',
      resetFilters: 'Reset filters',
      categories: {
        tutti: 'All',
        salse: 'Sauces',
        conserve: 'Preserves',
        oggetti: 'Woodwork',
        regali: 'Gifts',
      },
      addToCart: 'Add',
      viewDetails: 'Details',
      giftEyebrow: 'Private & Corporate',
      giftTitle: 'Custom tasting crates',
      giftBody:
        'We assemble raw craft gift boxes for personal occasions or corporate teams, complete with handwritten cards and Swiss delivery.',
      giftCta: 'Add Ticino Valleys Box',
    },
    bottega: {
      eyebrow: 'About us',
      title: 'Earth, copper, and solid timber shaped by hand',
      intro:
        'Since 2019 we have worked in small batches at our workshop on Via Cantonale 42 in Bellinzona. Partnering with valley growers and foresters, we turn seasonal harvests and local hardwood into honest pantry staples.',
      quote:
        '“We never chase volume. Each season brings different fruit, and we respect the pace the land asks for.”',
      quoteAuthor: 'Davide & Elena, founders of Bottega Ticinese',
      processEyebrow: 'Craft method',
      processTitle: 'Four steps from hillside to pantry',
      steps: [
        {
          num: '01',
          title: 'Hand harvesting',
          subtitle: 'Sopraceneri & Mendrisiotto slopes',
          text: 'Chilies, figs, and chestnuts are picked at peak ripeness in small ventilated crates.',
        },
        {
          num: '02',
          title: 'Copper kettle cooking',
          subtitle: 'Max 40 kg per batch',
          text: 'Gentle simmering in tin-lined copper vessels preserves natural body without synthetic thickeners.',
        },
        {
          num: '03',
          title: 'Hot-pack jarring',
          subtitle: 'Zero chemical preservatives',
          text: 'Thick glass jars are sterilized and sealed hot to lock in flavor naturally.',
        },
        {
          num: '04',
          title: 'Batch numbering',
          subtitle: 'Certified valley origin',
          text: 'Every label states the exact valley, harvest year, and jar count of the batch.',
        },
      ],
      valleysEyebrow: 'Territory',
      valleysTitle: 'The valleys behind our ingredients',
      valleys: [
        {
          name: 'Monte Carasso · Bellinzona',
          altitude: '320–550 m',
          harvest: 'Red chili peppers',
          note: 'South-facing dry-stone mountain terraces.',
        },
        {
          name: 'Mendrisiotto & Coldrerio',
          altitude: '290–420 m',
          harvest: 'Black figs & Olive wood',
          note: 'Mild southern microclimate for late figs and groves.',
        },
        {
          name: 'Blenio Valley',
          altitude: '650–900 m',
          harvest: 'Forest chestnuts',
          note: 'Centuries-old chestnut woodlands.',
        },
        {
          name: 'Vallemaggia & Verzasca',
          altitude: '480–850 m',
          harvest: 'Walnut & Alpine herbs',
          note: 'Three-year air-dried timber and mountain plots.',
        },
      ],
      voicesEyebrow: 'Customer voices',
      voicesTitle: 'From tables across Ticino',
      testimonials: [
        {
          quote:
            'The Monte Carasso chili sauce captures the true warmth of southern Ticino. We serve it with aged alpine cheese every Sunday.',
          author: 'Tiziano Bernasconi',
          role: 'Restaurateur · Lugano',
          product: 'Bellinzona Chili Pepper Sauce',
        },
        {
          quote:
            'The olive wood board from Coldrerio feels sculptural on the table. After two years of daily slicing, the grain looks even richer.',
          author: 'Elena Martignoni',
          role: 'Architect · Bellinzona',
          product: 'Solid Olive Wood Carving Board',
        },
        {
          quote:
            'Blenio chestnut jam on toasted rye bread makes autumn mornings complete. Careful packing and fast Swiss delivery.',
          author: 'Mattia Valli',
          role: 'Agronomist · Locarno',
          product: 'Blenio Valley Chestnut Jam',
        },
      ],
    },
    journal: {
      eyebrow: 'Workshop journal',
      title: 'Harvests, pairings & woodcraft notes',
      subtitle: 'Field notes from Ticino valleys, pairing guides, and material care.',
      allCategories: 'All stories',
      categories: {
        raccolta: 'Harvest',
        ricette: 'Recipes & Pairings',
        legno: 'Woodcraft',
      },
      readArticle: 'Read article',
      closeArticle: 'Close article',
      pairedProducts: 'Products featured in this story',
    },
    shipping: {
      eyebrow: 'Logistics, payments & support',
      title: 'Swiss Shipping & Frequently Asked Questions',
      subtitle: 'Fast Swiss Post A-Post delivery, transparent VAT-included pricing, and free Bellinzona pickup.',
      postTitle: 'Swiss Post A-Post',
      postDesc:
        'Every jar is cushioned in recycled board and dispatched every Tuesday and Thursday across Switzerland and Liechtenstein.',
      postRows: [
        { label: 'Standard A-Post rate (2–3 business days)', value: 'CHF 7.00' },
        { label: 'Free shipping', value: 'From CHF 80.00' },
        { label: 'Bellinzona workshop pickup', value: 'Free' },
      ],
      payTitle: 'Secure payments & QR-bill',
      payDesc: 'All listed prices include statutory Swiss VAT (CH-VAT Reg.).',
      payRows: [
        { label: 'TWINT & PostFinance', value: 'Instant' },
        { label: 'Credit cards (Visa / Mastercard)', value: 'Encrypted' },
        { label: 'QR-bill invoice (30 days)', value: 'Registered CH clients' },
      ],
      pickupEyebrow: 'Direct pickup',
      pickupTitle: 'Visit our Bellinzona workshop',
      pickupAddress: 'Via Cantonale 42, 6500 Bellinzona, Switzerland',
      pickupHours: 'Tuesday – Friday: 09:30–12:30 / 14:00–18:00 · Saturday: 09:30–13:00',
      pickupNote: 'Send us a quick note before stopping by so we can have your crate ready.',
      faqEyebrow: 'Helpful answers',
      faqTitle: 'Frequently asked questions',
      faqs: [
        {
          q: 'How long does shipping take within Switzerland?',
          a: 'We dispatch every Tuesday and Thursday via Swiss Post A-Post. Parcels arrive within 2–3 business days across Switzerland and Liechtenstein.',
        },
        {
          q: 'Do you offer corporate gifts and custom tasting crates?',
          a: 'Yes, we pack raw craft gift boxes with your chosen jars and utensils, including handwritten greeting cards for clients or teams.',
        },
        {
          q: 'How should I store sauces and jams after opening?',
          a: 'Refrigerate opened jars between 4°C and 6°C and enjoy within 30 days using a clean spoon each time.',
        },
        {
          q: 'How do I care for the olive wood carving board?',
          a: 'Hand-wash only with warm water and dry immediately with a towel. Never use a dishwasher; condition twice a year with food-safe flaxseed oil.',
        },
        {
          q: 'Can I pick up my order in person in Bellinzona?',
          a: 'Yes, workshop pickup at Via Cantonale 42 is always free. We notify you by email or SMS as soon as your crate is packed.',
        },
      ],
      contactEyebrow: 'Direct inquiry',
      contactTitle: 'Planning a custom order or corporate gift?',
      contactSubtitle: 'We reply directly from our Bellinzona workshop within one business day.',
      contactName: 'Full name',
      contactEmail: 'Email address',
      contactMessage: 'Message or requested items',
      contactSubmit: 'Send inquiry',
      contactSuccess: 'Inquiry received. We will reply shortly from Bellinzona.',
    },
    modal: {
      close: 'Close',
      origin: 'Origin',
      ingredients: 'Ingredients & materials',
      weight: 'Weight / Size',
      expiry: 'Shelf life',
      pairing: 'Recommended pairing',
      howToUseTitle: 'Serving & care notes',
      howToUseSteps: [
        'Open or serve at room temperature to release full natural aromatics.',
        'Pair with aged mountain cheeses, roasted meats, or crusty country bread.',
        'For pantry jars: refrigerate after opening and finish within 30 days.',
      ],
      addToCart: 'Add to cart',
    },
    cart: {
      title: 'Shopping cart',
      close: 'Close',
      empty: 'Your cart is currently empty.',
      browseProducts: 'Browse catalog',
      each: 'each',
      subtotal: 'Products subtotal',
      shipping: 'Shipping (Swiss A-Post)',
      shippingFree: 'Free (from CHF 80)',
      total: 'Total (VAT incl.)',
      proceedCheckout: 'Proceed to checkout',
      shippingHeader: 'Swiss delivery address',
      fullName: 'Full name',
      fullNamePlaceholder: 'e.g. Tiziano Bernasconi',
      address: 'Street address',
      addressPlaceholder: 'e.g. Via San Gottardo 15',
      postalCode: 'Postal code',
      city: 'City',
      paymentMethod: 'Payment method',
      paymentOptions: [
        { value: 'twint', label: 'TWINT (Instant)' },
        { value: 'card', label: 'Credit Card (Visa / Mastercard)' },
        { value: 'invoice', label: 'QR-bill Invoice (30 days)' },
      ],
      back: 'Back',
      confirmOrder: 'Place order',
      orderSuccessTitle: 'Order confirmed',
      orderSuccessBody:
        'Thank you for ordering from Bottega Ticinese. We are preparing your jars in Bellinzona for Swiss A-Post dispatch.',
      backToShop: 'Return to shop',
    },
    footer: {
      tagline: 'Artisanal workshop crafting small-batch sauces, preserves, and solid wood objects from Ticino valleys.',
      address: 'Via Cantonale 42, 6500 Bellinzona, Switzerland · Tel. +41 91 825 44 10',
      colNav: 'Pages',
      colShop: 'Pantry',
      colInfo: 'Information',
      rights: '© 2026 Bottega Ticinese Sagl. All rights reserved.',
      madeIn: 'Handmade in Ticino',
    },
  },
};
