import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — Veckan som gått — 5 december 2026.
 * Editorial research cutoff: 2026-12-05T13:59:51+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.bls.gov/news.release/empsit.nr0.htm
 * P0_SOURCE[primary]: https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm
 * P0_SOURCE[primary]: https://investor.salesforce.com/news/news-details/2026/Salesforce-Delivers-Record-Third-Quarter-Fiscal-2027-Results/
 * P0_SOURCE[primary]: https://investor.marvell.com/_assets/_f8f97fd21c26b38792bb59ba5eabada4/marvell/news/2026-12-01_Marvell_Technology_Inc_Reports_Third_Quarter_of_1045.pdf
 * P0_SOURCE[secondary]: https://apnews.com/article/stocks-dow-nasdaq-wall-street-3bc4ddd96bd53fd0f3b81dafae86ad06
 */
export const USA_I_FOKUS_5_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-5-december-2026",
  slug: "usa-i-fokus-5-december-2026-jobbrapport-ai-wall-street",
  title: "Veckan som gått: Svag jobbrapport och AI-oro pressade Wall Street",
  summary:
    "USA:s sysselsättning minskade med 6 000 jobb i november och arbetslösheten var 4,0 procent. Fredagens AI-ledda nedgång raderade nästan veckans uppgång inför Federal Reserves möte.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-05T13:59:52+01:00",
  url: "/news/usa-i-fokus-5-december-2026-jobbrapport-ai-wall-street",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-05.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-05.png",
  imageAlt: "USA i fokus 2026-12-05 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "Wall Street veckan: Svag jobbrapport och AI-oro",
  seoDescription:
    "USA i fokus 5 december: 6 000 jobb försvann i november, Nasdaq föll 2,4 procent på fredagen och Fed-mötet 8–9 december blir nästa test.",
  seoKeywords: [
    "Wall Street veckan",
    "USA jobbrapport november 2026",
    "Nasdaq AI aktier",
    "Federal Reserve december 2026",
    "Salesforce rapport",
    "Marvell rapport",
    "Veckan som gått"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Veckan som gått",
      "Wall Street",
      "arbetsmarknad",
      "AI-aktier",
      "Federal Reserve",
      "företagsrapporter"
    ],
    companies: ["Nvidia", "Salesforce", "Marvell Technology"],
    tickers: ["NVDA", "CRM", "MRVL"],
    relatedNewsSlugs: [
      "usa-i-fokus-4-december-2026-nasdaq-salesforce-jobbrapport",
      "usa-i-fokus-2-december-2026-marvell-jolts-nasdaq",
      "usa-i-fokus-1-december-2026-rubrik-ai-jolts-marvell"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Den amerikanska kontantmarknaden är stängd på lördagen. Veckosvepet utgår därför från fredagens verifierade stängning och de besked som kom före artikelns cutoff.",
    "Veckans viktigaste nya svar kom från arbetsmarknaden. Antalet löneanställda utanför jordbrukssektorn minskade med 6 000 i november, medan arbetslösheten var 4,0 procent.",
    "Samtidigt föll AI- och teknikaktier kraftigt på fredagen. Nasdaq Composite tappade 2,4 procent och S&P 500 föll 1,5 procent, vilket nästan raderade de breda indexens uppgångar tidigare under veckan."
  ],
  sections: [
    {
      heading: "Jobbrapporten gav ett tydligt svar",
      paragraphs: [
        "U.S. Bureau of Labor Statistics rapporterade att sysselsättningen utanför jordbrukssektorn var i stort sett oförändrad i november, med en minskning på 6 000 jobb. Det följde efter en genomsnittlig månadsökning på 67 000 under de föregående tolv månaderna.",
        "Arbetslösheten var 4,0 procent och antalet arbetslösa 6,9 miljoner. Ett år tidigare var arbetslösheten 4,5 procent och antalet arbetslösa 7,8 miljoner.",
        "Arbetskraftsdeltagandet förändrades lite och låg på 61,8 procent. Inom sjukvården ökade sysselsättningen med 17 000 och inom tillverkningsindustrin med 13 000, men BLS bedömde att samtliga större branscher visade små eller inga förändringar under månaden."
      ]
    },
    {
      heading: "Fredagens teknikfall raderade veckans försprång",
      paragraphs: [
        "På fredagen föll S&P 500 med 1,5 procent till 7 297,07. Dow Jones tappade 0,8 procent till 50 760,79 och Nasdaq Composite sjönk 2,4 procent till 24 186,78, enligt Associated Press.",
        "För hela veckan slutade S&P 500 och Dow marginellt lägre, båda med mindre än 0,1 procent. Nasdaq steg 0,2 procent och Russell 2000 ökade 0,8 procent.",
        "Associated Press beskrev Nvidia som den största negativa indexvikten och kopplade teknikpressen till förnyade frågor om avkastningen på stora investeringar i AI-chip och datacenter. Det är marknadskontext, inte ett bevis för en enda orsak bakom varje kursrörelse."
      ]
    },
    {
      heading: "Rapportveckan gav både rekord och motvikter",
      paragraphs: [
        "Marvell redovisade rekordintäkter på 3,155 miljarder dollar i sitt tredje kvartal, 52 procent mer än året före. Den justerade bruttomarginalen var 58,4 procent och den justerade vinsten per aktie 1,11 dollar.",
        "Salesforce nådde också rekordintäkter. Omsättningen steg 13 procent till 11,63 miljarder dollar och den justerade rörelsemarginalen var 36,4 procent. Samtidigt föll det operativa kassaflödet 29 procent till 1,6 miljarder dollar.",
        "Båda rapporterna behandlades utförligt tidigare i veckan. I veckobilden är deras gemensamma signal viktigast: hög AI- och molnrelaterad tillväxt räckte inte för att undanröja marknadens frågor om kassaflöde, finansiering och avkastning på stora investeringar."
      ]
    },
    {
      heading: "Vad förändrades jämfört med fredagens förhandel?",
      paragraphs: [
        "Före fredagens öppning var jobbrapporten fortfarande en öppen fråga och Nasdaq 100-terminen föll mer än 2 procent. Efter stängning vet vi att sysselsättningen minskade med 6 000 jobb och att den teknikledda svagheten höll i sig genom den ordinarie handeln.",
        "Det innebär att veckans huvudberättelse skiftade från väntan på data till en kombination av svagare jobbskapande och fortsatt press på AI-relaterade aktier. De breda indexen avslutade ändå veckan nära oförändrade nivåer, medan småbolagsindexet Russell 2000 steg.",
        "Helgens stängda kontantmarknad gör att inga nya kursrörelser eller terminsnivåer tillskrivs lördagen. Nästa verifierade marknadsreaktion kommer först när handeln återupptas."
      ]
    },
    {
      heading: "Fed-mötet blir nästa stora kontrollpunkt",
      paragraphs: [
        "Federal Reserve håller årets sista ordinarie FOMC-möte den 8–9 december. Mötet är markerat som ett möte med nya ekonomiska prognoser.",
        "Jobbrapporten ger beslutsfattarna en svagare sysselsättningssignal inför mötet, men artikeln föregriper varken räntebeslut, prognoser eller marknadsreaktion. De beskeden finns först när Federal Reserve publicerar dem.",
        "Efter veckans stora teknikfall blir samspelet mellan Fed-beskedet, räntorna och AI-sektorns riskaptit nästa centrala test för Wall Street."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Bureau of Labor Statistics: officiell Employment Situation för november 2026 med sysselsättning, arbetslöshet, deltagande och branschutfall",
      href: "https://www.bls.gov/news.release/empsit.nr0.htm"
    },
    {
      text: "Federal Reserve: officiell FOMC-kalender som bekräftar mötet den 8–9 december 2026 och nya ekonomiska prognoser",
      href: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
    },
    {
      text: "Salesforce Investor Relations: officiell Q3 FY2027-rapport med omsättning, marginaler och kassaflöde",
      href: "https://investor.salesforce.com/news/news-details/2026/Salesforce-Delivers-Record-Third-Quarter-Fiscal-2027-Results/"
    },
    {
      text: "Marvell Investor Relations: officiell Q3 FY2027-rapport med rekordintäkter, marginal och resultat per aktie",
      href: "https://investor.marvell.com/_assets/_f8f97fd21c26b38792bb59ba5eabada4/marvell/news/2026-12-01_Marvell_Technology_Inc_Reports_Third_Quarter_of_1045.pdf"
    },
    {
      text: "Associated Press: verifierade slutnivåer och dags- samt veckoförändringar för USA:s större aktieindex den 4 december 2026",
      href: "https://apnews.com/article/stocks-dow-nasdaq-wall-street-3bc4ddd96bd53fd0f3b81dafae86ad06"
    }
  ]
};
