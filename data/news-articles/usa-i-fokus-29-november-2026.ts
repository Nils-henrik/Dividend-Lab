import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 29 november 2026.
 * Editorial research cutoff: 2026-11-29T13:59:18+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/2026/
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-december.htm
 * P0_SOURCE[primary]: https://investor.salesforce.com/news/news-details/2026/Salesforce-Announces-Date-of-Third-Quarter-Fiscal-2027-Earnings-Release-and-Webcast/default.aspx
 * P0_SOURCE[primary]: https://investor.marvell.com/
 * P0_SOURCE[secondary]: https://www.reuters.com/business/wall-st-week-ahead-sliding-stock-market-confronts-jobs-data-rate-view-next-tests-2026-11-27/
 * P0_SOURCE[secondary]: https://www.reuters.com/business/energy/opec-set-keep-oil-output-unchanged-iran-war-capacity-rifts-persist-2026-11-29/
 */
export const USA_I_FOKUS_29_NOVEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-29-november-2026",
  slug: "usa-i-fokus-29-november-2026-jobbdata-salesforce-marvell",
  title: "USA i fokus: Veckan som kommer – jobbdata och AI-rapporter testar Wall Street",
  summary:
    "Wall Street går in i en full handelsvecka där JOLTS och fredagens jobbrapport leder makroagendan. Salesforce och Marvell rapporterar samtidigt som dagens OPEC+-möte kan påverka oljan inför måndagens öppning.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-11-29T13:59:19+01:00",
  url: "/news/usa-i-fokus-29-november-2026-jobbdata-salesforce-marvell",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-11-29.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-11-29.png",
  imageAlt: "USA i fokus 2026-11-29 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "Wall Street veckan: jobbdata, Salesforce och Marvell",
  seoDescription:
    "USA i fokus 29 november: JOLTS och jobbrapporten leder veckan, medan Salesforce och Marvell rapporterar inför Fed-mötet.",
  seoKeywords: [
    "Wall Street veckan",
    "USA jobbrapport november 2026",
    "JOLTS december 2026",
    "Salesforce rapport",
    "Marvell rapport",
    "Federal Reserve december 2026",
    "OPEC plus möte"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Veckan som kommer",
      "Wall Street",
      "arbetsmarknad",
      "Federal Reserve",
      "AI-aktier",
      "företagsrapporter",
      "olja"
    ],
    companies: ["Salesforce", "Marvell Technology"],
    tickers: ["CRM", "MRVL"],
    relatedNewsSlugs: [
      "usa-i-fokus-28-november-2026-veckan-nasdaq-ai-handelsunderskott",
      "usa-i-fokus-27-november-2026-nasdaq-olja-black-friday",
      "usa-i-fokus-26-november-2026-pce-bnp-thanksgiving"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA:s kontantmarknad är stängd i dag, söndag. Efter fredagens teknikledda återhämtning går Wall Street in i en full handelsvecka där arbetsmarknaden, ränteläget och två stora teknikrapporter ger nästa verifierbara besked.",
    "Veckans huvudpunkt är Employment Situation för november på fredag. Före den kommer JOLTS för oktober på tisdag, vilket gör arbetsmarknaden till den tydligaste länken mellan den senaste veckans börsrekyl och Federal Reserves möte den 8–9 december.",
    "På bolagssidan rapporterar Marvell på tisdag och Salesforce på onsdag. Båda beskeden kommer efter respektive börsstängning och inget rapportutfall eller någon marknadsreaktion föregrips."
  ],
  sections: [
    {
      heading: "Arbetsmarknaden blir veckans första stora test",
      paragraphs: [
        "U.S. Bureau of Labor Statistics publicerar JOLTS för oktober tisdagen den 1 december klockan 10.00 amerikansk östkusttid. Serien visar bland annat antalet lediga jobb, nyanställningar och avslutade anställningar.",
        "Fredagen den 4 december klockan 08.30 ET följer Employment Situation för november. Reuters uppger att ekonomer i en LSEG-enkät räknar med 90 000 nya jobb utanför jordbruket och en arbetslöshet på 4,1 procent.",
        "Förväntningarna är marknadskonsensus, inte utfall. Den redaktionella kontrollpunkten blir därför avvikelsen i sysselsättning, arbetslöshet och löneutveckling när BLS faktiskt publicerar rapporten."
      ]
    },
    {
      heading: "Jobbsiffrorna leder direkt in mot Fed",
      paragraphs: [
        "Federal Reserve håller sitt nästa penningpolitiska möte den 8–9 december. Beskedet kommer klockan 14.00 ET den 9 december och följs av presskonferens klockan 14.30 ET.",
        "Reuters beskriver fredagens jobbrapport som den viktigaste datapunkten inför mötet. Efter den senaste veckans stora svängningar i AI-aktier blir räntetolkningen central eftersom en starkare arbetsmarknad kan påverka synen på hur stram penningpolitiken behöver vara.",
        "Artikeln drar ingen slutsats om kommande räntebeslut. Veckans verifierbara fråga är i stället om arbetsmarknadsdata förändrar den bild som marknaden tar med sig in i Fed-veckan."
      ]
    },
    {
      heading: "Marvell och Salesforce sätter AI-investeringarna på prov",
      paragraphs: [
        "Marvell Technology håller sin rapportgenomgång för tredje kvartalet i räkenskapsåret 2027 tisdagen den 1 december klockan 13.30 Stillahavstid, efter Wall Streets stängning.",
        "Salesforce publicerar resultat för tredje kvartalet i räkenskapsåret 2027 efter stängning onsdagen den 2 december. Bolagets genomgång börjar klockan 17.00 ET.",
        "För Marvell blir efterfrågan på datacenter- och AI-infrastruktur en viktig kontrollpunkt. För Salesforce ligger fokus på omsättning, marginal, kassaflöde och utsikter för bolagets AI- och mjukvaruaffär. Siffror och marknadsreaktioner tas först när de är publicerade och verifierade."
      ]
    },
    {
      heading: "OPEC+ kan sätta tonen för oljan före måndagens öppning",
      paragraphs: [
        "OPEC+ har en serie virtuella möten som enligt Reuters ska börja klockan 13.00 GMT i dag, motsvarande 14.00 svensk tid. Samtalen gäller bland annat produktionsmålen inför 2027.",
        "Reuters rapporterade före mötet att gruppen lutade åt oförändrade produktionsmål under första kvartalet 2027. Det är en uppgift om diskussionsläget, inte ett fattat beslut.",
        "Vid artikelns cutoff fanns inget verifierat slutligt mötesutfall i de använda källorna. Ett eventuellt besked och oljeprisets reaktion hör därför till det som ska följas inför måndagens amerikanska öppning."
      ]
    },
    {
      heading: "Detta följer Wall Street efter cutoff",
      paragraphs: [
        "Måndagen blir första fulla USA-sessionen efter Thanksgiving-veckan. Marknaden får då prissätta eventuella nya OPEC+-besked och positionera sig inför tisdagens JOLTS och Marvells rapport.",
        "Onsdagens Salesforce-rapport blir nästa stora bolagstest, medan fredagens jobbrapport avslutar veckan och ger den sista stora arbetsmarknadssignalen före Fed-mötet.",
        "Den röda tråden är därför tydlig: fredagens AI-ledda rekyl följs nu av faktiska datapunkter om jobb, räntor och företagens efterfrågan. Utfallet avgör om förra veckans berättelse får stöd eller behöver omprövas."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Bureau of Labor Statistics: officiell kalender med JOLTS den 1 december och Employment Situation den 4 december 2026",
      href: "https://www.bls.gov/schedule/2026/"
    },
    {
      text: "Federal Reserve: officiell decemberkalender med FOMC-möte den 8–9 december och besked den 9 december 2026",
      href: "https://www.federalreserve.gov/newsevents/2026-december.htm"
    },
    {
      text: "Salesforce Investor Relations: officiellt besked om Q3 FY2027 efter stängning den 2 december och genomgång klockan 17.00 ET",
      href: "https://investor.salesforce.com/news/news-details/2026/Salesforce-Announces-Date-of-Third-Quarter-Fiscal-2027-Earnings-Release-and-Webcast/default.aspx"
    },
    {
      text: "Marvell Investor Relations: officiell kalender för Q3 FY2027-genomgång den 1 december klockan 13.30 PT",
      href: "https://investor.marvell.com/"
    },
    {
      text: "Reuters: vecka-framåt-analys med jobbkonsensus, Fed-kontext och tekniksektorns viktigaste rapporter",
      href: "https://www.reuters.com/business/wall-st-week-ahead-sliding-stock-market-confronts-jobs-data-rate-view-next-tests-2026-11-27/"
    },
    {
      text: "Reuters: förhandsrapport om OPEC+-mötet den 29 november, starttid och diskussionen om produktionsmål för första kvartalet 2027",
      href: "https://www.reuters.com/business/energy/opec-set-keep-oil-output-unchanged-iran-war-capacity-rifts-persist-2026-11-29/"
    }
  ]
};
