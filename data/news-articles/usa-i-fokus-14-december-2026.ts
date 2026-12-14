import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 14 december 2026.
 * Editorial research cutoff: 2026-12-14T14:00:07+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[secondary]: https://www.reuters.com/world/china/global-markets-global-markets-2026-12-14/
 * P0_SOURCE[secondary]: https://www.reuters.com/commentary/reuters-open-interest/global-markets-view-usa-2026-12-14/
 * P0_SOURCE[primary]: https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/2026/12_sched_list.htm
 * P0_SOURCE[primary]: https://www.census.gov/retail/release_schedule.html
 */
export const USA_I_FOKUS_14_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-14-december-2026",
  slug: "usa-i-fokus-14-december-2026-oracle-ai-g20-producentpriser",
  title: "Wall Street inför öppning: Oracle blir dagens stora AI-test",
  summary:
    "Riskaptiten förbättrades inför USA-öppningen, men Oracle-rapporten efter stängning blir dagens viktigaste test för AI-investeringar och finansiering. G20-mötet och tisdagens producentpriser ligger också i fokus.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-14T14:00:08+01:00",
  url: "/news/usa-i-fokus-14-december-2026-oracle-ai-g20-producentpriser",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-14.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-14.png",
  imageAlt: "USA i fokus 2026-12-14 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "Wall Street i dag: Oracle, AI och G20 i fokus",
  seoDescription:
    "USA inför öppning den 14 december 2026: Oracle rapporterar efter stängning, riskaptiten stärks och marknaden blickar mot G20 och producentpriser.",
  seoKeywords: [
    "Wall Street idag",
    "Oracle rapport 2026",
    "Oracle AI investeringar",
    "USA börsöppning",
    "G20 Miami 2026",
    "producentpriser USA",
    "Micron rapport 2026"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "AI-infrastruktur",
      "molntjänster",
      "företagsrapporter",
      "producentpriser",
      "detaljhandel",
      "Federal Reserve",
      "handelspolitik"
    ],
    companies: ["Oracle", "Micron Technology", "Nvidia"],
    tickers: ["ORCL", "MU", "NVDA"],
    relatedNewsSlugs: [
      "usa-i-fokus-13-december-2026-oracle-micron-ppi-detaljhandel",
      "usa-i-fokus-12-december-2026-fed-kpi-ai-broadcom",
      "usa-i-fokus-9-december-2026-fed-synopsys-gamestop"
    ]
  },
  showDisclaimer: true,
  intro: [
    "S&P 500-terminerna steg 0,55 procent och Nasdaq-terminerna 0,4 procent inför måndagens öppning och förlängde fredagens återhämtning. Reuters beskrev lägre oljepriser och att kongressen undvikit en nedstängning åtminstone till mars som delar av den förbättrade riskbilden.",
    "Dagens tydligaste bolagskatalysator kommer först efter stängning. Oracle publicerar sitt andra kvartal i räkenskapsåret 2027, och rapporten blir ett konkret test av gårdagens öppna fråga om efterfrågan, finansieringen och kassaflödet bakom de stora AI-investeringarna.",
    "Samtidigt inleds G20-mötet i Miami. På tisdag väntar president Donald Trump och Kinas president Xi Jinping mötas, medan USA:s producentprisindex för november publiceras före tisdagens börsöppning."
  ],
  sections: [
    {
      heading: "Riskaptiten förbättrades efter fredagens teknikrekyl",
      paragraphs: [
        "Reuters beskrev starten på veckan som relativt positiv, med en fortsättning på fredagens uppgång. Den omedelbara bilden inför USA-öppningen var därmed bättre än under stora delar av förra veckan, då oro kring värdering och finansiering av AI-investeringar pressade teknikaktier.",
        "Lägre oljepriser gav lättnad efter den föregående veckans kraftiga rörelser, och risken för en omedelbar amerikansk statsnedstängning minskade när kongressen säkrade finansiering åtminstone till mars.",
        "Det är en förändring i riskaptit, inte ett svar på de fundamentala AI-frågorna. De första nya bolagssiffrorna kommer från Oracle efter dagens stängning."
      ]
    },
    {
      heading: "Oracle rapporterar efter stängning",
      paragraphs: [
        "Oracle publicerar resultat för andra kvartalet i räkenskapsåret 2027 efter den amerikanska marknadens stängning måndagen den 14 december. Bolagets konferenssamtal börjar klockan 16.00 Central Time, motsvarande 23.00 i Stockholm.",
        "Reuters uppgav inför rapporten att Oracle-aktien hade fallit 60 procent sedan juni och nått sin lägsta nivå på tre och ett halvt år under förra veckan. Samtidigt lyfte Reuters fram bolagets stora satsningar på AI-datacenter, höga skuldbörda och stigande finansieringskostnader.",
        "Omsättning, molntillväxt, investeringar, kassaflöde och ledningens utsikter blir därför de viktigaste verifierbara datapunkterna. Inga rapportsiffror eller kursreaktioner är kända vid artikelns cutoff och de föregrips inte."
      ]
    },
    {
      heading: "G20 och handelspolitiken går parallellt med rapporten",
      paragraphs: [
        "G20-mötet inleds i Miami på måndagen. Reuters pekade särskilt ut det planerade mötet mellan USA:s president Donald Trump och Kinas president Xi Jinping på tisdagen som en kontrollpunkt för den bilaterala handelsvapenvilan, som löper mot sitt nuvarande slut i januari.",
        "För tekniksektorn är handelspolitiken relevant genom exportregler och tillgången till avancerade chip. USA:s handelsminister Howard Lutnick ska enligt Reuters senare i veckan vittna inför kongressen om chiprestriktioner kopplade till Nvidia.",
        "Eventuella besked från G20, mötet mellan Trump och Xi eller kongressförhöret inträffar efter cutoff. Artikeln tillskriver därför inte marknaden något framtida politiskt utfall."
      ]
    },
    {
      heading: "Producentpriser blir tisdagens nästa inflationsbesked",
      paragraphs: [
        "Bureau of Labor Statistics publicerar producentprisindex för november tisdagen den 15 december klockan 08.30 Eastern Time, vilket motsvarar 14.30 i Stockholm.",
        "Rapporten kompletterar förra veckans konsumentprisdata och blir nästa officiella underlag för hur pristrycket utvecklas tidigare i produktionskedjan. Månadsutfall, årstakt och underliggande komponenter behöver verifieras först när BLS har publicerat rapporten.",
        "Marknaden får därefter Census Bureaus preliminära detaljhandelsrapport för november onsdagen den 16 december klockan 08.30 Eastern Time, också 14.30 i Stockholm. Inga av dessa framtida utfall presenteras som kända."
      ]
    },
    {
      heading: "Micron väntar senare i veckans rapportsvep",
      paragraphs: [
        "Efter Oracle fortsätter rapportveckan med Micron på torsdagen. Minnestillverkaren blir nästa större test för halvledare och AI-infrastruktur, men dagens huvudfokus ligger på Oracle eftersom rapporten kommer redan efter måndagens stängning.",
        "Gårdagens USA i fokus pekade ut både Oracle och Micron. Den nya informationen i dag är att Oracle-katalysatorn nu ligger bara timmar bort, samtidigt som terminerna signalerar en positivare start efter fredagens rekyl.",
        "Först efter Oracle-rapporten går det att bedöma om de nya siffrorna förändrar förra veckans berättelse om AI-investeringarnas finansiering. Fram till dess är omsättning, marginaler, kassaflöde och guidning öppna frågor."
      ]
    }
  ],
  sources: [
    {
      text: "Reuters: färsk global marknadsrapport den 14 december 2026 med fasta USA-terminer, Oracle, Micron, Nvidia, G20 och oljepriser",
      href: "https://www.reuters.com/world/china/global-markets-global-markets-2026-12-14/"
    },
    {
      text: "Reuters: marknadsläget inför USA-öppningen den 14 december 2026 med Oracle, G20, olja, handelspolitik och veckans amerikanska katalysatorer",
      href: "https://www.reuters.com/commentary/reuters-open-interest/global-markets-view-usa-2026-12-14/"
    },
    {
      text: "Oracle: officiellt besked om rapporten för andra kvartalet i räkenskapsåret 2027 efter stängning den 14 december och konferenssamtal klockan 16.00 Central Time",
      href: "https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell decemberkalender med producentprisindex för november den 15 december klockan 08.30 Eastern Time",
      href: "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    },
    {
      text: "U.S. Census Bureau: officiell publiceringskalender för preliminär detaljhandel i november den 16 december klockan 08.30",
      href: "https://www.census.gov/retail/release_schedule.html"
    }
  ]
};
