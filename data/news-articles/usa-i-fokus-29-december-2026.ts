import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 29 december 2026.
 * Editorial research cutoff: 2026-12-29T13:56:49+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.census.gov/econ/indicators/current/index.html
 * P0_SOURCE[primary]: https://www.dallasfed.org/research/surveys/tmos/2026/2612
 * P0_SOURCE[primary]: https://www.fhfa.gov/document/d/hpi/fhfa-hpi-monthly-october-2026#page=11
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-december.htm
 * P0_SOURCE[secondary]: https://www.reuters.com/business/us-stock-futures-slip-ai-trade-cuba-jitters-persist-yields-jump-2026-12-29/
 * P0_SOURCE[secondary]: https://apnews.com/article/wall-street-stocks-dow-nasdaq-1ddfc7c05f6a6ae4723282764044f2be
 */
export const USA_I_FOKUS_29_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-29-december-2026",
  slug: "usa-i-fokus-29-december-2026-tioarsranta-varuunderskott",
  title: "USA:s tioårsränta över 5 procent – varuunderskottet växte",
  summary: "USA:s tioårsränta steg över 5 procent på tisdagen, medan tidiga aktieterminer pekade svagt ned. Måndagens statistik visar ett större varuunderskott och en splittrad industribild i Texas.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-29T13:57:13+01:00",
  url: "/news/usa-i-fokus-29-december-2026-tioarsranta-varuunderskott",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-29.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-29.png",
  imageAlt: "USA i fokus 2026-12-29 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA inför öppning 29 december: tioårsräntan och varuunderskottet",
  seoDescription: "USA:s tioårsränta steg över 5 procent och varuunderskottet växte i november. Läs om börsläget, Dallas Feds industriindikator och dagens bostadsprisbesked.",
  seoKeywords: [
    "USA-börsen 29 december 2026",
    "USA tioårsränta",
    "USA varuunderskott november 2026",
    "Dallas Fed industri december",
    "FHFA bostadspriser"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "amerikanska statsräntor",
      "varuhandel",
      "tillverkningsindustri",
      "bostadspriser",
      "Federal Reserve"
    ],
    companies: [],
    tickers: [],
    relatedNewsSlugs: [
      "usa-i-fokus-28-december-2026-nasdaq-chipforslag-varuhandel",
      "usa-i-fokus-27-december-2026-fedprotokoll-varuhandel-nyarsveckan"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA:s tioåriga statsobligationsränta steg över 5 procent inför tisdagens handel, enligt Reuters. De stora indexterminerna låg svagt på minus i en tidig mätning, efter att Wall Street stängt ned på måndagen.",
    "Två av gårdagens bevakningspunkter har fått svar. USA:s preliminära varuunderskott växte i november, och tillverkarna i Texas rapporterade starkare produktion i december trots en svagare bedömning av det allmänna affärsläget."
  ],
  sections: [
    {
      heading: "En försiktig terminsstart och ett högre ränteläge",
      paragraphs: [
        "Vid måndagens stängning hade S&P 500 backat 0,2 procent, Dow 0,1 procent och Nasdaq Composite 0,4 procent, enligt Associated Press.",
        "Vid Reuters tidiga avläsning klockan 11.45 svensk tid på tisdagen var terminerna för Dow, S&P 500 och Nasdaq 100 alla något lägre. Det är en tidig ögonblicksbild, inte en notering vid öppning. Samtidigt rapporterade Reuters att tioårsräntan passerat 5 procent för första gången sedan den 4 december. En högre långränta höjer avkastningen på statsobligationer och kan göra det svårare att motivera höga aktievärderingar, särskilt när vinsterna ligger långt fram i tiden."
      ]
    },
    {
      heading: "Mindre export och mer import ökade varuunderskottet",
      paragraphs: [
        "Census Bureau uppskattar det amerikanska varuunderskottet i november till 162,7 miljarder dollar, från 149,7 miljarder i oktober. Varuexporten minskade med 6,6 miljarder dollar till 210,9 miljarder, medan varuimporten ökade med 6,5 miljarder till 373,6 miljarder.",
        "Det är ett preliminärt utfall för varor, inte hela handelsbalansen inklusive tjänster. Både exporten och importen bidrog den här gången till att gapet vidgades."
      ]
    },
    {
      heading: "Texasindustrin ger två olika signaler",
      paragraphs: [
        "Dallas Feds produktionsindex steg till 20,2 i december från 4,4 i november. Samtidigt sjönk indexet för den allmänna affärsaktiviteten till minus 1,9. Företagens svar signalerar alltså bättre produktionsutveckling i deras egen verksamhet, men en svagare syn på det bredare affärsläget. Det är en regional enkät, inte ett mått på hela USA:s industriproduktion."
      ]
    },
    {
      heading: "Bostadspriser inför öppning – Fed-protokoll på onsdag",
      paragraphs: [
        "FHFA:s bostadsprisindex för oktober är planerat till klockan 15.00 svensk tid på tisdagen. På onsdag den 30 december klockan 20.00 svensk tid publicerar Federal Reserve protokollet från mötet den 8–9 december. Båda publiceringarna ligger efter artikelns informationsgräns."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Census Bureau: preliminärt novemberutfall för amerikansk varuhandel och lager, publicerat den 28 december",
      href: "https://www.census.gov/econ/indicators/current/index.html"
    },
    {
      text: "Dallas Fed: decemberutfallet för tillverkningsenkäten i Texas med produktionsindex och allmänt affärsläge",
      href: "https://www.dallasfed.org/research/surveys/tmos/2026/2612"
    },
    {
      text: "FHFA: publiceringskalender med datum och tid för det månatliga bostadsprisindexet för oktober",
      href: "https://www.fhfa.gov/document/d/hpi/fhfa-hpi-monthly-october-2026#page=11"
    },
    {
      text: "Federal Reserve: publiceringstid för protokollet från räntemötet den 8–9 december",
      href: "https://www.federalreserve.gov/newsevents/2026-december.htm"
    },
    {
      text: "Reuters: tidig terminsbild och utvecklingen för den amerikanska tioårsräntan den 29 december",
      href: "https://www.reuters.com/business/us-stock-futures-slip-ai-trade-cuba-jitters-persist-yields-jump-2026-12-29/"
    },
    {
      text: "Associated Press: stängningsutfall för S&P 500, Dow och Nasdaq Composite den 28 december",
      href: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-1ddfc7c05f6a6ae4723282764044f2be"
    }
  ]
};
