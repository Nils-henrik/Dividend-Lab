import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — Veckan som kommer — 13 december 2026.
 * Editorial research cutoff: 2026-12-13T14:04:06+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/
 * P0_SOURCE[primary]: https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/news_release/ppi.htm
 * P0_SOURCE[primary]: https://www.census.gov/retail/release_schedule.html
 * P0_SOURCE[secondary]: https://www.reuters.com/business/wall-st-week-ahead-investors-seek-balm-tech-earnings-after-rocky-week-2026-12-11/
 */
export const USA_I_FOKUS_13_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-13-december-2026",
  slug: "usa-i-fokus-13-december-2026-oracle-micron-ppi-detaljhandel",
  title: "Veckan som kommer: Oracle och Micron testar AI-handeln",
  summary:
    "Oracle och Micron står i centrum för en USA-vecka där producentpriser och detaljhandel ger nya besked om inflation och konsumentefterfrågan.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-13T14:04:07+01:00",
  url: "/news/usa-i-fokus-13-december-2026-oracle-micron-ppi-detaljhandel",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-13.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-13.png",
  imageAlt: "USA i fokus 2026-12-13 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "Wall Street veckan: Oracle, Micron och USA-data",
  seoDescription:
    "Veckan som kommer på Wall Street: Oracle och Micron rapporterar medan USA publicerar producentpriser och detaljhandel för november.",
  seoKeywords: [
    "Wall Street veckan",
    "Oracle rapport 2026",
    "Micron rapport 2026",
    "USA producentpriser november 2026",
    "USA detaljhandel november 2026",
    "AI-aktier",
    "halvledare"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Veckan som kommer",
      "Wall Street",
      "företagsrapporter",
      "AI-infrastruktur",
      "halvledare",
      "producentpriser",
      "detaljhandel",
      "inflation",
      "konsument"
    ],
    companies: ["Oracle", "Micron Technology", "Nike", "General Mills", "Lennar"],
    tickers: ["ORCL", "MU", "NKE", "GIS", "LEN"],
    relatedNewsSlugs: [
      "usa-i-fokus-12-december-2026-fed-kpi-ai-broadcom",
      "usa-i-fokus-9-december-2026-fed-synopsys-gamestop",
      "usa-i-fokus-8-december-2026-ai-toll-brothers-fed"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Den amerikanska kontantmarknaden är stängd på söndagen. Den här artikeln blickar därför fram mot verifierade händelser under den kommande veckan utan att föregripa resultat eller marknadsreaktioner.",
    "Efter förra veckans omvärdering av AI-exponering blir Oracle på måndagen och Micron på torsdagen två tydliga kontrollpunkter för efterfrågan på molnkapacitet, datacenter och minne.",
    "Mellan rapporterna publiceras producentpriser för november på tisdagen och detaljhandel för november på onsdagen. Tillsammans ger de ett nytt faktaunderlag om kostnadstryck och amerikansk konsumtion efter förra veckans Fed-besked och KPI-utfall."
  ],
  sections: [
    {
      heading: "Oracle öppnar rapportveckan efter måndagens stängning",
      paragraphs: [
        "Oracle publicerar resultat för andra kvartalet i räkenskapsåret 2027 efter den amerikanska marknadens stängning måndagen den 14 december. Bolagets konferenssamtal är planerat till klockan 16.00 Central Time, vilket motsvarar 23.00 i Stockholm.",
        "För Wall Street blir rapporten en tidig kontrollpunkt för hur efterfrågan på moln- och datacenterkapacitet utvecklas. Omsättning, lönsamhet, investeringar och ledningens utsikter ska bedömas först när bolaget har publicerat dem.",
        "Oracle kommer direkt efter en vecka där finansieringen och värderingen av stora AI-investeringar stod i centrum. Därför väger rapportens verifierade siffror tyngre än förhandsantaganden om hur aktien eller sektorn ska reagera."
      ]
    },
    {
      heading: "Producentpriser på tisdag blir nästa inflationspunkt",
      paragraphs: [
        "Bureau of Labor Statistics publicerar producentprisindex för november tisdagen den 15 december klockan 08.30 Eastern Time, motsvarande 14.30 i Stockholm.",
        "Rapporten visar prisutvecklingen tidigare i produktionskedjan och kompletterar förra veckans konsumentprisdata. Det faktiska månads- och årsutfallet, liksom utvecklingen exklusive volatila komponenter, ska verifieras när publiceringen är gjord.",
        "Artikeln använder inga prognoser som utfall. Marknadens reaktion på producentpriser, räntor eller dollar ligger efter dagens redaktionella cutoff och föregrips inte."
      ]
    },
    {
      heading: "Detaljhandeln mäter konsumenten på onsdag",
      paragraphs: [
        "U.S. Census Bureau publicerar sin preliminära detaljhandelsrapport för november onsdagen den 16 december klockan 08.30 Eastern Time, också 14.30 i Stockholm.",
        "Rapporten blir veckans tydligaste breda temperaturmätare på varuefterfrågan. Total försäljning, viktiga undergrupper och eventuella revideringar behöver läsas tillsammans innan slutsatser dras om konsumentens styrka.",
        "Utfallet kommer efter artikelns cutoff. Inga försäljningssiffror eller marknadsreaktioner presenteras därför som kända i förväg."
      ]
    },
    {
      heading: "Micron avslutar teknikveckans stora rapporttest",
      paragraphs: [
        "Micron Technology håller sitt resultat- och konferenssamtal för första kvartalet torsdagen den 17 december klockan 14.30 Mountain Time, motsvarande 22.30 i Stockholm. Reuters veckokalender placerar bolagets kvartalsrapport på torsdagen.",
        "Rapporten är relevant för både halvledare och AI-infrastruktur. Omsättning, bruttomarginal, orderläge, investeringar och guidning är de konkreta datapunkter som ska verifieras när bolaget har rapporterat.",
        "Förra veckans öppna fråga var om fredagens halvledarrekyl kunde hålla. Microns rapport ger senare i veckan ett nytt fundamentalt underlag, men svaret kan inte fastställas innan siffrorna och handeln faktiskt finns."
      ]
    },
    {
      heading: "Rapportsvepet breddar bilden utanför teknik",
      paragraphs: [
        "Reuters veckogenomgång pekar även ut Nike, General Mills och Lennar som rapportbolag under veckan. De ger kompletterande signaler från konsumentvaror, livsmedel och bostadsmarknad.",
        "De bolagen konkurrerar om utrymmet med veckans makrodata, men utan publicerade resultat finns ännu inga verifierade siffror att rangordna. Eventuella överraskningar, guidningsförändringar och kursreaktioner hör till kommande uppföljning.",
        "Veckans ordning är därmed tydlig: Oracle efter måndagens stängning, producentpriser tisdag, detaljhandel onsdag och Micron torsdag. Först efter respektive publicering kan utfallet jämföras med tidigare förväntningar."
      ]
    }
  ],
  sources: [
    {
      text: "Oracle: officiellt besked om resultat för andra kvartalet i räkenskapsåret 2027 efter stängning den 14 december och konferenssamtal klockan 16.00 Central Time",
      href: "https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/"
    },
    {
      text: "Micron Technology: officiellt besked om resultat- och konferenssamtal för första kvartalet den 17 december klockan 14.30 Mountain Time",
      href: "https://investors.micron.com/news/press-release/2026/Micron-Technology-to-Report-Fiscal-First-Quarter-Results-on-December-17-2026/"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell publiceringskalender för producentprisindex i december 2026",
      href: "https://www.bls.gov/schedule/news_release/ppi.htm"
    },
    {
      text: "U.S. Census Bureau: officiell publiceringskalender för detaljhandelsrapporten för november 2026",
      href: "https://www.census.gov/retail/release_schedule.html"
    },
    {
      text: "Reuters: verifierad veckogenomgång av Oracle, Micron och övriga centrala USA-rapporter och makrohändelser inför veckan som börjar den 14 december 2026",
      href: "https://www.reuters.com/business/wall-st-week-ahead-investors-seek-balm-tech-earnings-after-rocky-week-2026-12-11/"
    }
  ]
};
