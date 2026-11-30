import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 30 november 2026.
 * Editorial research cutoff: 2026-11-30T14:03:06+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.opec.org/pr-detail/2063628-29-november-2026.html
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/2026/home.htm
 * P0_SOURCE[primary]: https://investor.marvell.com/
 * P0_SOURCE[primary]: https://investor.salesforce.com/news/news-details/2026/Salesforce-Announces-Date-of-Third-Quarter-Fiscal-2027-Earnings-Release-and-Webcast/default.aspx
 * P0_SOURCE[secondary]: https://www.investing.com/news/stock-market-news/wall-st-futures-rise-as-ai-trade-steadies-after-volatile-run-5055288
 * P0_SOURCE[secondary]: https://www.reuters.com/business/energy/oil-heads-first-monthly-loss-five-middle-east-exports-2026-11-30/
 */
export const USA_I_FOKUS_30_NOVEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-30-november-2026",
  slug: "usa-i-fokus-30-november-2026-terminer-ai-opec",
  title: "USA i fokus: AI-terminer stiger när OPEC+ lämnar oljeplanen öppen",
  summary:
    "USA-terminerna steg försiktigt inför måndagens öppning, med bredare stöd i AI-kedjan men fortsatt press på Nvidia. OPEC+ sköt samtidigt upp beslutet om kommande produktionsnivåer, medan jobbdata och teknikrapporter väntar senare i veckan.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-11-30T14:03:07+01:00",
  url: "/news/usa-i-fokus-30-november-2026-terminer-ai-opec",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-11-30.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-11-30.png",
  imageAlt: "USA i fokus 2026-11-30 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "Wall Street inför öppning: AI-terminer upp, OPEC+ avvaktar",
  seoDescription:
    "USA i fokus 30 november: Nasdaq 100-terminen steg 0,64 procent, AI-handeln var splittrad och OPEC+ sköt upp beslutet om produktionsnivåer.",
  seoKeywords: [
    "Wall Street terminer",
    "Nasdaq 100 termin",
    "AI aktier USA",
    "Nvidia premarket",
    "OPEC plus november 2026",
    "oljepris WTI",
    "USA jobbrapport december 2026"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "Nasdaq",
      "AI-aktier",
      "olja",
      "OPEC+",
      "arbetsmarknad",
      "företagsrapporter"
    ],
    companies: ["Nvidia", "Anthropic", "Marvell Technology", "Salesforce"],
    tickers: ["NVDA", "ANT", "MRVL", "CRM"],
    relatedNewsSlugs: [
      "usa-i-fokus-29-november-2026-jobbdata-salesforce-marvell",
      "usa-i-fokus-28-november-2026-veckan-nasdaq-ai-handelsunderskott",
      "usa-i-fokus-27-november-2026-nasdaq-olja-black-friday"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Wall Street går mot den första fulla handelsdagen efter Thanksgiving med försiktigt positiva terminer. Klockan 07.05 amerikansk östkusttid var Dow-terminen upp 0,06 procent, S&P 500-terminen 0,25 procent och Nasdaq 100-terminen 0,64 procent enligt Reuters.",
    "AI-handeln var samtidigt splittrad. Anthropic steg 3,9 procent i förhandeln och flera chip- och infrastrukturbolag handlades högre, medan Nvidia föll 2,2 procent.",
    "Gårdagens viktigaste öppna fråga har nu fått ett verifierat svar: OPEC+ fattade inget slutligt beslut om kommande produktionsnivåer. Det lämnar oljeutbudet öppet samtidigt som Brent och WTI steg inför USA-öppningen."
  ],
  sections: [
    {
      heading: "Teknikterminerna leder – men Nvidia går mot strömmen",
      paragraphs: [
        "Nasdaq 100-terminens uppgång på 0,64 procent var tydligt större än rörelsen i Dow- och S&P 500-terminerna. Det pekade på ett tekniklett men inte brett riskpåslag före öppning.",
        "Micron steg 3,8 procent i förhandeln, medan AMD och Broadcom ökade mer än 2 procent vardera. Alphabet, Meta, Amazon och Oracle handlades mellan 0,4 och 1,3 procent högre.",
        "Nvidia föll samtidigt 2,2 procent. Det betyder att fredagens AI-rekyl fortsatte i delar av kedjan, men utan ett enhetligt besked från sektorns största bolag."
      ]
    },
    {
      heading: "OPEC+ skjuter produktionsbeslutet framför sig",
      paragraphs: [
        "OPEC+ godkände kapacitetsbedömningen som referens för framtida produktionsbaslinjer, men noterade att vissa medlemsländer begärt fortsatta diskussioner med de oberoende konsulterna till slutet av mars 2027.",
        "Gruppen beslutade att fortsätta samråden och skjuta beslutet om nödvändiga produktionsnivåer till ministermötet den 6 juni 2027, eller tidigare om marknadsläget kräver det.",
        "Det är ett tydligt utfall jämfört med söndagens artikel, då mötet ännu inte var avslutat: någon fast produktionsplan för den efterföljande perioden kom inte."
      ]
    },
    {
      heading: "Oljepriset stiger trots oklart utbud",
      paragraphs: [
        "Brent för leverans i januari steg 0,74 procent till 96,15 dollar per fat klockan 10.46 GMT. Det mer handlade februarikontraktet låg på 91,33 dollar, upp 49 cent.",
        "Amerikansk WTI steg 0,78 procent till 83,73 dollar per fat. Samtidigt var Brent på väg mot en månadsnedgång på 18 procent och WTI omkring 19 procent.",
        "OPEC+-utfallet ger därför inte en enkel riktning: dagens priser stiger, men november som helhet präglas av en kraftig nedgång och fortsatt osäkerhet om framtida produktion."
      ]
    },
    {
      heading: "Arbetsmarknaden tar över makroagendan",
      paragraphs: [
        "BLS publicerar JOLTS för oktober tisdagen den 1 december klockan 10.00 ET. Fredagen den 4 december klockan 08.30 ET kommer Employment Situation för november.",
        "Reuters marknadskonsensus pekar mot 90 000 nya jobb utanför jordbruket och en arbetslöshet på 4,1 procent. Det är prognoser och ska inte beskrivas som utfall.",
        "Dagens amerikanska öppning sker alltså före veckans viktigaste officiella arbetsmarknadsdata. Marknadsreaktionen på JOLTS och fredagens jobbrapport kan först beskrivas efter publicering och färsk verifiering."
      ]
    },
    {
      heading: "Marvell och Salesforce blir nästa AI-kontroller",
      paragraphs: [
        "Marvell håller sin rapportgenomgång för tredje kvartalet i räkenskapsåret 2027 tisdagen den 1 december klockan 13.30 Stillahavstid, efter Wall Streets stängning.",
        "Salesforce publicerar sitt tredje kvartal i räkenskapsåret 2027 efter stängning onsdagen den 2 december. Genomgången börjar klockan 17.00 ET.",
        "Därmed får investerare två verifierade kontrollpunkter för efterfrågan på AI-infrastruktur och företagsmjukvara. Omsättning, marginaler, kassaflöde och guidning redovisas först när bolagen har publicerat sina rapporter."
      ]
    }
  ],
  sources: [
    {
      text: "OPEC: officiellt uttalande från ministermötet den 29 november om kapacitetsbedömningen, fortsatta konsultationer och nästa beslutspunkt",
      href: "https://www.opec.org/pr-detail/2063628-29-november-2026.html"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell kalender med JOLTS den 1 december och Employment Situation den 4 december 2026",
      href: "https://www.bls.gov/schedule/2026/home.htm"
    },
    {
      text: "Marvell Investor Relations: officiell kalender för Q3 FY2027-genomgång den 1 december klockan 13.30 PT",
      href: "https://investor.marvell.com/"
    },
    {
      text: "Salesforce Investor Relations: officiellt besked om Q3 FY2027 efter stängning den 2 december och genomgång klockan 17.00 ET",
      href: "https://investor.salesforce.com/news/news-details/2026/Salesforce-Announces-Date-of-Third-Quarter-Fiscal-2027-Earnings-Release-and-Webcast/default.aspx"
    },
    {
      text: "Reuters via Investing.com: färska USA-terminer och verifierade förhandelsrörelser i AI- och teknikaktier den 30 november 2026",
      href: "https://www.investing.com/news/stock-market-news/wall-st-futures-rise-as-ai-trade-steadies-after-volatile-run-5055288"
    },
    {
      text: "Reuters: färska Brent- och WTI-priser samt marknadskontext efter OPEC+-mötet den 30 november 2026",
      href: "https://www.reuters.com/business/energy/oil-heads-first-monthly-loss-five-middle-east-exports-2026-11-30/"
    }
  ]
};
