import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 1 december 2026.
 * Editorial research cutoff: 2026-12-01T14:03:24+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://ir.rubrik.com/news-events/press-releases/news-details/2026/Rubrik-Reports-Third-Quarter-Fiscal-Year-2027-Financial-Results/default.aspx
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/news_release/jolts.htm
 * P0_SOURCE[primary]: https://investor.marvell.com/news-events/press-releases/detail/1041/marvell-technology-inc-announces-conference-call-to-review-third-quarter-of-fiscal-year-2027-financial-results
 * P0_SOURCE[secondary]: https://www.reuters.com/business/wall-st-futures-gain-ai-stocks-extend-recovery-2026-12-01/
 * P0_SOURCE[secondary]: https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-01-2026/card/stocks-to-watch-anthropic-nvidia-rubrik-76GCuIQl6nY0PsRyzIa3
 */
export const USA_I_FOKUS_1_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-1-december-2026",
  slug: "usa-i-fokus-1-december-2026-rubrik-ai-jolts-marvell",
  title: "USA i fokus: Rubrik faller trots höjd prognos när AI-terminerna stiger",
  summary:
    "Rubrik föll mer än 18 procent i förhandeln trots 32 procents tillväxt och höjd helårsprognos. Samtidigt steg USA-terminerna försiktigt inför JOLTS, medan Marvells rapport väntar efter stängning.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-01T14:03:25+01:00",
  url: "/news/usa-i-fokus-1-december-2026-rubrik-ai-jolts-marvell",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-01.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-01.png",
  imageAlt: "USA i fokus 2026-12-01 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "Wall Street: Rubrik faller, AI-terminer upp inför JOLTS",
  seoDescription:
    "USA i fokus 1 december: Rubrik föll över 18 procent trots höjd prognos, AI-terminerna steg och JOLTS samt Marvell väntar efter cutoff.",
  seoKeywords: [
    "Wall Street terminer",
    "Rubrik rapport",
    "Rubrik aktie",
    "AI aktier USA",
    "JOLTS december 2026",
    "Marvell rapport",
    "Nvidia premarket"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "AI-aktier",
      "cybersäkerhet",
      "företagsrapporter",
      "arbetsmarknad",
      "Nasdaq"
    ],
    companies: ["Rubrik", "Nvidia", "AMD", "Broadcom", "Marvell Technology"],
    tickers: ["RBRK", "NVDA", "AMD", "AVGO", "MRVL"],
    relatedNewsSlugs: [
      "usa-i-fokus-30-november-2026-terminer-ai-opec",
      "usa-i-fokus-29-november-2026-jobbdata-salesforce-marvell",
      "usa-i-fokus-28-november-2026-veckan-nasdaq-ai-handelsunderskott"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Wall Street går mot en försiktigt positiv öppning den första handelsdagen i december. Klockan 04.51 amerikansk östkusttid var Dow-terminen upp 0,13 procent, S&P 500-terminen 0,24 procent och Nasdaq 100-terminen 0,20 procent enligt Reuters.",
    "Dagens tydligaste rapportreaktion kom från cybersäkerhetsbolaget Rubrik. Aktien föll mer än 18 procent i förhandeln enligt Wall Street Journal, trots att bolaget redovisade 32 procents omsättningstillväxt och höjde sin helårsprognos.",
    "Efter artikelns cutoff väntar JOLTS-statistik klockan 10.00 ET. Efter stängning publicerar Marvell sitt tredje kvartal, vilket gör dagen till ett test av både arbetsmarknaden och efterfrågan på AI-infrastruktur."
  ],
  sections: [
    {
      heading: "Rubrik växer 32 procent men aktien faller",
      paragraphs: [
        "Rubriks omsättning steg 32 procent från året före till 461,5 miljoner dollar under tredje kvartalet i räkenskapsåret 2027. Prenumerationsintäkterna ökade 31 procent till 439,4 miljoner dollar.",
        "Subscription ARR ökade 32 procent till 1,78 miljarder dollar och Cloud ARR steg 36 procent till 1,59 miljarder. Bolaget hade 3 206 kunder med minst 100 000 dollar i Subscription ARR, 22 procent fler än ett år tidigare.",
        "Trots siffrorna föll aktien mer än 18 procent i förhandeln. Reaktionen visar att hög tillväxt och höjd guidning inte automatiskt räcker när marknaden granskar kvaliteten och uthålligheten i AI- och molnrelaterad tillväxt."
      ]
    },
    {
      heading: "Kassaflödet stärks och helårsprognosen höjs",
      paragraphs: [
        "Det operativa kassaflödet uppgick till 112,3 miljoner dollar, jämfört med 85,5 miljoner ett år tidigare. Fritt kassaflöde steg till 96,3 miljoner från 76,9 miljoner dollar.",
        "För fjärde kvartalet guidar Rubrik för omsättning på 456–458 miljoner dollar och justerad vinst per aktie på 0,07–0,09 dollar.",
        "Helårsprognosen anger Subscription ARR på 1,900–1,904 miljarder dollar, omsättning på 1,732–1,734 miljarder och fritt kassaflöde på 332–342 miljoner dollar. Samtliga är bolagets framåtblickande intervall, inte realiserade utfall."
      ]
    },
    {
      heading: "AI-terminerna stabiliseras efter novemberfallet",
      paragraphs: [
        "Reuters beskrev en försiktig återhämtning i AI-relaterade aktier efter en volatil november. AMD steg 1,3 procent och Broadcom 2,2 procent i förhandeln vid Reuters mättidpunkt.",
        "Wall Street Journal noterade senare att Nvidia steg mer än 3 procent inför öppningen. Uppgången sker samtidigt som Nasdaq avslutade sin andra raka nedgångsmånad och fortfarande låg mer än 11 procent under rekordstängningen i oktober.",
        "Det är alltså en återhämtning från pressade nivåer, inte ett verifierat trendbrott. Dagens ordinarie handel får visa om förhandelsstyrkan håller efter öppning."
      ]
    },
    {
      heading: "JOLTS kommer efter artikelns cutoff",
      paragraphs: [
        "U.S. Bureau of Labor Statistics publicerar JOLTS för oktober klockan 10.00 ET, motsvarande 16.00 svensk tid. Publiceringen ligger efter artikelns redaktionella cutoff.",
        "Inget utfall för lediga jobb, nyanställningar eller avslutade anställningar föregrips. Först när BLS har publicerat rapporten går det att bedöma om arbetsmarknadsbilden förändrats inför fredagens jobbrapport.",
        "Detta följer direkt upp gårdagens öppna fråga: dagens artikel kan verifiera tid och marknadsläge före statistiken, men inte statistikens innehåll eller efterföljande räntereaktion."
      ]
    },
    {
      heading: "Marvell blir nästa stora rapporttest",
      paragraphs: [
        "Marvell publicerar resultat för tredje kvartalet i räkenskapsåret 2027 efter Wall Streets stängning. Bolagets konferens börjar klockan 13.30 Stillahavstid.",
        "Rapporten blir relevant för hela AI-infrastrukturkedjan eftersom Marvell levererar halvledarlösningar för dataöverföring, lagring och datacenter.",
        "Omsättning, marginaler, kassaflöde och guidning ska kontrolleras mot bolagets egen rapport när den finns. Inget rapportutfall eller någon efterhandelsreaktion antas i förväg."
      ]
    }
  ],
  sources: [
    {
      text: "Rubrik Investor Relations: officiell Q3 FY2027-rapport med omsättning, ARR, marginaler, kassaflöde och höjd kvartals- och helårsguidning",
      href: "https://ir.rubrik.com/news-events/press-releases/news-details/2026/Rubrik-Reports-Third-Quarter-Fiscal-Year-2027-Financial-Results/default.aspx"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell kalender för JOLTS avseende oktober, publicering den 1 december 2026 klockan 10.00 ET",
      href: "https://www.bls.gov/schedule/news_release/jolts.htm"
    },
    {
      text: "Marvell Investor Relations: officiellt besked om Q3 FY2027-rapport och konferens den 1 december klockan 13.30 PT",
      href: "https://investor.marvell.com/news-events/press-releases/detail/1041/marvell-technology-inc-announces-conference-call-to-review-third-quarter-of-fiscal-year-2027-financial-results"
    },
    {
      text: "Reuters: färska USA-terminer, AI-sektorns förhandelsrörelser och marknadskontext den 1 december 2026",
      href: "https://www.reuters.com/business/wall-st-futures-gain-ai-stocks-extend-recovery-2026-12-01/"
    },
    {
      text: "Wall Street Journal: färsk förhandelsreaktion i Rubrik och Nvidia nära artikelns cutoff den 1 december 2026",
      href: "https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-01-2026/card/stocks-to-watch-anthropic-nvidia-rubrik-76GCuIQl6nY0PsRyzIa3"
    }
  ]
};
