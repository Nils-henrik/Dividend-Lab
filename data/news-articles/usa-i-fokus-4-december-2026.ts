import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 4 december 2026.
 * Editorial research cutoff: 2026-12-04T13:58:17+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://investor.salesforce.com/news/news-details/2026/Salesforce-Delivers-Record-Third-Quarter-Fiscal-2027-Results/
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/2026/
 * P0_SOURCE[secondary]: https://www.investing.com/news/economy-news/wall-st-futures-retreat-as-openai-report-rekindles-ai-concerns-5066825
 */
export const USA_I_FOKUS_4_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-4-december-2026",
  slug: "usa-i-fokus-4-december-2026-nasdaq-salesforce-jobbrapport",
  title: "USA i fokus: Nasdaq-terminen faller över 2 procent inför jobbrapporten",
  summary:
    "Nasdaq 100-terminen föll mer än 2 procent när AI-oron återkom inför USA:s jobbrapport. Salesforce redovisade samtidigt rekordintäkter men ett kraftigt lägre kassaflöde.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-04T13:58:18+01:00",
  url: "/news/usa-i-fokus-4-december-2026-nasdaq-salesforce-jobbrapport",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-04.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-04.png",
  imageAlt: "USA i fokus 2026-12-04 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "Wall Street: Nasdaq-terminen faller inför jobbrapporten",
  seoDescription:
    "USA i fokus 4 december: Nasdaq 100-terminen föll över 2 procent, Salesforce redovisade rekordintäkter och USA:s jobbrapport väntar efter cutoff.",
  seoKeywords: [
    "Wall Street terminer",
    "Nasdaq 100 termin",
    "Salesforce rapport",
    "USA jobbrapport november 2026",
    "AI aktier USA",
    "AMD premarket",
    "Broadcom premarket"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "AI-aktier",
      "företagsrapporter",
      "arbetsmarknad",
      "Federal Reserve",
      "Nasdaq"
    ],
    companies: ["Salesforce", "AMD", "Broadcom", "Intel", "Apple"],
    tickers: ["CRM", "AMD", "AVGO", "INTC", "AAPL"],
    relatedNewsSlugs: [
      "usa-i-fokus-2-december-2026-marvell-jolts-nasdaq",
      "usa-i-fokus-1-december-2026-rubrik-ai-jolts-marvell",
      "usa-i-fokus-30-november-2026-terminer-ai-opec"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Wall Street går mot en tydligt svagare öppning på fredagen. Nasdaq 100-terminen föll mer än 2 procent när tvivlen kring AI-sektorns intjäningsförmåga återkom inför dagens amerikanska jobbrapport.",
    "Bland halvledarbolagen föll AMD 6,3 procent, Broadcom 4,5 procent och Intel 5,8 procent i förhandeln enligt Reuters. Apple gick mot strömmen och handlades marginellt högre.",
    "Samtidigt finns nu ett verifierat svar på en tidigare öppen rapportfråga: Salesforce redovisade rekordintäkter och höjde mittpunkten i helårsprognosen, men det operativa kassaflödet föll 29 procent. Jobbrapporten publiceras först efter artikelns cutoff."
  ],
  sections: [
    {
      heading: "Nasdaq-terminen leder nedgången",
      paragraphs: [
        "Nasdaq 100-terminen tappade mer än 2 procent på fredagsmorgonen enligt Reuters. Rörelsen var tydligt teknikdriven och kom efter att ny oro kring lönsamheten i AI-investeringar hade pressat riskaptiten.",
        "AMD föll 6,3 procent i förhandeln, Broadcom 4,5 procent och Intel 5,8 procent. Apple var ett undantag bland de stora teknikbolagen och handlades marginellt högre.",
        "Premarket-rörelserna är en ögonblicksbild före den ordinarie handeln. De visar ett försämrat sentiment nära artikelns cutoff, men inte hur aktierna eller indexen kommer att stänga."
      ]
    },
    {
      heading: "Salesforce når rekordintäkter",
      paragraphs: [
        "Salesforce redovisade en omsättning på 11,63 miljarder dollar under tredje kvartalet i räkenskapsåret 2027, en ökning med 13 procent från året före. Prenumerations- och supportintäkterna steg 14 procent till 11,1 miljarder dollar.",
        "Den återstående kontrakterade intäkten, RPO, uppgick till 65,3 miljarder dollar och ökade 10 procent. Den kortfristiga delen, cRPO, steg 14 procent till 33,6 miljarder dollar.",
        "GAAP-rörelsemarginalen var 22,8 procent och den justerade rörelsemarginalen 36,4 procent. GAAP-vinsten per utspädd aktie steg 13 procent till 2,47 dollar, medan den justerade vinsten per aktie ökade 27 procent till 4,14 dollar."
      ]
    },
    {
      heading: "Kassaflödet går åt motsatt håll",
      paragraphs: [
        "Det operativa kassaflödet uppgick till 1,6 miljarder dollar, 29 procent lägre än året före. Det fria kassaflödet föll 33 procent till 1,5 miljarder dollar.",
        "Skillnaden mellan högre intäkter och lägre kassaflöde är en viktig motvikt till rekordrubriken. Rapporten visar förbättrad tillväxt och marginal, men också att kvartalets kassagenerering försvagades tydligt.",
        "Salesforce slutförde dessutom sitt accelererade återköpsprogram på 25 miljarder dollar. Totalt återköptes 133 miljoner aktier, vilket enligt bolaget motsvarar en minskning av antalet utestående aktier med 14 procent."
      ]
    },
    {
      heading: "Helårsprognosen höjs försiktigt",
      paragraphs: [
        "Salesforce höjde mittpunkten i helårsprognosen för omsättning med 75 miljoner dollar. Det nya intervallet är 46,25–46,40 miljarder dollar, motsvarande en tillväxt på 11–12 procent.",
        "För fjärde kvartalet väntar bolaget omsättning på 12,14–12,29 miljarder dollar och en tillväxt på 8–10 procent. Den justerade vinsten per aktie väntas bli 3,39–3,41 dollar.",
        "Bolaget behåller prognosen om en justerad rörelsemarginal på 34,3 procent för helåret och räknar med att både operativt och fritt kassaflöde växer cirka 4–5 procent. Samtliga siffror i detta stycke är framåtblickande bolagsprognoser."
      ]
    },
    {
      heading: "Jobbrapporten kommer efter cutoff",
      paragraphs: [
        "U.S. Bureau of Labor Statistics publicerar Employment Situation för november klockan 08.30 ET fredagen den 4 december, motsvarande 14.30 svensk tid. Publiceringen ligger efter artikelns redaktionella cutoff.",
        "Inget utfall för sysselsättning, arbetslöshet, löneökningar eller marknadsreaktion föregrips. Först efter BLS-publiceringen går det att bedöma om arbetsmarknadsbilden förändrar förväntningarna inför Federal Reserves möte nästa vecka.",
        "Dagens marknad går därmed in i en dubbel osäkerhet: AI-relaterade aktier pressas redan före öppning, samtidigt som dagens viktigaste makrodata ännu inte har publicerats."
      ]
    }
  ],
  sources: [
    {
      text: "Salesforce Investor Relations: officiell Q3 FY2027-rapport med omsättning, resultat, marginaler, kassaflöde, återköp och kvartals- samt helårsguidning",
      href: "https://investor.salesforce.com/news/news-details/2026/Salesforce-Delivers-Record-Third-Quarter-Fiscal-2027-Results/"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell publiceringskalender för Employment Situation avseende november 2026 den 4 december klockan 08.30 ET",
      href: "https://www.bls.gov/schedule/2026/"
    },
    {
      text: "Reuters via Investing.com: färska USA-terminer och förhandelsrörelser i AI- och halvledaraktier den 4 december 2026",
      href: "https://www.investing.com/news/economy-news/wall-st-futures-retreat-as-openai-report-rekindles-ai-concerns-5066825"
    }
  ]
};
