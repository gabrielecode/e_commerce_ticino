import { JournalArticle } from '../types';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'monte-carasso-harvest',
    category: 'raccolta',
    location: 'Monte Carasso · Bellinzona',
    image: '/assets/aistudio/Product_render_of_sauce_jar_b2cf1746_d362fbfc.jpg',
    fallbackImage: '/src/assets/images/artisanal_tomato_sauce_1796129739927.jpg',
    relatedProductIds: ['1', '4'],
    date: {
      it: '14 Ottobre 2026',
      de: '14. Oktober 2026',
      fr: '14 Octobre 2026',
      en: '14 October 2026',
    },
    readTime: {
      it: '4 min di lettura',
      de: '4 Min. Lesezeit',
      fr: '4 min de lecture',
      en: '4 min read',
    },
    title: {
      it: 'La raccolta dei peperoncini sui pendii di Monte Carasso',
      de: 'Die Chiliernte an den Steilhängen von Monte Carasso',
      fr: 'La récolte des piments sur les coteaux de Monte Carasso',
      en: 'Harvesting red chilies on the terraced slopes of Monte Carasso',
    },
    excerpt: {
      it: 'Come il sole riflesso dai muri a secco concentra gli oli essenziali prima della macinatura a freddo.',
      de: 'Wie die Trockenmauern die Herbstwärme speichern und das Aroma vor der Kaltvermahlung verdichten.',
      fr: 'Comment la chaleur restituée par les murs en pierre sèche concentre les arômes avant le broyage à froid.',
      en: 'How dry-stone terrace walls hold autumn warmth to concentrate essential oils prior to cold milling.',
    },
    paragraphs: {
      it: [
        'Ogni autunno, quando la brezza scende dalla Valle Morobbia, i piccoli terrazzamenti esposti a sud sopra Monte Carasso trattengono ancora il calore del giorno tra i muri a secco.',
        'Raccogliamo i peperoncini esclusivamente a mano in tre passaggi settimanali, scegliendo solo i frutti che hanno raggiunto una buccia tesa e un rosso profondo.',
        'Entro sei ore dalla raccolta avviene la macinatura a freddo insieme ad aceto di mele non filtrato del Sopraceneri e sale marino grosso: nessuna pastorizzazione aggressiva, così il profumo vegetale resta intatto fino all’apertura del vasetto.',
      ],
      de: [
        'Jeden Herbst, wenn die kühle Brise aus dem Valle Morobbia weht, speichern die nach Süden ausgerichteten Terrassen über Monte Carasso die Tageswärme in ihren Trockenmauern.',
        'Wir ernten die Schoten ausschliesslich von Hand in drei wöchentlichen Durchgängen und wählen nur Früchte mit straffer Schale und tiefroter Färbung.',
        'Innerhalb von sechs Stunden nach der Ernte werden sie kalt mit naturtrübem Tessiner Apfelessig und grobem Meersalz vermahlen – ohne starkes Erhitzen, sodass das frische Aroma vollständig erhalten bleibt.',
      ],
      fr: [
        'Chaque automne, lorsque la brise descend du Val Morobbia, les petites terrasses exposées au sud au-dessus de Monte Carasso retiennent encore la chaleur du jour entre leurs murs en pierre sèche.',
        'Nous récoltons les piments exclusivement à la main en trois passages hebdomadaires, en ne sélectionnant que les fruits à peau tendue et rouge profond.',
        'Moins de six heures après la cueillette, ils sont broyés à froid avec du vinaigre de cidre non filtré et du gros sel marin : aucune cuisson agressive ne vient masquer leur parfum végétal.',
      ],
      en: [
        'Every autumn, as cool air drifts down from the Morobbia Valley, the south-facing dry-stone terraces above Monte Carasso hold onto the afternoon sun long after dusk.',
        'We pick our chilies strictly by hand across three weekly passes, selecting only firm, deep-crimson pods at peak ripeness.',
        'Within six hours of harvest, the peppers are cold-milled with unfiltered apple cider vinegar and coarse sea salt—preserving their bright, aromatic heat without heavy boiling.',
      ],
    },
  },
  {
    id: 'alpine-cheese-pairings',
    category: 'ricette',
    location: 'Mendrisiotto & Val di Blenio',
    image: '/assets/aistudio/Product_render_of_glass_jar_dce6c7c5_58b70041.jpg',
    fallbackImage: '/src/assets/images/artisanal_berry_jam_1796129739157.jpg',
    relatedProductIds: ['2', '3', '7'],
    date: {
      it: '02 Ottobre 2026',
      de: '2. Oktober 2026',
      fr: '2 Octobre 2026',
      en: '2 October 2026',
    },
    readTime: {
      it: '3 min di lettura',
      de: '3 Min. Lesezeit',
      fr: '3 min de lecture',
      en: '3 min read',
    },
    title: {
      it: "Abbinamenti d'alpeggio: mostarde, castagne e formaggi ticinesi",
      de: 'Alpkäse-Begleitung: Mostarda, Kastanien und Tessiner Käse',
      fr: "Accords d'alpage : moutardes, châtaignes et fromages tessinois",
      en: 'Alpine pairings: black fig mostarda, chestnuts, and aged cheeses',
    },
    excerpt: {
      it: 'Tre combinazioni semplici su tagliere di olivo per valorizzare formaggi di capra e vacca delle nostre valli.',
      de: 'Drei schlichte Kombinationen auf dem Olivenholzbrett für gereiften Ziegen- und Kuhmilchkäse.',
      fr: 'Trois accords simples sur planche d’olivier pour sublimer les fromages de chèvre et de vache de nos vallées.',
      en: 'Three straightforward pairings on solid olive wood to bring out the best in valley goat and cow cheeses.',
    },
    paragraphs: {
      it: [
        'Una conserva da tavola non deve mai coprire il formaggio: il suo compito è pulire il palato e amplificare le note erbacee del pascolo estivo.',
        'Per i formaggi d’alpeggio a pasta semidura stagionati 12 mesi consigliamo mezzo cucchiaino di Mostarda di Fichi Neri: i semi di senape gialla tagliano la parte grassa con una punta piccante pulita.',
        'Con i caprini freschi o la ricotta di malga, invece, la Confettura di Castagne cotta con vaniglia crea un contrasto caldo e rotondo, ideale a fine pasto.',
      ],
      de: [
        'Ein gutes Würzkompott darf den Käse niemals überdecken: Es soll den Gaumen klären und die Kräuternoten der Sommerweiden betonen.',
        'Zu 12 Monate gereiftem Alpkäse empfehlen wir einen halben Teelöffel schwarze Feigen-Mostarda: Die gelben Senfkörner setzen einen klaren, würzigen Kontrapunkt.',
        'Zu frischem Ziegenkäse oder Almricotta sorgt die mit Vanille gekochte Kastanienkonfitüre für eine warme, runde Balance zum Abschluss des Essens.',
      ],
      fr: [
        'Une conserve de table ne doit jamais masquer le fromage : son rôle est de rafraîchir le palais et de souligner les notes herbacées des pâturages.',
        'Pour les fromages d’alpage affinés douze mois, nous conseillons une demi-cuillère de Moutarde aux Figues Noires : la graine de moutarde jaune équilibre la richesse de la pâte.',
        'Avec les chèvres frais ou la ricotta de montagne, la Confiture de Châtaignes à la vanille offre un contraste rond et chaleureux en fin de repas.',
      ],
      en: [
        'A table preserve should never overpower a cheese—its job is to refresh the palate and lift the herbal notes of summer mountain pastures.',
        'For twelve-month aged alpine cheeses, serve half a spoonful of Black Fig Mostarda: the yellow mustard seeds cut cleanly through rich butterfat.',
        'With fresh goat cheese or whey ricotta, our vanilla-steeped Chestnut Jam brings warm depth that works just as well for breakfast as after dinner.',
      ],
    },
  },
  {
    id: 'coldrerio-olive-wood',
    category: 'legno',
    location: 'Coldrerio & Vallemaggia',
    image: '/src/assets/images/handmade_wooden_board_1796129739478.jpg',
    fallbackImage: '/src/assets/images/handmade_wooden_board_1796129739478.jpg',
    relatedProductIds: ['7', '8'],
    date: {
      it: '19 Settembre 2026',
      de: '19. September 2026',
      fr: '19 Septembre 2026',
      en: '19 September 2026',
    },
    readTime: {
      it: '5 min di lettura',
      de: '5 Min. Lesezeit',
      fr: '5 min de lecture',
      en: '5 min read',
    },
    title: {
      it: "Trentasei mesi all'aperto: la stagionatura del legno d'olivo e noce",
      de: 'Sechsunddreissig Monate im Freien: Reifung von Oliven- und Nussbaumholz',
      fr: "Trente-six mois à l'air libre : le séchage du bois d'olivier et de noyer",
      en: 'Thirty-six months outdoors: seasoning olive and walnut wood',
    },
    excerpt: {
      it: 'Perché non utilizziamo essiccatoi industriali e come proteggere un tagliere in massello per decenni.',
      de: 'Warum wir auf industrielle Trockenkammern verzichten und wie Sie Massivholz über Jahrzehnte pflegen.',
      fr: 'Pourquoi nous refusons les séchoirs industriels et comment entretenir une planche massive pendant des décennies.',
      en: 'Why we avoid kiln drying and how simple care keeps solid hardwood boards healthy for decades.',
    },
    paragraphs: {
      it: [
        'Il legno d’olivo del Mendrisiotto e il noce della Vallemaggia possiedono fibre dense e nervature tortuose che non tollerano la fretta. Se forzati in forno industriale, sviluppano tensioni interne e crepe profonde.',
        'Nel nostro cortile coperto di Coldrerio i ceppi riposano almeno tre anni all’aria aperta, esposti alle stagioni ma riparati dalla pioggia diretta, prima di incontrare pialla e sgubbia.',
        'Per la manutenzione quotidiana basta acqua tiepida e un panno asciutto, evitando sempre la lavastoviglie. Due volte l’anno una goccia di olio di lino nutre la fibra e ne rinnova il colore.',
      ],
      de: [
        'Olivenholz aus dem Mendrisiotto und Nussbaum aus dem Maggiatal haben dichte, lebendige Fasern, die keine Eile vertragen. Schnelles Kammertrocknen verursacht innere Spannungen und Risse.',
        'Unter unserem Vordach in Coldrerio ruhen die Stämme mindestens drei Jahre an der frischen Luft, bevor sie mit Hobel und Hohleisen bearbeitet werden.',
        'Für die tägliche Pflege genügen lauwarmes Wasser und ein trockenes Tuch – bitte niemals in die Spülmaschine geben. Zweimal jährlich ein Tropfen Leinöl nährt das Holz nachhaltig.',
      ],
      fr: [
        'Le bois d’olivier du Mendrisiotto et le noyer du Vallemaggia possèdent des fibres denses qui ne supportent pas la précipitation. Le séchage industriel crée des tensions internes et des fissures.',
        'Sous notre auvent de Coldrerio, les billes reposent au moins trois ans à l’air libre avant d’être façonnées au rabot et à la gouge.',
        'Pour l’entretien quotidien, de l’eau tiède et un chiffon sec suffisent, sans jamais passer au lave-vaisselle. Deux fois par an, une goutte d’huile de lin nourrit le bois.',
      ],
      en: [
        'Mendrisiotto olive wood and Vallemaggia walnut have dense, interlocking grain that resists rushing. Forced kiln drying traps stress inside the timber and leads to splitting.',
        'Under our open-air timber shed in Coldrerio, rough billets rest for at least three years across changing seasons before touching a plane or carving gouge.',
        'Daily care is simple: rinse with warm water, wipe dry immediately, and never use a dishwasher. Twice a year, a thin coat of food-safe flaxseed oil keeps the grain supple.',
      ],
    },
  },
  {
    id: 'copper-kettle-method',
    category: 'ricette',
    location: 'Bellinzona · Via Cantonale 42',
    image: '/assets/aistudio/Mushroom_cream_jar_product_render_6ee5b9ef_cc533c64.jpg',
    fallbackImage: '/src/assets/images/artisanal_tomato_sauce_1796129739927.jpg',
    relatedProductIds: ['5', '6', '9'],
    date: {
      it: '05 Settembre 2026',
      de: '5. September 2026',
      fr: '5 Septembre 2026',
      en: '5 September 2026',
    },
    readTime: {
      it: '4 min di lettura',
      de: '4 Min. Lesezeit',
      fr: '4 min de lecture',
      en: '4 min read',
    },
    title: {
      it: 'Paioli di rame e piccoli lotti: perché cuociamo 40 kg per volta',
      de: 'Kupferkessel & kleine Lose: Warum wir maximal 40 kg pro Gang kochen',
      fr: 'Chaudrons de cuivre et petits lots : pourquoi cuisiner 40 kg à la fois',
      en: 'Copper kettles & small batches: why we never exceed 40 kg per cook',
    },
    excerpt: {
      it: 'La conduzione termica del rame permette evaporazioni rapide senza caramellizzare gli zuccheri della frutta.',
      de: 'Die Wärmeleitfähigkeit von Kupfer ermöglicht schnelles Einkochen, ohne Fruchtzucker zu karamellisieren.',
      fr: 'La conductivité thermique du cuivre permet une évaporation rapide sans caraméliser les sucres des fruits.',
      en: 'Copper’s even thermal conductivity evaporates moisture quickly without scorching fruit sugars.',
    },
    paragraphs: {
      it: [
        'Nei paioli larghi in rame stagnato la superficie di evaporazione è ampia e il calore si distribuisce in modo uniforme lungo tutta la parete, eliminando punti di bruciatura.',
        'Questo ci permette di ridurre creme di funghi, passate e confetture in tempi brevi e a lotti da massimo 40 chili, senza pectine industriali o conservanti.',
        'Ogni lotto riceve un numero progressivo impresso a mano sul cartellino, così chi acquista sa esattamente da quale valle e da quale giornata di lavorazione proviene il vasetto.',
      ],
      de: [
        'In breiten, verzinnten Kupferkesseln ist die Verdunstungsfläche gross und die Hitze verteilt sich gleichmässig ohne Anbrennen.',
        'So können wir Pilzcremes, Passata und Konfitüren zügig in Chargen von höchstens 40 Kilogramm einkochen – ganz ohne Industriepektin oder Konservierungsstoffe.',
        'Jedes Glas erhält eine von Hand gestempelte Losnummer, damit jederzeit nachvollziehbar bleibt, aus welchem Tal und welchem Kochtag es stammt.',
      ],
      fr: [
        'Dans de larges chaudrons en cuivre étamé, la surface d’évaporation est généreuse et la chaleur se répartit uniformément sans point de brûlure.',
        'Cela nous permet de réduire crèmes de cèpes, coulis et confitures rapidement par lots de 40 kilos maximum, sans pectine industrielle ni conservateurs.',
        'Chaque bocal reçoit un numéro de lot apposé à la main afin d’indiquer exactement la vallée et le jour de préparation.',
      ],
      en: [
        'Wide tin-lined copper kettles provide generous evaporation surface and uniform heat distribution across the entire vessel, preventing hot spots.',
        'That lets us reduce mushroom creams, tomato sauces, and fruit preserves in batches capped at 40 kg—achieving natural thickness without commercial pectin or preservatives.',
        'Each batch receives a sequential number stamped on its label, tracing every jar back to its valley harvest and kitchen day.',
      ],
    },
  },
];
