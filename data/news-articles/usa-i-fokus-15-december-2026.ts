import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 15 december 2026.
 * Editorial research cutoff: 2026-12-15T14:04:41+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://investor.oracle.com/investor-news/news-details/2026/Oracle-announces-Strong-Q2-Results-beating-revenue-guidance-by-nearly-1-billion/
 * P0_SOURCE[primary]: https://www.bls.gov/ppi/
 * P0_SOURCE[primary]: https://heico.com/2026/12/01/heico-corporation-announces-regular-quarterly-conference-call-10/
 * P0_SOURCE[secondary]: https://www.reuters.com/business/wall-st-futures-rebound-oracle-results-ease-ai-nervousness-2026-12-15/
 */
export const USA_I_FOKUS_15_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-15-december-2026",
  slug: "usa-i-fokus-15-december-2026-oracle-ai-ppi-terminer",
  title: "Oracle svarade på AI-frågan – terminer stiger inför PPI",
  summary:
    "Oracle ökade intäkterna 38 procent och säkrade nya molnkontrakt på 42 miljarder dollar. USA-terminerna steg inför producentprisindex, medan rapportens stora investeringar fortsatt sätter finansieringen i fokus.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-15T14:04:42+01:00",
  url: "/news/usa-i-fokus-15-december-2026-oracle-ai-ppi-terminer",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-15.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-15.png",
  imageAlt: "USA i fokus 2026-12-15 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "Oracle lyfter USA-terminer inför PPI",
  seoDescription:
    "USA inför öppning den 15 december 2026: Oracle redovisar stark molntillväxt och nya AI-kontrakt, medan Wall Street väntar på producentprisindex.",
  seoKeywords: [
    "Oracle rapport 2026",
    "Wall Street idag",
    "USA terminer",
    "Oracle cloud",
    "AI investeringar",
    "producentprisindex USA",
    "PPI november 2026"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "företagsrapporter",
      "AI-infrastruktur",
      "molntjänster",
      "producentpriser",
      "inflation",
      "Federal Reserve",
      "handelspolitik"
    ],
    companies: ["Oracle", "Alphabet", "Meta", "Micron Technology", "HEICO"],
    tickers: ["ORCL", "GOOGL", "META", "MU", "HEI"],
    relatedNewsSlugs: [
      "usa-i-fokus-14-december-2026-oracle-ai-g20-producentpriser",
      "usa-i-fokus-13-december-2026-oracle-micron-ppi-detaljhandel",
      "usa-i-fokus-12-december-2026-fed-kpi-ai-broadcom"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Gårdagens öppna fråga fick ett tydligt svar: Oracle redovisade snabb tillväxt i molninfrastrukturen, nya kontrakt på 42 miljarder dollar och en finansieringsplan som enligt bolaget täcker investeringscykeln till 2030.",
    "USA-terminerna steg inför tisdagens öppning. Klockan 07.17 Eastern Time var Dow-terminen upp 0,47 procent, S&P 500-terminen 0,56 procent och Nasdaq 100-terminen 0,63 procent, medan Oracle steg 2,6 procent i förhandeln.",
    "Nästa stora katalysator kommer efter artikelns cutoff: Bureau of Labor Statistics publicerar producentprisindex för november klockan 08.30 Eastern Time, motsvarande 14.30 i Stockholm."
  ],
  sections: [
    {
      heading: "Oracle ökade intäkterna till 22,1 miljarder dollar",
      paragraphs: [
        "Oracle redovisade intäkter på 22,1 miljarder dollar för andra kvartalet i räkenskapsåret 2027, en ökning med 38 procent från motsvarande period året före. Molnintäkterna steg 80 procent till 14,3 miljarder dollar.",
        "Infrastruktur som tjänst, IaaS, växte 146 procent till 10,0 miljarder dollar, medan molnapplikationer ökade 10 procent till 4,3 miljarder. GAAP-rörelseresultatet steg 57 procent till 7,4 miljarder dollar.",
        "GAAP-vinsten per aktie var 1,58 dollar och den justerade vinsten 2,04 dollar. Oracle uppgav att den justerade vinsten steg 33 procent när en engångsvinst i jämförelsekvartalet räknas bort."
      ]
    },
    {
      heading: "Kontraktsstocken växte – men kassaflödet var kraftigt negativt",
      paragraphs: [
        "Kvarvarande prestationsåtaganden, RPO, uppgick till 638 miljarder dollar, 115 miljarder mer än ett år tidigare. Under kvartalet tecknade Oracle nya molninfrastrukturkontrakt på sammanlagt 42 miljarder dollar med Google, Meta och andra kunder.",
        "Det operativa kassaflödet var 6,4 miljarder dollar, men det fria kassaflödet blev minus 24,4 miljarder dollar när datacenterkapacitet levererades tidigare och investeringar tidigarelagdes.",
        "Bolaget upprepade prognosen om investeringar på 90–95 miljarder dollar för hela räkenskapsåret 2027. Oracle räknar samtidigt med att skjuta upp cirka 110 miljarder dollar i direkta kontantutlägg genom kundförskott, kundfinansierad hårdvara och leverantörsfinansiering."
      ]
    },
    {
      heading: "Guidningen gav stöd åt AI-handeln",
      paragraphs: [
        "För tredje kvartalet guidar Oracle för en intäktsökning på 36–40 procent i dollar och en molntillväxt på 75–81 procent. Den justerade vinsten per aktie väntas bli 2,03–2,11 dollar.",
        "Oracle uppgav att bolaget är fullt finansierat för investeringscykeln från räkenskapsåret 2027 till 2030, bortsett från refinansiering av befintlig skuld. Bolaget siktar på positivt fritt kassaflöde under andra halvåret av räkenskapsåret 2028.",
        "Reuters beskrev rapporten som en lättnad för den pressade AI-handeln. I förhandeln steg även Micron och Broadcom 1,6 procent vardera, men rapportens negativa fria kassaflöde visar att investeringsbehovet fortfarande är en central riskpunkt."
      ]
    },
    {
      heading: "PPI klockan 14.30 kan snabbt ändra ränteläget",
      paragraphs: [
        "BLS publicerar producentprisindex för november klockan 08.30 Eastern Time, vilket motsvarar 14.30 i Stockholm. Vid artikelns cutoff var det senaste officiella utfallet fortfarande oktober: totalindex steg då 0,3 procent under månaden och 6,5 procent i årstakt.",
        "Novemberutfallet kommer efter cutoff och får därför inte beskrivas som känt. Marknaden kommer att väga månadsförändringen, årstakten och utvecklingen för varor och tjänster mot förra veckans konsumentprisdata och Feds stramare signaler.",
        "Fed-guvernören Michelle Bowman och New York Fed-chefen John Williams väntas också tala senare under dagen. Eventuella besked eller marknadsreaktioner från talen föregrips inte."
      ]
    },
    {
      heading: "Rapportsvepet går vidare med HEICO och Micron",
      paragraphs: [
        "HEICO har bekräftat att bolaget publicerar resultat för fjärde kvartalet, avslutat den 31 oktober 2026. Rapporten ger senare ett nytt datapunkt från flyg- och försvarsleverantörerna, men inga siffror fanns publicerade vid cutoff.",
        "Veckans nästa stora teknikrapport kommer från Micron på torsdagen. Efter Oracles besked blir Microns omsättning, marginaler, investeringar och guidning nästa kontrollpunkt för hur AI-efterfrågan slår igenom i halvledarkedjan.",
        "Tisdagens ordning är därmed tydlig: Oracle har besvarat gårdagens rapportfråga, terminerna visar en positiv initial reaktion och PPI avgör nästa makrosteg efter artikelns cutoff."
      ]
    }
  ],
  sources: [
    {
      text: "Oracle: officiell rapport för andra kvartalet i räkenskapsåret 2027 med intäkter, resultat, kassaflöde, kontraktsstock, finansiering, investeringar och guidning",
      href: "https://investor.oracle.com/investor-news/news-details/2026/Oracle-announces-Strong-Q2-Results-beating-revenue-guidance-by-nearly-1-billion/"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell PPI-sida med oktoberutfallet och publiceringstid för producentprisindex för november 2026",
      href: "https://www.bls.gov/ppi/"
    },
    {
      text: "HEICO: officiellt besked om kommande resultat för fjärde kvartalet avslutat den 31 oktober 2026",
      href: "https://heico.com/2026/12/01/heico-corporation-announces-regular-quarterly-conference-call-10/"
    },
    {
      text: "Reuters: färsk förmarknadsrapport den 15 december 2026 med USA-terminer, Oracle-reaktion, halvledare, PPI och dagens Fed-katalysatorer",
      href: "https://www.reuters.com/business/wall-st-futures-rebound-oracle-results-ease-ai-nervousness-2026-12-15/"
    }
  ]
};
