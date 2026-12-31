import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 31 december 2026.
 * Editorial research cutoff: 2026-12-31T14:03:30+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm?20261230190000=
 * P0_SOURCE[primary]: https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-actions-taken-to-adjust-imports-of-copper-into-the-united-states/
 * P0_SOURCE[primary]: https://www.newyorkfed.org/research/calendars/i-dec26.html
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars
 * P0_SOURCE[secondary]: https://apnews.com/article/wall-street-stocks-dow-nasdaq-452fc0f1432ad4cb4c2f33d1ca5b34a4
 */
export const USA_I_FOKUS_31_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-31-december-2026",
  slug: "usa-i-fokus-31-december-2026-fedprotokoll-koppartull",
  title: "Fed-protokollet pekar mot fler höjningar – ny koppartull vid årsskiftet",
  summary: "Nästan alla deltagare vid Feds decembermöte bedömde att fler höjningar sannolikt behövs i deras huvudscenarier. USA inför samtidigt en tull på 15 procent på vissa raffinerade kopparprodukter.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-31T14:04:30+01:00",
  url: "/news/usa-i-fokus-31-december-2026-fedprotokoll-koppartull",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-31.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-31.png",
  imageAlt: "USA i fokus 2026-12-31 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA-börsen 31 december: Fed-protokoll och ny koppartull",
  seoDescription: "Fed-protokollet ger besked om räntediskussionen i december. Läs också vilka kopparprodukter som omfattas av den nya USA-tullen och vad som väntar före öppning.",
  seoKeywords: [
    "USA-börsen 31 december 2026",
    "Fed-protokoll december",
    "USA koppartull 15 procent",
    "amerikansk arbetsmarknad"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "Federal Reserve",
      "styrränta",
      "koppar",
      "handelspolitik"
    ],
    relatedNewsSlugs: [
      "usa-i-fokus-30-december-2026-google-gemini-bostadspriser-fed",
      "usa-i-fokus-29-december-2026-tioarsranta-varuunderskott"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Protokollet som Wall Street väntade på i går är nu publicerat. Nästan alla deltagare vid Feds decembermöte bedömde att fler räntehöjningar sannolikt skulle vara lämpliga om ekonomin utvecklas enligt deras huvudscenarier. Det är en bedömning från mötet, inte ett nytt räntebeslut.",
    "Inför årets sista amerikanska börspass finns också ett konkret nytt tullbesked: vissa raffinerade kopparprodukter som förs in i USA omfattas av en tull på 15 procent från nyårsdagen."
  ],
  sections: [
    {
      heading: "Fed-protokollet ger svar om räntediskussionen",
      paragraphs: [
        "Den 9 december höjde den amerikanska centralbanken enhälligt målintervallet med 0,25 procentenheter till 4,00–4,25 procent. Protokollet som publicerades den 30 december klargör att stödet för fler höjningar i deltagarnas huvudscenarier var brett. Några deltagare hade höjt sin bedömning av den lämpliga räntebanan jämfört med september, med hänvisning till starkare ekonomisk aktivitet och mer ihållande inflation.",
        "Deltagarna betonade samtidigt att nya beslut beror på inkommande statistik och hur riskerna utvecklas. Protokollet anger inte när nästa höjning kan komma. Nästa räntemöte är den 26–27 januari."
      ]
    },
    {
      heading: "Så träffar den nya koppartullen",
      paragraphs: [
        "Proklamationen är daterad den 30 december. Tullen på 15 procent börjar gälla den 1 januari 2027 klockan 00.01 i New York, alltså 06.01 i Sverige. Den gäller raffinerade kopparprodukter som anges i proklamationens bilaga, med de undantag som anges där. Det är inte en generell tull på all kopparimport.",
        "För företag som använder koppar blir den praktiska frågan vilka inköp som omfattas. Tullsatsen säger inte i sig hur mycket av kostnaden som kan föras vidare till kunderna."
      ]
    },
    {
      heading: "Tre raka nedgångsdagar inför årets sista börspass",
      paragraphs: [
        "S&P 500 föll 0,8 procent på onsdagen, Dow Jones Industrial Average 1,0 procent och Nasdaq Composite 0,8 procent, enligt Associated Press. Det var den tredje raka nedgångsdagen. S&P 500 låg ändå 7,1 procent högre sedan årsskiftet vid onsdagens stängning, innan årets sista handelspass.",
        "Siffrorna gäller onsdagens stängning. Någon färsk terminsnotering nära artikelns informationsgräns har inte kunnat verifieras."
      ]
    },
    {
      heading: "Arbetsmarknadsdata före öppning",
      paragraphs: [
        "Enligt New York Feds kalender väntas veckans statistik över nya ansökningar om arbetslöshetsersättning klockan 14.30 svensk tid. Utfallet var ännu inte publicerat vid artikelns informationsgräns. Ordinarie handel på NYSE börjar klockan 15.30 svensk tid. Börsen håller stängt på nyårsdagen."
      ]
    }
  ],
  sources: [
    {
      text: "Federal Reserve – protokollet från räntemötet den 8–9 december",
      href: "https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm?20261230190000="
    },
    {
      text: "Vita huset – proklamation om tull på raffinerade kopparprodukter",
      href: "https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-actions-taken-to-adjust-imports-of-copper-into-the-united-states/"
    },
    {
      text: "New York Fed – kalender för amerikansk ekonomisk statistik i december",
      href: "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    },
    {
      text: "NYSE – ordinarie handelstider och helgdagar",
      href: "https://www.nyse.com/trade/hours-calendars"
    },
    {
      text: "Associated Press – Wall Streets index vid stängning den 30 december",
      href: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-452fc0f1432ad4cb4c2f33d1ca5b34a4"
    }
  ]
};
