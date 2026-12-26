import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 26 december 2026.
 * Editorial research cutoff: 2026-12-26T13:59:26+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars
 * P0_SOURCE[primary]: https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026/
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-december.htm
 * P0_SOURCE[secondary]: https://www.reuters.com/world/china/us-stock-futures-edge-higher-us-china-trade-truce-lifts-sentiment-2026-12-24/
 */
export const USA_I_FOKUS_26_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-26-december-2026",
  slug: "usa-i-fokus-26-december-2026-sp500-halvledare-pce-fed",
  title: "Veckan som gått: S&P 500 steg – halvledarna föll",
  summary: "S&P 500 steg 1,78 procent under julveckan, medan Philadelphia Semiconductor Index föll 4,4 procent. Nästa räntehållpunkt är onsdagens Fed-protokoll.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-26T14:00:21+01:00",
  url: "/news/usa-i-fokus-26-december-2026-sp500-halvledare-pce-fed",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-26.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-26.png",
  imageAlt: "USA i fokus 2026-12-26 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA-börsen i veckan: S&P 500 upp, halvledare ned",
  seoDescription: "Julveckan gav uppgång för S&P 500 men nedgång för amerikanska halvledaraktier. Läs veckans börsutfall, PCE-siffror och tiden för Fed-protokollet.",
  seoKeywords: [
    "USA-börsen julveckan 2026",
    "S&P 500 veckoutfall",
    "Philadelphia Semiconductor Index",
    "PCE november 2026",
    "Fed protokoll 30 december"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "halvledare",
      "PCE-inflation",
      "Federal Reserve"
    ],
    companies: [
      "Nvidia",
      "Marvell Technology",
      "Meta Platforms",
      "Alphabet"
    ],
    tickers: [
      "NVDA",
      "MRVL",
      "META",
      "GOOGL"
    ],
    relatedNewsSlugs: [
      "usa-i-fokus-23-december-2026-pce-paychex-kb-home",
      "usa-i-fokus-22-december-2026-chipforslag-nvidia-paychex-kb-home"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Julveckan slutade på plus för de stora USA-indexen, men inte för halvledarsektorn. S&P 500 steg 1,78 procent och Philadelphia Semiconductor Index föll 4,4 procent, enligt Reuters. Skillnaden är mer talande än julaftonens uppgång i det breda indexet.",
    "Den amerikanska aktiemarknaden är stängd på lördagen. Den senaste ordinarie sessionen var den förkortade handeln på julafton; veckosiffrorna nedan är avslutade utfall, inte nya förmarknadsnoteringar."
  ],
  sections: [
    {
      heading: "Stora teknikbolag och chipaktier gick åt olika håll",
      paragraphs: [
        "Dow steg 1,95 procent under veckan och Nasdaq Composite 1,2 procent. Under själva julaftonssessionen steg S&P 500 med 0,71 procent. Reuters rapporterar att kommunikationstjänster ledde uppgången bland sektorerna i S&P 500 den dagen, med både Meta och Alphabet på plus.",
        "Även inom halvledare var handeln delad: Nvidia steg 0,7 procent på julafton, medan Marvell Technology föll 2,4 procent. En uppgång för Nvidia under den sista sessionen ändrar alltså inte veckobilden för halvledarindexet. Att det breda indexet och Nasdaq steg säger mindre om enskilda chiptillverkare än vad de siffrorna kan ge sken av."
      ]
    },
    {
      heading: "Månadsinflationen bromsade, men årstakten var högre",
      paragraphs: [
        "Onsdagens PCE-rapport gav ett svar på en av julveckans öppna frågor. PCE-priserna steg 0,1 procent från oktober, jämfört med en ökning på 0,3 procent månaden före. Kärnindex, som räknar bort livsmedel och energi, steg 0,2 procent från oktober. Samtidigt ökade den inflationsjusterade konsumtionen 0,3 procent under månaden.",
        "Jämfört med november i fjol var prisökningen 3,8 procent totalt och 3,4 procent för kärnindex. Det är därför viktigt att skilja på det lugnare månadsutfallet och hur mycket priserna fortfarande ligger över nivån för ett år sedan."
      ]
    },
    {
      heading: "Nästa ordinarie handel på måndag, Fed-protokoll på onsdag",
      paragraphs: [
        "Efter helgen återupptas den ordinarie aktiehandeln på måndag den 28 december. Onsdag den 30 december klockan 20.00 svensk tid publicerar Federal Reserve protokollet från räntekommitténs möte den 8–9 december.",
        "Protokollet är inget nytt räntebeslut. Det kan däremot visa vilka risker ledamöterna betonade när de diskuterade inflationen och ekonomin. Mötet ägde rum före den senaste PCE-publiceringen, så protokollet är inte Fed-ledamöternas svar på onsdagens inflationssiffror."
      ]
    }
  ],
  sources: [
    {
      text: "NYSE: helgkalender, julaftonens tidigare stängning och ordinarie handelstider",
      href: "https://www.nyse.com/trade/hours-calendars"
    },
    {
      text: "Bureau of Economic Analysis: novemberutfallet för PCE-priser och real konsumtion",
      href: "https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026/"
    },
    {
      text: "Federal Reserve: decemberkalender med publiceringstid för protokollet från mötet den 8–9 december",
      href: "https://www.federalreserve.gov/newsevents/2026-december.htm"
    },
    {
      text: "Reuters: veckoutfall för breda USA-index och halvledarindex samt utfallet vid julaftonens börsstängning",
      href: "https://www.reuters.com/world/china/us-stock-futures-edge-higher-us-china-trade-truce-lifts-sentiment-2026-12-24/"
    }
  ]
};
