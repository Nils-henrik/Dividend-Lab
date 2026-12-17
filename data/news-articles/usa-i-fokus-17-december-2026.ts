import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 17 december 2026.
 * Editorial research cutoff: 2026-12-17T14:04:45+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.census.gov/retail/sales.html
 * P0_SOURCE[primary]: https://investors.jabil.com/news/news-details/2026/Jabil-Posts-First-Quarter-Results/default.aspx
 * P0_SOURCE[primary]: https://investors.lennar.com/press-releases/2026/12-16-2026-213047809
 * P0_SOURCE[primary]: https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/default.aspx
 * P0_SOURCE[secondary]: https://www.reuters.com/business/wall-st-futures-rise-chips-extend-rally-micron-results-awaited-2026-12-17/
 */
export const USA_I_FOKUS_17_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-17-december-2026",
  slug: "usa-i-fokus-17-december-2026-jabil-lennar-micron-terminer",
  title: "Jabil höjer AI-prognosen – Micron nästa test för chiprallyt",
  summary:
    "Jabil höjer helårsutsikterna efter ett starkt kvartal, medan Lennars order och marginal pressas. Nasdaq-terminen steg 1,76 procent inför Microns rapport och ny USA-statistik.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-17T14:04:46+01:00",
  url: "/news/usa-i-fokus-17-december-2026-jabil-lennar-micron-terminer",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-17.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-17.png",
  imageAlt: "USA i fokus 2026-12-17 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA inför öppning: Jabil, Lennar och Micron i fokus",
  seoDescription:
    "USA inför öppning 17 december 2026: Jabil höjer AI-prognosen, Lennar pressas och Nasdaq-terminen stiger inför Microns rapport.",
  seoKeywords: [
    "Wall Street idag",
    "Jabil rapport 2027",
    "Lennar rapport 2026",
    "Micron rapport 2027",
    "Nasdaq terminer",
    "USA detaljhandel november 2026",
    "AI aktier"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "AI-infrastruktur",
      "halvledare",
      "bostadsmarknad",
      "detaljhandel",
      "företagsrapporter"
    ],
    companies: ["Jabil", "Lennar", "Micron Technology", "Nvidia", "Broadcom"],
    tickers: ["JBL", "LEN", "MU", "NVDA", "AVGO"],
    relatedNewsSlugs: [
      "usa-i-fokus-16-december-2026-ppi-ai-terminer-detaljhandel",
      "usa-i-fokus-15-december-2026-oracle-ai-ppi-terminer",
      "usa-i-fokus-14-december-2026-oracle-ai-g20-producentpriser"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Gårdagens öppna frågor har fått två tydliga svar. USA:s detaljhandel var i stort sett oförändrad i november, medan Jabil slog sina egna förväntningar och höjde helårsprognosen med AI-relaterad omsättning som viktig drivkraft.",
    "Bostadsmarknaden gav samtidigt en svagare signal. Lennars orderingång föll 20 procent och bolaget räknar med färre levererade bostäder under 2027.",
    "Inför torsdagens öppning fortsatte chipaktierna upp. Klockan 06.35 Eastern Time var Nasdaq 100-terminen upp 1,76 procent, men Microns rapport kommer först efter stängning."
  ],
  sections: [
    {
      heading: "Detaljhandeln stod still i november",
      paragraphs: [
        "Census Bureau uppskattade USA:s försäljning inom detaljhandel och restauranger till 748,7 miljarder dollar i november, säsongsrensat men inte justerat för prisförändringar. Det var i stort sett oförändrat från oktober och 6,2 procent högre än ett år tidigare.",
        "Oktoberförändringen reviderades samtidigt upp till 0,3 procent från tidigare 0,2 procent. För perioden september–november låg försäljningen 6,6 procent över motsvarande period 2025.",
        "Utfallet besvarar gårdagens öppna konsumtionsfråga utan att ensamt avgöra ränteläget: nominell försäljning hölls uppe i årstakt, men ökade inte från månaden före."
      ]
    },
    {
      heading: "Jabil höjde utsikterna efter stark AI-efterfrågan",
      paragraphs: [
        "Jabil redovisade preliminära intäkter på 12,5 miljarder dollar för första kvartalet i räkenskapsåret 2027. GAAP-rörelseresultatet var 598 miljoner dollar och GAAP-vinsten 3,88 dollar per aktie. Den justerade kärnvinsten var 4,96 dollar per aktie.",
        "Bolaget höjde helårsutsikterna till 50,4 miljarder dollar i intäkter, 6,5 procents justerad rörelsemarginal, 22,25 dollar i justerad vinst per aktie och mer än 1,8 miljarder dollar i justerat fritt kassaflöde.",
        "AI-relaterade intäkter väntas nu bli cirka 27,6 miljarder dollar, 92 procent högre än föregående år. För andra kvartalet guidar Jabil för intäkter på 11,5–12,5 miljarder dollar och justerad vinst på 4,79–5,39 dollar per aktie."
      ]
    },
    {
      heading: "Lennars order föll 20 procent",
      paragraphs: [
        "Lennar redovisade intäkter på 7,6 miljarder dollar i fjärde kvartalet. Nettovinsten var 14 miljoner dollar, motsvarande 0,06 dollar per aktie. Exklusive bland annat värdeförändringar i teknikinvesteringar och lagernedskrivningar var vinsten 0,79 dollar per aktie.",
        "Nya order föll 20 procent till 15 954 bostäder och leveranserna minskade 16 procent till 19 448. Bruttomarginalen på bostadsförsäljning var 12,2 procent, eller 14,4 procent exklusive lagernedskrivningar.",
        "För 2027 planerar bolaget omkring 70 000 leveranser. I första kvartalet väntas cirka 16 000 order, 15 500 leveranser och en bruttomarginal omkring 11 procent. Aktien föll 6,9 procent i förhandeln enligt Reuters."
      ]
    },
    {
      heading: "Chiprallyt fortsatte inför Micron",
      paragraphs: [
        "Klockan 06.35 Eastern Time steg Dow-terminen 0,45 procent, S&P 500-terminen 1,13 procent och Nasdaq 100-terminen 1,76 procent. Nvidia steg 5,5 procent i förhandeln, medan Micron var upp 2,7 procent.",
        "Onsdagens handel slutade högre efter en volatil session och blev veckans första uppgångsdag för de stora indexen. Torsdagens förhandsrörelse förlängde därmed halvledaråterhämtningen, men utgör inte ett verifierat utfall för den ordinarie handeln.",
        "Micron publicerar första kvartalet i räkenskapsåret 2027 efter stängning. Konferenssamtalet börjar klockan 14.30 Mountain Time, motsvarande 22.30 i Stockholm. Omsättning, marginaler, investeringar och guidning är därför fortfarande öppna frågor vid cutoff."
      ]
    },
    {
      heading: "14.30-statistiken återstår efter cutoff",
      paragraphs: [
        "Veckovisa arbetslöshetsansökningar och USA:s bostadsstarter för november publiceras klockan 08.30 Eastern Time, motsvarande 14.30 i Stockholm.",
        "Bostadsstarterna blir särskilt relevanta efter Lennars svaga order- och marginalbild. Arbetsmarknadsutfallet vägs samtidigt mot inflationsdata och marknadens förväntningar på Federal Reserve.",
        "Båda publiceringarna ligger efter artikelns cutoff. Inga utfall, ränterörelser eller marknadsreaktioner från dem föregrips."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Census Bureau: officiell detaljhandelsrapport för november 2026 med total försäljning, månads- och årsförändring samt oktoberrevidering",
      href: "https://www.census.gov/retail/sales.html"
    },
    {
      text: "Jabil: officiell rapport för första kvartalet i räkenskapsåret 2027 med resultat, kvartalsguidning och höjda helårsutsikter",
      href: "https://investors.jabil.com/news/news-details/2026/Jabil-Posts-First-Quarter-Results/default.aspx"
    },
    {
      text: "Lennar: officiell rapport för fjärde kvartalet och helåret 2026 med order, leveranser, marginaler och utsikter för 2027",
      href: "https://investors.lennar.com/press-releases/2026/12-16-2026-213047809"
    },
    {
      text: "Micron Technology: officiellt besked om rapport och konferenssamtal för första kvartalet i räkenskapsåret 2027 den 17 december",
      href: "https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/default.aspx"
    },
    {
      text: "Reuters: färsk USA-förmarknadsrapport den 17 december 2026 med terminer, chipaktier, Lennars kursreaktion och dagens kommande makrodata",
      href: "https://www.reuters.com/business/wall-st-futures-rise-chips-extend-rally-micron-results-awaited-2026-12-17/"
    }
  ]
};
