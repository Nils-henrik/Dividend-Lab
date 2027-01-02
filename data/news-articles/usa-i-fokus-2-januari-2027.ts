import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 2 januari 2027.
 * Editorial research cutoff: 2027-01-02T13:56:36+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars
 * P0_SOURCE[primary]: https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm?20261230190000=
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/2027/01_sched_list.htm
 * P0_SOURCE[secondary]: https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-thursday-12312026-139288967
 * P0_SOURCE[secondary]: https://www.reuters.com/business/energy/renewed-attacks-iran-put-fresh-upward-pressure-oil-prices-2027-01-02/
 */
export const USA_I_FOKUS_2_JANUARI_2027_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-2-januari-2027",
  slug: "usa-i-fokus-2-januari-2027-sp500-veckofall-olja-iran",
  title: "Veckan som gått: S&P 500 föll 2,2 procent – oljan i fokus efter Iranbesked",
  summary: "USA-börserna avslutade den förkortade nyårsveckan på minus. Efter stängningen rapporterade Reuters om förnyade angrepp mot Iran. Torsdagens Brentpris är inte en reaktion på helgens besked.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2027-01-02T13:57:28+01:00",
  url: "/news/usa-i-fokus-2-januari-2027-sp500-veckofall-olja-iran",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2027-01-02.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2027-01-02.png",
  imageAlt: "USA i fokus 2027-01-02 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA-börsen i veckan: S&P 500 föll 2,2 % – oljan efter Iranbesked",
  seoDescription: "S&P 500 och Nasdaq föll under nyårsveckan. Se senaste verifierade Brentpris, Fed-protokollets besked och när nästa amerikanska jobbrapport publiceras.",
  seoKeywords: [
    "USA-börsen veckan som gått",
    "S&P 500 veckoutfall",
    "Nasdaq Composite nyårsveckan",
    "Brent oljepris Iran",
    "USA jobbrapport januari 2027"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "S&P 500",
      "oljepris",
      "Federal Reserve",
      "amerikansk arbetsmarknad"
    ],
    relatedNewsSlugs: [
      "usa-i-fokus-1-januari-2027-wall-street-arsfacit-jobb-koppar",
      "usa-i-fokus-31-december-2026-fedprotokoll-koppartull",
      "usa-i-fokus-26-december-2026-sp500-halvledare-pce-fed"
    ]
  },
  showDisclaimer: true,
  intro: [
    "S&P 500 föll 2,2 procent under den förkortade nyårsveckan och Nasdaq Composite tappade 2,8 procent. Torsdagen den 31 december var veckans sista handelspass. De amerikanska aktiebörserna håller stängt på lördagen.",
    "Det som har förändrats sedan stängningen är läget kring Iran. Reuters rapporterade på lördagen att USA och Israel genomfört nya angrepp mot landet. Torsdagens Brentpris ger en jämförelsepunkt inför nästa handelspass, men säger inget om marknadens reaktion på helgens händelser."
  ],
  sections: [
    {
      heading: "Nasdaq föll mer än Dow under nyårsveckan",
      paragraphs: [
        "Dow Jones Industrial Average backade 2,0 procent, mot 2,2 procent för S&P 500 och 2,8 procent för Nasdaq Composite, enligt Associated Press. Det är förändringen för hela den förkortade veckan till och med torsdagens stängning, inte siffrorna för en enskild handelsdag.",
        "Veckan blev därmed en omsvängning från julveckan, då S&P 500 steg. Att indexet trots nedgången slutade 2026 på plus är en annan jämförelse: den gäller hela året."
      ]
    },
    {
      heading: "Torsdagens Brentpris är inte ett helgutfall",
      paragraphs: [
        "Brentterminerna steg 7,1 procent till 90,33 dollar per fat på torsdagen, enligt Reuters. De ordinarie marknaderna för de stora oljeriktmärkena var stängda när de nya angreppen rapporterades. Därför går det inte att jämföra en eventuell helgindikering direkt med torsdagens börsnotering.",
        "När handeln återupptas är en konkret fråga om det kommer bekräftade besked om störningar i oljeleveranserna. Högre energikostnader kan påverka både företagens marginaler och inflationsbilden, men hur priserna faktiskt reagerar är ännu inte känt."
      ]
    },
    {
      heading: "Fed-protokollet ger bakgrund inför jobbrapporten",
      paragraphs: [
        "Protokollet som publicerades i onsdags visade att nästan alla deltagare vid Feds decembermöte bedömde att fler höjningar sannolikt skulle vara lämpliga i deras huvudscenarier. Det var en bedömning från mötet, inte ett nytt beslut eller en tidtabell.",
        "NYSE:s ordinarie handel återupptas måndagen den 4 januari klockan 15.30 svensk tid. Därefter kommer två olika arbetsmarknadsbesked: antalet lediga jobb för november tisdagen den 5 januari klockan 16.00 och den bredare jobbrapporten för december fredagen den 8 januari klockan 14.30, enligt Bureau of Labor Statistics."
      ]
    }
  ],
  sources: [
    {
      text: "NYSE – handelskalender och ordinarie handelstider",
      href: "https://www.nyse.com/trade/hours-calendars"
    },
    {
      text: "Federal Reserve – protokollet från räntemötet den 8–9 december 2026",
      href: "https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm?20261230190000="
    },
    {
      text: "Bureau of Labor Statistics – publiceringskalender för januari 2027",
      href: "https://www.bls.gov/schedule/2027/01_sched_list.htm"
    },
    {
      text: "Associated Press via ABC News – veckoutfall för de amerikanska börsindexen till den 31 december",
      href: "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-thursday-12312026-139288967"
    },
    {
      text: "Reuters – oljemarknaden efter de förnyade angreppen mot Iran och torsdagens Brentnotering",
      href: "https://www.reuters.com/business/energy/renewed-attacks-iran-put-fresh-upward-pressure-oil-prices-2027-01-02/"
    }
  ]
};
