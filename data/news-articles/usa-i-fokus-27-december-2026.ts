import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 27 december 2026.
 * Editorial research cutoff: 2026-12-27T13:59:09+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-december.htm
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm?v=2
 * P0_SOURCE[primary]: https://www.census.gov/economic-indicators/calendar-listview-2026.html
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars
 * P0_SOURCE[secondary]: https://www.reuters.com/world/china/us-stock-futures-edge-higher-us-china-trade-truce-lifts-sentiment-2026-12-24/
 */
export const USA_I_FOKUS_27_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-27-december-2026",
  slug: "usa-i-fokus-27-december-2026-fedprotokoll-varuhandel-nyarsveckan",
  title: "Veckan som kommer: Fed-protokoll och USA:s varuhandel före nyår",
  summary: "USA:s förhandsstatistik över varuhandel och lager kommer före måndagens börsöppning. På onsdag publicerar Fed protokollet från mötet då styrräntan höjdes.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-27T14:00:03+01:00",
  url: "/news/usa-i-fokus-27-december-2026-fedprotokoll-varuhandel-nyarsveckan",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-27.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-27.png",
  imageAlt: "USA i fokus 2026-12-27 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA-börsen i nyårsveckan: Fed-protokoll och varuhandel",
  seoDescription: "USA-börsen öppnar igen på måndag efter julhelgen. Här är tiderna för amerikansk handelsstatistik, Fed-protokollet och nyårsstängningen på NYSE.",
  seoKeywords: [
    "USA-börsen nyårsveckan 2026",
    "Fed protokoll 30 december",
    "USA varuhandel november 2026",
    "NYSE nyårsdagen 2027"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "Federal Reserve",
      "styrränta",
      "varuhandel",
      "börsens öppettider"
    ],
    companies: [],
    tickers: [],
    relatedNewsSlugs: [
      "usa-i-fokus-26-december-2026-sp500-halvledare-pce-fed",
      "norden-i-centrum-27-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA:s aktiemarknad är stängd på söndagen. När handeln återupptas på måndag får investerare först nya siffror på amerikansk varuhandel och lager. Onsdagens viktigaste hållpunkt är protokollet från mötet då Federal Reserve höjde styrräntan.",
    "Den senaste ordinarie handeln var den förkortade sessionen på julafton, då S&P 500 steg 0,71 procent enligt Reuters. Det är ett avslutat börsutfall, inte en förmarknadsnotering inför måndagen."
  ],
  sections: [
    {
      heading: "Måndag 14.30: varuhandel och lager",
      paragraphs: [
        "Census Bureau publicerar sin förhandsrapport för november måndag den 28 december klockan 14.30 svensk tid. Rapporten omfattar varuhandel samt lager i detalj- och partihandeln. Den kommer före den ordinarie börsöppningen i New York.",
        "Ett förändrat handelsunderskott behöver läsas tillsammans med exporten och importen: det kan minska för att exporten stiger eller för att importen sjunker. Även lagren behöver tolkas tillsammans med efterfrågan. Högre lager kan vara planerad påfyllning eller ett tecken på att varor säljs långsammare."
      ]
    },
    {
      heading: "Onsdag 20.00: vad låg bakom Fed-höjningen?",
      paragraphs: [
        "Federal Reserve publicerar onsdag den 30 december klockan 20.00 svensk tid protokollet från mötet den 8–9 december. Då höjde räntekommittén målintervallet med 0,25 procentenheter till 4,00–4,25 procent. Beslutet var enhälligt, med 12 röster för.",
        "Veckans fråga är därför inte om ledamöterna stödde den senaste höjningen, utan hur de resonerade om riskerna framåt. Ett enhälligt beslut säger inget om huruvida alla ledamöter vill gå lika snabbt vidare. Protokollet skildrar diskussionen vid det tidigare mötet och är varken ett nytt räntebeslut eller en reaktion på statistik som kom efter mötet."
      ]
    },
    {
      heading: "USA handlar på nyårsafton, men stänger på nyårsdagen",
      paragraphs: [
        "Till skillnad från Stockholm har NYSE ordinarie aktiehandel på nyårsafton, torsdag den 31 december. Fredag den 1 januari 2027 håller börsen stängt. För svenska sparare är det viktigt att skilja på börsens handelstider och den egna mäklarens tider för orderläggning."
      ]
    }
  ],
  sources: [
    {
      text: "Federal Reserve: kalender för protokollet från räntemötet den 8–9 december",
      href: "https://www.federalreserve.gov/newsevents/2026-december.htm"
    },
    {
      text: "Federal Reserve: räntebeslutet den 9 december och det nya målintervallet",
      href: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm?v=2"
    },
    {
      text: "U.S. Census Bureau: publiceringstid för förhandsstatistik över handel och lager i november",
      href: "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    },
    {
      text: "NYSE: ordinarie handelstider och stängt på nyårsdagen 2027",
      href: "https://www.nyse.com/trade/hours-calendars"
    },
    {
      text: "Reuters: utfall från den förkortade amerikanska aktiesessionen på julafton",
      href: "https://www.reuters.com/world/china/us-stock-futures-edge-higher-us-china-trade-truce-lifts-sentiment-2026-12-24/"
    }
  ]
};
