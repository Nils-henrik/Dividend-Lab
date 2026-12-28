import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 28 december 2026.
 * Editorial research cutoff: 2026-12-28T14:02:08+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.census.gov/economic-indicators/calendar-listview-2026.html
 * P0_SOURCE[primary]: https://www.newyorkfed.org/research/calendars/i-dec26.html
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-december.htm
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars
 * P0_SOURCE[secondary]: https://www.reuters.com/business/us-stock-futures-fall-cuba-strikes-looming-chip-curbs-sap-risk-appetite-2026-12-28/
 */
export const USA_I_FOKUS_28_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-28-december-2026",
  slug: "usa-i-fokus-28-december-2026-nasdaq-chipforslag-varuhandel",
  title: "Nasdaq-terminen ned runt 1 procent inför öppningen efter jul",
  summary: "De amerikanska indexterminerna pekar ned efter julhelgen. Nvidia och andra chipaktier faller i förhandeln efter ett nytt uttalande om exportförslaget. Varuhandelsstatistik väntas före öppning.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-28T14:02:30+01:00",
  url: "/news/usa-i-fokus-28-december-2026-nasdaq-chipforslag-varuhandel",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-28.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-28.png",
  imageAlt: "USA i fokus 2026-12-28 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA inför öppning 28 december: Nasdaq-terminen ned och chip i fokus",
  seoDescription: "Nasdaq 100-terminen var ned runt 1 procent inför måndagens USA-öppning. Läs om chipförslaget och tiderna för varuhandeln och Dallas Feds industriindikator.",
  seoKeywords: [
    "USA-börsen 28 december 2026",
    "Nasdaq 100 terminer",
    "Nvidia förhandel",
    "AI chip exportkontroller",
    "USA varuhandel november 2026"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "aktieterminer",
      "halvledare",
      "exportkontroll",
      "varuhandel",
      "Federal Reserve"
    ],
    companies: [
      "Nvidia",
      "Intel",
      "Micron Technology"
    ],
    tickers: [
      "NVDA",
      "INTC",
      "MU"
    ],
    relatedNewsSlugs: [
      "usa-i-fokus-27-december-2026-fedprotokoll-varuhandel-nyarsveckan",
      "usa-i-fokus-26-december-2026-sp500-halvledare-pce-fed"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA-terminerna pekade ned när Wall Street gjorde sig redo för den första ordinarie handelsdagen efter jul. Klockan 12.41 svensk tid var Nasdaq 100-terminen ned 1,01 procent, S&P 500-terminen ned 0,55 procent och Dow-terminen ned 0,39 procent, enligt Reuters.",
    "Halvledarna låg åter under press efter ett nytt uttalande om USA:s exportförslag för avancerade AI-chip till Kina. Dagens första schemalagda hållpunkt i den här genomgången är amerikansk varuhandel och lager klockan 14.30."
  ],
  sections: [
    {
      heading: "Svagare teknik inför öppningen",
      paragraphs: [
        "De stora amerikanska aktieindexen stängde på plus under julaftonens förkortade handel. Måndagens terminsbild pekade åt andra hållet, med den största procentuella nedgången för Nasdaq 100. I den förhandel som Reuters redovisade föll Nvidia och Intel båda 2,7 procent, medan Micron Technology backade 3,3 procent.",
        "Reuters rapporterade också att president Donald Trump uppgav att USA hade genomfört en attack i Kuba. Det var ytterligare en geopolitisk nyhet inför öppningen. Förhandeln visar hur olika kontrakt och aktier handlades vid en viss tidpunkt, inte hur stor del av nedgången som kan tillskrivas varje besked."
      ]
    },
    {
      heading: "Nytt besked om chipförslaget – inget verifierat ikraftträdande",
      paragraphs: [
        "På julafton sade Trump att han tänkte skriva under förslaget. På söndagen sade han i stället att han skulle låta det bli lag utan sin underskrift, enligt Reuters. Det nya ligger i hur presidenten säger sig vilja hantera förslaget; uttalandet är inte i sig ett besked om att nya regler redan gäller.",
        "För amerikanska chiptillverkare är det fortfarande de faktiska exportvillkoren och vilka produkter som omfattas som avgör den direkta påverkan. Den nyligen förlängda handelsvapenvilan mellan USA och Kina innebär inte i sig att villkoren för export av avancerade chip förblir oförändrade."
      ]
    },
    {
      heading: "Varuhandel före öppning, Texasindustri efter",
      paragraphs: [
        "Census Bureau har planerat sin förhandsrapport för november till klockan 14.30 svensk tid. Den omfattar varuhandel och lager i detalj- och partihandeln. NYSE:s ordinarie handel öppnar klockan 15.30. Klockan 16.30 väntas Dallas Feds regionala tillverkningsenkät enligt New York Feds kalender.",
        "Båda statistikbeskeden ligger efter artikelns informationsgräns. På onsdag den 30 december klockan 20.00 svensk tid publicerar Federal Reserve protokollet från räntemötet den 8–9 december. Protokollet beskriver hur ledamöterna resonerade då; det är inte ett nytt räntebeslut."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Census Bureau: publiceringstid för förhandsstatistik över amerikansk varuhandel och lager i november",
      href: "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    },
    {
      text: "New York Fed: decemberkalender med tid för Dallas Feds tillverkningsenkät",
      href: "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    },
    {
      text: "Federal Reserve: publiceringstid för protokollet från räntemötet den 8–9 december",
      href: "https://www.federalreserve.gov/newsevents/2026-december.htm"
    },
    {
      text: "NYSE: ordinarie handelstider för den amerikanska aktiemarknaden",
      href: "https://www.nyse.com/trade/hours-calendars"
    },
    {
      text: "Reuters: amerikanska index- och aktienoteringar före öppning den 28 december samt marknadskontext för chipförslaget",
      href: "https://www.reuters.com/business/us-stock-futures-fall-cuba-strikes-looming-chip-curbs-sap-risk-appetite-2026-12-28/"
    }
  ]
};
