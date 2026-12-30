import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 30 december 2026.
 * Editorial research cutoff: 2026-12-30T14:03:24+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
 * P0_SOURCE[primary]: https://www.fhfa.gov/news/news-release/fhfa-house-price-index-down-0.6-percent-in-october-up-1.5-percent-from-last-year
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-december.htm
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm?v=2
 * P0_SOURCE[secondary]: https://apnews.com/article/wall-street-stocks-dow-nasdaq-a258be904578b15928e8122c9aebd531
 */
export const USA_I_FOKUS_30_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-30-december-2026",
  slug: "usa-i-fokus-30-december-2026-google-gemini-bostadspriser-fed",
  title: "Google bekräftar Gemini-intrång – Wall Street väntar på Fed",
  summary: "Kod från två Gemini-modeller kopierades vid ett intrång i Googles testmiljö, uppger bolaget. USA:s bostadspriser föll från september till oktober och Fed publicerar sitt protokoll klockan 20.00.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-30T14:04:21+01:00",
  url: "/news/usa-i-fokus-30-december-2026-google-gemini-bostadspriser-fed",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-30.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-30.png",
  imageAlt: "USA i fokus 2026-12-30 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA inför öppning 30 december: Gemini-intrång och Fed-protokoll",
  seoDescription: "Google bekräftar att kod från två Gemini-modeller kopierats. Läs också om USA:s bostadsprisutfall och vad kvällens Fed-protokoll kan klargöra.",
  seoKeywords: [
    "USA-börsen 30 december 2026",
    "Google Gemini intrång",
    "Alphabet GOOGL",
    "FHFA bostadspriser oktober",
    "Fed protokoll december"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "AI",
      "cybersäkerhet",
      "bostadspriser",
      "Federal Reserve"
    ],
    companies: [
      "Alphabet",
      "Google"
    ],
    tickers: [
      "GOOGL"
    ],
    relatedNewsSlugs: [
      "usa-i-fokus-29-december-2026-tioarsranta-varuunderskott",
      "usa-i-fokus-27-december-2026-fedprotokoll-varuhandel-nyarsveckan"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Google meddelade på tisdagen att kod från två Gemini-modeller kopierats vid ett intrång i en separat testmiljö. Beskedet är en ny, bolagsspecifik fråga för Alphabet inför onsdagens USA-handel, efter en tisdag då Nasdaq Composite föll 0,6 procent.",
    "Gårdagens bostadsstatistik visade fallande priser jämfört med september, men högre priser än ett år tidigare. Klockan 20.00 svensk tid kommer Fed-protokollet från decembermötet."
  ],
  sections: [
    {
      heading: "Det här har Google bekräftat",
      paragraphs: [
        "Intrånget skedde enligt Google den 24 och 25 december och omfattade kod från versioner av två redan tillgängliga AI-modeller. Bolaget säger att det har stoppat åtkomsten och inte sett tecken på att kund-, användar- eller träningsdata har nåtts. Google uppger också att produkterna och verksamheten fungerar normalt.",
        "Det verifierade beskedet gäller en testmiljö. Det är inte ett besked om driftstopp, och bolaget angav ingen ekonomisk effekt i meddelandet. För Alphabet är nästa fråga om utredningen ändrar bilden av intrångets omfattning."
      ]
    },
    {
      heading: "Teknikaktier vägde på tisdagens stängning",
      paragraphs: [
        "S&P 500 föll 0,3 procent, Dow Jones Industrial Average 0,1 procent och Nasdaq Composite 0,6 procent på tisdagen, enligt Associated Press. Det är stängningsutfall, inte onsdagens förmarknadskurser. Någon aktuell, tidsverifierad terminsnotering nära artikelns informationsgräns anges inte."
      ]
    },
    {
      heading: "FHFA: bostadspriserna ned 0,6 procent på en månad",
      paragraphs: [
        "Bostadsprisbeskedet som gårdagens USA-genomgång bevakade är nu publicerat. FHFA:s säsongsrensade index föll 0,6 procent i oktober jämfört med september. Mot oktober året före steg priserna 1,5 procent. Septemberutfallet reviderades från oförändrat till en uppgång på 0,1 procent.",
        "Månadsnedgången visar alltså inte att bostäder blivit billigare nationellt än för ett år sedan. Även regionalt gick utvecklingen åt olika håll: prisförändringen under månaden sträckte sig från minus 2,2 procent i West South Central till plus 0,3 procent i East South Central."
      ]
    },
    {
      heading: "Fed-protokollet kommer klockan 20.00",
      paragraphs: [
        "Federal Reserve publicerar på onsdagen protokollet från räntemötet den 8–9 december. Då höjdes målintervallet med 0,25 procentenheter till 4,00–4,25 procent. Kvällens dokument kan ge mer sammanhang om hur ledamöterna vägde inflationsriskerna vid mötet. Det är inte ett nytt beslut och innehållet är ännu inte känt vid artikelns informationsgräns."
      ]
    }
  ],
  sources: [
    {
      text: "Google: bolagets besked den 29 december om intrånget i en separat testmiljö för Gemini",
      href: "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
    },
    {
      text: "FHFA: det säsongsrensade amerikanska bostadsprisindexet för oktober 2026",
      href: "https://www.fhfa.gov/news/news-release/fhfa-house-price-index-down-0.6-percent-in-october-up-1.5-percent-from-last-year"
    },
    {
      text: "Federal Reserve: tid för publiceringen av protokollet från mötet den 8–9 december",
      href: "https://www.federalreserve.gov/newsevents/2026-december.htm"
    },
    {
      text: "Federal Reserve: räntekommitténs beslut och målintervall den 9 december",
      href: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm?v=2"
    },
    {
      text: "Associated Press: stängningsutfall för S&P 500, Dow och Nasdaq Composite den 29 december",
      href: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-a258be904578b15928e8122c9aebd531"
    }
  ]
};
