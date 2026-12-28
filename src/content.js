export const base = import.meta.env.BASE_URL;

export const company = {
  name: 'Robotic s.r.o.',
  tagline: 'Řešení na míru',
  ic: '28405471',
  phone: '+420 774 882 055',
  phoneHref: 'tel:+420774882055',
  email: 'vasplot@seznam.cz',
  emailHref: 'mailto:vasplot@seznam.cz',
  office: {
    label: 'Kancelář – naše montážní kancelář',
    address: 'Podbabská 867/10, Praha 6 – Bubeneč',
    mapUrl: 'https://maps.google.com/?q=Podbabsk%C3%A1+867/10,+Praha+6+-+Bubene%C4%8D',
  },
  workshop: {
    label: 'Dílna',
    address: 'Areál ZEZ, U Elektry 650/2, Praha 9',
    mapUrl: 'https://maps.google.com/?q=U+Elektry+650/2,+Praha+9',
  },
};

export const heroData = {
  eyebrow: 'Česká firma · Řešení na míru',
  title: 'Domy, které rostou s vámi.',
  subtitle:
    'Specializujeme se na návrh a výstavbu modulárních domů na klíč, zakázkovou výrobu ocelových konstrukcí, moderní fasádní obklady a komplexní technické realizace.',
  image: 'https://www.borabela.com/wp-content/uploads/2026/04/Strecha-scaled.jpg',
  imageAlt: 'Rodinný dům z ocelové konstrukce realizovaný na klíč',
  stats: [
    { value: '1–3 dny', label: 'Sestavení modulu na pozemku' },
    { value: '15+ let', label: 'Zkušeností ve stavebnictví a kovovýrobě' },
    { value: 'Na klíč', label: 'Od prvního návrhu po předání klíčů' },
  ],
};

export const homeOverview = {
  eyebrow: 'Obecné informace',
  title: 'Moderní modulární bydlení i zakázková výroba ocelových konstrukcí',
  lead: 'Robotic s.r.o. je česká společnost propojující rychlou a dostupnou modulární výstavbu s vlastním zázemím pro výrobu ocelových konstrukcí a kompletní technickou realizaci budov.',
  paragraphs: [
    'Pomáháme rodinám k vlastnímu bydlení, na které nemusí čekat roky. Naše modulární domy spojují moderní design, certifikované materiály, vysokou odolnost a energetickou úspornost — na pozemku jsou sestaveny během 1 až 3 dnů.',
    'Současně realizujeme zakázkovou výrobu ocelových konstrukcí pro průmyslové provozy (střechy, podstavce, konzole) i moderní interiéry domácností a firem (schodiště, designové konzole, bary a úložné stěny). Dále zajišťujeme fasádní obklady, hydroizolace, instalatérské práce, servis chladících systémů a správu nemovitostí.',
  ],
  steelHighlight: {
    badge: 'Vlastní dílna · Praha 9',
    title: 'Výroba ocelových konstrukcí na zakázku',
    text: 'Vyrábíme ocelové konstrukce přesně podle zadání zákazníka — od nosných prvků, střech a průmyslových podstavců až po designové interiérové schody, konzole a kovové prvky pro moderní prostory.',
    points: [
      'Průmyslové konstrukce: střechy, podstavce, konzole',
      'Interiéry na míru: schody, zaoblené bary, úložné stěny',
      'Návrh nejlepšího technického řešení na základě dlouholetých zkušeností',
    ],
    image: 'https://ocelis.cz/assets/images/frame-model.webp',
    imageAlt: 'Zakázková výroba ocelových konstrukcí – ocelový skelet domu',
  },
  areas: [
    {
      title: 'Modulární domy na klíč',
      text: 'Prefabrikované moduly, rychlá montáž během 1–3 dnů, certifikované materiály a pomoc se státními dotacemi.',
    },
    {
      title: 'Výroba ocelových konstrukcí',
      text: 'Zakázková ocelová výroba pro průmysl, stavby i moderní interiéry domácností a kanceláří.',
    },
    {
      title: 'Systémy obkladů fasád',
      text: 'Provětrávané ACP a kovové fasády pro estetiku, energetickou účinnost a zvukovou izolaci budov.',
    },
    {
      title: 'Hydroizolace',
      text: 'Více než 15 let zkušeností s izolacemi proti vzlínající i srážkové vlhkosti a střešními izolacemi.',
    },
    {
      title: 'Instalatérské práce & chlazení',
      text: 'Rozvody vody, odpadů, topení, zavlažování i servis velkokapacitních chladících systémů.',
    },
    {
      title: 'Správa a údržba nemovitostí',
      text: 'Opravy, přestavby a technická správa pro bytové domy, SVJ, firmy, družstva i jednotlivce.',
    },
  ],
};

export const modularHighlights = [
  {
    id: 'modular',
    number: '01',
    title: 'Modulární konstrukce',
    description: 'Prefabrikované moduly pro rychlou a přesnou výstavbu.',
  },
  {
    id: 'materials',
    number: '02',
    title: 'Kvalitní materiály',
    description: 'Používáme pouze ověřené a certifikované materiály.',
  },
  {
    id: 'speed',
    number: '03',
    title: 'Rychlá výstavba',
    description: 'Realizace od základů po předání v rekordním čase — na pozemku sestaveny během 1 až 3 dnů.',
  },
  {
    id: 'subsidies',
    number: '04',
    title: 'Státní dotace',
    description: 'Pomůžeme Vám získat dotace na výstavbu Vašeho domu.',
  },
];

export const facadeLayers = [
  'Nosná plocha (železobeton / ocel)',
  'Konzolová kotva (přídavek na úpravu)',
  'Svislé / sekundární nosné profily (hliník / pozink)',
  'Tepelná izolace (minerální vlna atd.)',
  'Větrná / vodní bariéra (membrána / WRB)',
  'Větrací mezera',
  'Obkladový panel (ACP / kov)',
];

export const galleryItems = [
  {
    title: 'Rodinný dům z ocelové konstrukce',
    category: 'Ocelové domy',
    image: 'https://www.borabela.com/wp-content/uploads/2026/04/Strecha-scaled.jpg',
  },
  {
    title: 'Montáž střešní ocelové konstrukce',
    category: 'Ocelové domy',
    image: 'https://www.borabela.com/wp-content/uploads/2026/04/522427ca-6869-4cef-9621-f5c1f8625a18.jpg',
  },
  {
    title: 'Ocelový skelet rodinného domu',
    category: 'Ocelové konstrukce',
    image: 'https://www.borabela.com/wp-content/uploads/2026/04/50d85567-e0d2-4b69-a161-51e1262a5714.jpg',
  },
  {
    title: 'Montáž ocelové konstrukce domu',
    category: 'Ocelové konstrukce',
    image: 'https://ocelis.cz/assets/images/frame-model.webp',
  },
  {
    title: 'Interiérová ocelová konstrukce stěn',
    category: 'Ocelové konstrukce',
    image: 'https://www.borabela.com/wp-content/uploads/2026/04/43adc6d8-8d71-44c8-891a-263acc84576a.jpg',
  },
  {
    title: 'Detail ukotvení ocelového rámu',
    category: 'Ocelové konstrukce',
    image: 'https://www.borabela.com/wp-content/uploads/2026/04/1.jpeg',
  },
];

export const aboutData = {
  eyebrow: 'NÁŠ PŘÍBĚH',
  title: 'DOMY, KTERÉ ROSTOU S VÁMI',
  heroImage: 'https://www.borabela.com/wp-content/uploads/2026/04/522427ca-6869-4cef-9621-f5c1f8625a18.jpg',
  storyImage: 'https://www.borabela.com/wp-content/uploads/2026/04/Strecha-scaled.jpg',
  facadeImage: 'https://www.borabela.com/wp-content/uploads/2026/04/50d85567-e0d2-4b69-a161-51e1262a5714.jpg',
  paragraphs: [
    'Robotic s.r.o. jsou českou firmou specializující se na návrh a výstavbu modulárních domů na klíč. Naše poslání je pomáhat rodinám k dostupnému bydlení, na které nemusí čekat roky. Plníme sny o vlastním bydlení, které spojuje moderní design, špičková a odolná technologie, funkčnost a udržitelnost.',
    'Naše domy jsou navrhovány tak, aby splňovaly nejvyšší standardy kvality a zároveň byly cenově dostupné. Využíváme moderní technologie a kvalitní materiály, díky čemuž dokážeme postavit dům v rekordním čase bez kompromisů na kvalitě.',
  ],
  assemblyNote: 'Na pozemku sestaveny během 1 až 3 dnů.',
  whyEyebrow: 'PROČ ROBOTIC S.R.O.',
  whyLead:
    'Nabízíme komplexní řešení bydlení od prvního návrhu až po předání klíčů. Naše domy kombinují moderní technologie s tradičními hodnotami.',
  whyCards: [
    {
      title: 'Modulární konstrukce',
      text: 'Naše domy jsou sestaveny z precizně vyrobených modulů, které zajišťují rychlou montáž a vysokou kvalitu zpracování každého detailu.',
    },
    {
      title: 'Kvalitní materiály',
      text: 'Používáme pouze certifikované a ověřené materiály od předních evropských výrobců, které zaručují dlouhou životnost a bezpečnost.',
    },
    {
      title: 'Výroba ocelových konstrukcí & vlastní dílna',
      text: 'Díky vlastní dílně v Praze 9 a více než 15 letům praxe v ocelových konstrukcích, hydroizolacích, fasádách i instalacích máme pod kontrolou každý krok realizace.',
    },
    {
      title: 'Transparentní realizace na klíč',
      text: 'Každý projekt začíná osobní prohlídkou, konzultací a jasnou cenovou nabídkou. Dodáváme na základě faktury s možností odpočtu DPH pro firmy.',
    },
  ],
};

export const steelBuildingsData = {
  eyebrow: 'Ocelové budovy',
  title: 'Ocelové domy a konstrukce na míru',
  heroImage: 'https://www.borabela.com/wp-content/uploads/2026/04/Strecha-scaled.jpg',
  lead: 'Navrhujeme a realizujeme moderní ocelové budovy, rodinné modulární domy na klíč i průmyslové ocelové konstrukce z certifikovaných materiálů.',
  paragraphs: [
    'Ocelová nosná konstrukce spojuje mimořádnou pevnost, přesnost výroby a rychlost montáže. Naše modulární a ocelové domy jsou na pozemku sestaveny během 1 až 3 dnů bez kompromisů na kvalitě či životnosti.',
    'Ve vlastní dílně v Praze 9 vyrábíme také zakázkové ocelové konstrukce pro průmyslové provozy (střechy, podstavce, konzole) i moderní interiéry domácností a firem.',
  ],
  highlights: [
    {
      title: 'Přesná prefabrikace',
      text: 'Tenkostěnné i těžké ocelové profily vyráběné s milimetrovou přesností pro rychlou montáž na stavbě.',
    },
    {
      title: 'Rychlá realizace 1–3 dny',
      text: 'Hrubá stavba a sestavení modulů na pozemku v rekordním čase bez zdlouhavých mokrých procesů.',
    },
    {
      title: 'Dlouhá životnost a odolnost',
      text: 'Pozinkovaná certifikovaná ocel od předních evropských výrobců zaručuje tvarovou stálost a bezpečnost.',
    },
  ],
};

export const insulationData = {
  eyebrow: 'Izolace & Hydroizolace',
  title: 'Hydroizolace a tepelná izolace staveb',
  heroImage: `${base}images/izolace-3.jpg`,
  mainText:
    'Izolace proti vzlínající nebo naopak srážkové vlhkosti je důležitým prvkem, který je nutný pro dlouhodobou životnost stavby nebo zařízení. Díky naší více než 15 leté zkušenosti můžeme zaručit, že v tomto případě vyhovíme nejnáročnějším požadavkům.',
  methods: [
    {
      title: 'Natírání gumoasfaltu',
      text: 'Pružná hydroizolační ochrana základů, soklů a konstrukcí proti vzlínající zemní vlhkosti.',
    },
    {
      title: 'Tepelná izolace fasád a stěn',
      text: 'Komplexní zateplovací systémy obvodového pláště pro maximální energetickou úsporu budovy.',
    },
    {
      title: 'Střešní a podkrovní izolace',
      text: 'Profesionální zateplení a hydroizolace střech včetně stříkané pěnové izolace bez tepelných mostů.',
    },
    {
      title: 'Nopové fólie a natavování pásů',
      text: 'Spolehlivá ochrana spodní stavby proti srážkové i tlakové vodě s garancí dlouhé životnosti.',
    },
  ],
  gallery: [
    {
      title: 'Natírání gumoasfaltu',
      category: 'Hydroizolace',
      image:
        'https://roboticsro.cz/wp-content/uploads/2023/05/975300ba6077e1db2d2968968c9dfccd_penetraci-nanasejte-valeckem-nebo-stetcem.jpg',
    },
    {
      title: 'Nopová folie',
      category: 'Hydroizolace',
      image: 'https://roboticsro.cz/wp-content/uploads/2023/05/144068448525.jpg',
    },
    {
      title: 'Zahřívání lepenky plamenem',
      category: 'Hydroizolace',
      image:
        'https://roboticsro.cz/wp-content/uploads/2023/05/b3b54e292ab52358be81586d9de5cff0_pokladka-hydroizolace-spociva-v-natavovani-pasu-na-penetrovany-podklad.jpg',
    },
    {
      title: 'Hotová hydroizolace',
      category: 'Hydroizolace',
      image: 'https://roboticsro.cz/wp-content/uploads/2023/05/featured_hydroceloploch-1084x653-1.jpg',
    },
    {
      title: 'Střešní izolace',
      category: 'Hydroizolace',
      image: 'https://roboticsro.cz/wp-content/uploads/2023/05/810-seda-1-1.jpg',
    },
    {
      title: 'Systém zateplení obvodového zdiva',
      category: 'Tepelná izolace',
      image: `${base}images/izolace-1.jpg`,
    },
    {
      title: 'Detail vícevrstvé izolace fasády a ostění',
      category: 'Fasádní izolace',
      image: `${base}images/izolace-2.jpg`,
    },
    {
      title: 'Stříkaná tepelná izolace střešní konstrukce',
      category: 'Střešní izolace',
      image: `${base}images/izolace-3.jpg`,
    },
  ],
};
