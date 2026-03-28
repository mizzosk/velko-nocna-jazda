import { DayItinerary, WeatherYear } from './types';

export const TRIP_TITLE = 'Veľká Nočná Jazda';
export const TRIP_DATES = '3. – 6. apríla 2026';
export const TRIP_DESCRIPTION =
  '4-dňová cykloexpedícia Dunajom: Modra (SK) → Győr → Ostrihom → Budapešť a späť do Šenkvíc. Sesterská výprava po EuroVelo 6 – cez Szigetköz, barokové mestá a dunajský ohyb až do srdca Maďarska.';

export const TRIP_ITINERARY: DayItinerary[] = [
  {
    date: 'piatok, 3. apríla 2026',
    dayName: 'Piatok',
    dayIndex: 1,
    location: 'Modra → Győr',
    nightLoc: 'Győr',
    routeDescription: 'EuroVelo 6: Modra – Bratislava – Rajka – Győr',
    mapEmbedHtml: '<iframe style="border:none" src="https://mapy.com/s/becazujabo" width="700" height="466" frameborder="0"></iframe>',
    stats: { distanceKm: 110, durationH: 7 },
    sunrise: '06:22',
    sunset: '19:52',
    summary:
      'Ráno o 8:00 vyštartujeme z Modry. Trasa vedie cez Bratislavu, prechod cez Dunaj pri vodnom diele Čunovo a vstup do Maďarska cez park sôch v Rajke. Cez vnútrozemskú deltu Dunaja – Szigetköz – s rybími schodmi, obřími topoľmi a vyhliadkovými vežami pri mŕtvych ramenách. Cieľ dňa: barokový Győr.',
    dayTitle: 'Modra – Győr: Cez Szigetköz',
    intro:
      'Prvý deň je najdlhší – 110 km po prevažne rovinkách. Trasa kopíruje EuroVelo 6 a vedie priamo pozdĺž Dunaja väčšinou po spevnených cyklochodníkoch. Pitnú vodu možno doplniť priebežne v dedinách Szigetközu.',
    waypoints: [
      {
        name: 'Modra – štart',
        description: 'Odchod o 8:00. Rýchly výjazd smerom na Bratislavu po cyklotrase.',
      },
      {
        name: 'Bratislava – vodné dielo Čunovo',
        description: 'Prechod cez Dunaj na vodnom diele Čunovo a vstup na maďarský breh.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vodn%C3%A9+dielo+%C4%8Cunovo',
      },
      {
        name: 'Rajka – park sôch',
        description: 'Malebná dedinka s unikátnym parkom sôch pri vstupe do Maďarska. Prvá zastávka na kávu.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rajka+szoborp%C3%A1rk',
      },
      {
        name: 'Mosonmagyaróvár – hrad a termály',
        description: 'Historický hrad Óvári a slávne termálne kúpele – ideálna poludňajšia zastávka.',
        foodTip: 'Centrum mesta má niekoľko reštaurácií s tradičnou maďarskou kuchyňou.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mosonmagyar%C3%B3v%C3%A1r+v%C3%A1r',
      },
      {
        name: 'Halászi – sedliacke baroko',
        description: 'Obec preslávená architektúrou „sedliackeho baroka" a malebným nábrežím Dunaja.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hal%C3%A1szi',
      },
      {
        name: 'Ásványráró & Dunaszeg – srdce Szigetközu',
        description: 'Jazda cez vnútrozemskú deltu Dunaja. Rybie schody, obřie topoľe a vyhliadkové veže pri mŕtvych ramenách rieky.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%81sv%C3%A1nyr%C3%A1r%C3%B3',
      },
      {
        name: 'Győr – cieľ dňa',
        description: 'Príchod do barokového „mesta stretnutí". Večerná prehliadka historického centra, večera a odpočinok pred zajtrajšou etapou.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gy%C5%91r+belv%C3%A1ros',
      },
    ],
    placesVisited: [
      { name: 'Bratislava', imageUrls: ['https://upload.wikimedia.org/wikipedia/commons/4/4e/Slovakia_bratislava.jpg'] },
      { name: 'Dunaj – Szigetköz', imageUrls: ['https://upload.wikimedia.org/wikipedia/commons/5/51/Two_danubes_-_panoramio.jpg'] },
      { name: 'Győr', imageUrls: ['https://upload.wikimedia.org/wikipedia/commons/9/9c/Gy%C5%91r_belv%C3%A1rosa%2C_a_R%C3%A1ba_%C3%A9s_a_Duna_tal%C3%A1lkoz%C3%A1sa.jpg'] },
    ],
  },
  {
    date: 'sobota, 4. apríla 2026',
    dayName: 'Sobota',
    dayIndex: 2,
    location: 'Győr → Ostrihom',
    nightLoc: 'Ostrihom',
    routeDescription: 'EuroVelo 6: Győr – Komárno – Ostrihom (Cesta pevností)',
    mapEmbedHtml: '<iframe style="border:none" src="https://mapy.com/s/fotucuveha" width="700" height="466" frameborder="0"></iframe>',
    stats: { distanceKm: 100, durationH: 6.5 },
    sunrise: '06:20',
    sunset: '19:54',
    summary:
      'Odchod z Győru o 9:00. Trasa vedie po dunajskej hrádzi cez Gönyű, historické Komárno/Komárom a Lábatlan až k mohutnému Ostrihomskému kopcu. Príchod k najväčšiemu kostolu v Maďarsku – Ostrihomskej bazilike. Večer: brat odchádza domov vlakom, sestra nocuje v Ostrihome.',
    dayTitle: 'Győr – Ostrihom: Cesta pevností',
    intro:
      'Druhá etapa (100 km) je mierne kratšia a takmer celá rovinatá – rýchla jazda po dunajskej hrádzi. Vyvrcholenie dňa je dramatické: mohutná bazilika na kopci nad Dunajom viditeľná z diaľky niekoľkých kilometrov.',
    waypoints: [
      {
        name: 'Győr – štart',
        description: 'Odchod o 9:00 z centra mesta smerom na východ po brehu Dunaja.',
      },
      {
        name: 'Gönyű – dedina kapitánov',
        description: 'Malá riečna dedinka s bohatou plavebnou históriou a tradíciou dunajských kapitánov.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=G%C3%B6ny%C5%B1',
      },
      {
        name: 'Komárno / Komárom – pevnostný systém',
        description: 'Prehliadka unikátneho pevnostného systému – jeden z najväčších v strednej Európe. Nádvorie Európy s fasádami európskych štátov.',
        foodTip: 'Obedová zastávka v meste – množstvo reštaurácií na oboch brehoch Dunaja.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kom%C3%A1rno+pevnost',
      },
      {
        name: 'Dunajská hrádza – rýchly úsek',
        description: 'Dlhý rovinatý úsek priamo na hrádzi pozdĺž Dunaja. Ideálny na nabranie tempa.',
      },
      {
        name: 'Ostrihom (Esztergom) – bazilika',
        description: 'Monumentálny príchod k Ostrihomskej bazilike – najväčší kostol v Maďarsku tyčiaci sa na kopci priamo nad Dunajom. Pohľad z Víziváros na baziliku je nezabudnuteľný.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Esztergom+Basilica',
      },
    ],
    placesVisited: [
      { name: 'Gönyű', imageUrls: ['/1a.jpg'] },
      { name: 'Komárno', imageUrls: ['/1b.jpg', '/1c.jpg'] },
      { name: 'Dunajská hrádza' },
      { name: 'Ostrihom – bazilika' },
    ],
  },
  {
    date: 'nedeľa, 5. apríla 2026',
    dayName: 'Nedeľa',
    dayIndex: 3,
    location: 'Ostrihom → Budapešť',
    nightLoc: 'Budapešť',
    routeDescription: 'Ostrihom – Vác – Szentendre – Budapešť (riečna trasa)',
    mapEmbedHtml: '<iframe style="border:none" src="https://mapy.com/s/hodeguraka" width="700" height="466" frameborder="0"></iframe><iframe style="border:none" src="https://mapy.com/s/perakadene" width="700" height="466" frameborder="0"></iframe>',
    mapLabels: ['Alt. 1 – Riečna trasa (rovinatá)', 'Alt. 2 – Cez pohorie Pilis (kopcovitá)'],
    stats: { distanceKm: 80, durationH: 5.5 },
    sunrise: '06:17',
    sunset: '19:55',
    summary:
      'Tretí deň – sestra pokračuje samostatne. Dve alternatívy: riečna trasa s kompami cez Vác a Szentendre (rovinatá, scénická) alebo náročnejšia trasa cez pohorie Pilis s panorámami Dunajského ohybu. Obe trasy sa spájajú v Szentendre, odkiaľ vedie 20 km rovinatý cyklochodník priamo do centra Budapešti.',
    dayTitle: 'Ostrihom – Budapešť: Dunajský ohyb',
    intro:
      'Sestra pokračuje sama. Odporúčaná Alternatíva 1 (riečna trasa): Ostrihom → Chľaba → Vác → kompa Dunakeszi → ostrov Szentendre → kompa Szentendrei rév → Szentendre → Budapešť. Alternatíva 2: cez pohorie Pilis, stúpanie na Dobogókő a dlhý zjazd do Szentendre.',
    waypoints: [
      {
        name: 'Ostrihom – odchod',
        description: 'Štart o 9:00 smerom na juh pozdĺž Dunaja.',
      },
      {
        name: 'Chľaba (SK) – voliteľná odbočka',
        description: 'Krátky výlet na slovenský breh v Chľabe – symbolický „dotyk domova" pred maďarskou etapou.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ch%C4%BEaba',
      },
      {
        name: 'Vác – barokové námestie',
        description: 'Príjemné mesto s barokovou architektúrou a jediným víťazným oblúkom v Maďarsku. Výborná zastávka na obed.',
        foodTip: 'Hlavné námestie Március 15. tér – fontána, pešia zóna, kaviarne a reštaurácie.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=V%C3%A1c+M%C3%A1rcius+15.+t%C3%A9r',
      },
      {
        name: 'Kompy cez Dunaj na ostrov a do Szentendre',
        description: 'Dve kompy: Dunakeszi → Horány (Szentendriansky ostrov) a Szentendrei rév → Szentendre. Pokojná jazda cez ostrov s koňmi a ovcami.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Dunakeszi+Hor%C3%A1ny+komp',
      },
      {
        name: 'Szentendre – umelecké mestečko',
        description: 'Farebné ulice, baroková architektúra a bohatá srbská kultúrna dedičstvo. Ideálne miesto na zmrzlinu a kávu pred posledným úsekom.',
        foodTip: 'Múzeum marcipánu Szamos – miestna legenda, ktorú treba zažiť.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Szentendre+f%C5%91t%C3%A9r',
      },
      {
        name: 'Budapešť – cieľ výletu',
        description: '20 km rovinatý cyklochodník z Óbudy do centra Budapešti. Príchod na nábrežie Dunaja s výhľadom na Budínsky hrad.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Budapest+Margit+h%C3%ADd',
      },
    ],
    placesVisited: [
      { name: 'Vác', imageUrls: ['/2.jpg', '/2a.jpg'] },
      { name: 'Szentendriansky ostrov', imageUrls: ['/2b.jpg'] },
      { name: 'Szentendre', imageUrls: ['/2c.jpg', '/2d.jpg'] },
      { name: 'Budapešť' },
    ],
  },
  {
    date: 'pondelok, 6. apríla 2026',
    dayName: 'Pondelok',
    dayIndex: 4,
    location: 'Budapešť → Šenkvice',
    nightLoc: 'Domov',
    routeDescription: 'Prehliadka Budapešti + vlak domov',
    mapEmbedHtml: '',
    stats: { distanceKm: 10, durationH: 0.5 },
    sunrise: '06:15',
    sunset: '19:57',
    summary:
      'Posledný deň patrí Budapešti. Dopoludňajšia prehliadka: Budínsky hrad, Parlament, Rybárska bašta. Popoludní odchod vlakom z Budapešti (Nyugati alebo Keleti) do Bratislavy. Prestup na osobný vlak alebo REX smer Leopoldov/Žilina so zastávkou v Šenkviciach.',
    dayTitle: 'Budapešť: Záverečná prehliadka a návrat domov',
    intro:
      'Posledný deň je voľnejší – bicykel slúži len na pohyb po meste. Hlavné atrakcie sú v okruhu niekoľkých kilometrov. Odporúčaný skorší odchod popoludní, aby príchod do Šenkvíc bol v primeranom čase.',
    waypoints: [
      {
        name: 'Budínsky hrad',
        description: 'Ranná návšteva hradu s panoramatickým výhľadom na Pešť a Dunaj. Najlepší čas – ráno pred turistickými davmi.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Buda+Castle',
      },
      {
        name: 'Rybárska bašta',
        description: 'Ikonická neoromantická terasa s výhľadom na Parlament – povinná zastávka pre každého návštevníka Budapešti.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hal%C3%A1szb%C3%A1stya',
      },
      {
        name: 'Parlament Maďarska',
        description: 'Jazda pozdĺž nábrežia Dunaja k budove Parlamentu – jedna z najkrajších budov v Európe.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hungarian+Parliament+Building',
      },
      {
        name: 'Vlak domov – Nyugati alebo Keleti',
        description: 'Popoludňajší odchod vlakom EC do Bratislavy (hlavná stanica). Prestup na osobný vlak alebo REX smer Leopoldov/Žilina. Zastávka: Šenkvice.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Budapest+Nyugati+railway+station',
      },
    ],
    placesVisited: [
      { name: 'Parlament', imageUrls: ['https://upload.wikimedia.org/wikipedia/commons/7/79/Budapest_Orsz%C3%A1gh%C3%A1z_%2831355012995%29.jpg'] },
      { name: 'Budínsky hrad', imageUrls: ['https://upload.wikimedia.org/wikipedia/commons/5/5c/Budav%C3%A1ri_Palota%2C_ABCDEF_%C3%A9p%C3%BClet.jpg'] },
      { name: 'Rybárska bašta', imageUrls: ['https://upload.wikimedia.org/wikipedia/commons/6/6a/Hal%C3%A1szb%C3%A1stya_2017.jpg'] },
    ],
  },
];

export const WEATHER_HISTORY: WeatherYear[] = [
  {
    year: 2025,
    overallVibe: 'Teplé a premenlivé',
    typicalHighs: '15°C – 21°C',
    conditions:
      'Nadpriemerne teplý apríl s občasnými dažďovými preháňkami. Prvá polovica mesiaca suchá a slnečná, druhá premenlivejšia. Ideálne podmienky pre skorý cyklistický sezón.',
  },
  {
    year: 2024,
    overallVibe: 'Výnimočne teplé',
    typicalHighs: '20°C – 25°C',
    conditions:
      'Rekordne teplý apríl. Dunaj bol nižší ako zvyčajne. Cyklistika bola príjemná, ale horúco odpoludnia.',
  },
  {
    year: 2023,
    overallVibe: 'Nestabilné',
    typicalHighs: '14°C – 18°C',
    conditions:
      'Striedanie slnka a búrok. Jedna výrazná búrka v polovici mesiaca — majte pri sebe pláštěnky.',
  },
  {
    year: 2022,
    overallVibe: 'Teplé a suché',
    typicalHighs: '18°C – 22°C',
    conditions:
      'Predčasný nástup leta. Veľmi sucho a teplo — prvý letný pocit. Opaľovací krém povinný.',
  },
  {
    year: 2021,
    overallVibe: 'Veterné a jasné',
    typicalHighs: '13°C – 17°C',
    conditions:
      'Jasno, ale s chladným severným vetrom. Vrstvy oblečenia sú nutnosťou — ráno môže byť chladno.',
  },
];
