import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 18 december 2026.
 * Editorial research cutoff: 2026-12-18T14:01:48+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/
 * P0_SOURCE[primary]: https://investors.nike.com/news-events/press-releases/detail/581/nike-inc-reports-fiscal-2027-second-quarter-results
 * P0_SOURCE[primary]: https://www.dol.gov/sites/dolgov/files/OPA/newsreleases/ui-claims/20261879.pdf
 * P0_SOURCE[primary]: https://www.census.gov/construction/nrc/current/index.html
 * P0_SOURCE[secondary]: https://www.reuters.com/business/us-stock-futures-dip-chip-rally-pauses-micron-nike-slide-after-results-2026-12-18/
 */
export const USA_I_FOKUS_18_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-18-december-2026",
  slug: "usa-i-fokus-18-december-2026-micron-nike-bostadsstarter",
  title: "Micron slår rekord – men chiprallyt pausar inför öppning",
  summary:
    "Micron redovisar rekordintäkter och höjer ribban för nästa kvartal, men aktien faller i förhandeln. Nike tappar omsättning samtidigt som USA:s bostadsstarter försvagas.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-18T14:01:49+01:00",
  url: "/news/usa-i-fokus-18-december-2026-micron-nike-bostadsstarter",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-18.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-18.png",
  imageAlt: "USA i fokus 2026-12-18 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA inför öppning: Micron, Nike och bostadsstarter",
  seoDescription:
    "USA inför öppning 18 december 2026: Micron visar rekordresultat men faller i premarket, Nike tappar omsättning och bostadsbyggandet bromsar.",
  seoKeywords: [
    "Micron rapport 2027",
    "Nike rapport 2027",
    "Wall Street idag",
    "Nasdaq terminer",
    "USA bostadsstarter november 2026",
    "arbetslöshetsansökningar USA",
    "AI aktier"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "halvledare",
      "AI-infrastruktur",
      "bostadsmarknad",
      "arbetsmarknad",
      "företagsrapporter"
    ],
    companies: ["Micron Technology", "Nike", "Nvidia", "Intel", "Broadcom"],
    tickers: ["MU", "NKE", "NVDA", "INTC", "AVGO"],
    relatedNewsSlugs: [
      "usa-i-fokus-17-december-2026-jabil-lennar-micron-terminer",
      "usa-i-fokus-16-december-2026-ppi-ai-terminer-detaljhandel",
      "usa-i-fokus-15-december-2026-oracle-ai-ppi-terminer"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Gårdagens största öppna fråga har fått svar: Micron redovisade rekordintäkter och gav en högre prognos för nästa kvartal, men varnade samtidigt för motvind från exportrestriktioner och svagare efterfrågan i delar av marknaden.",
    "Den första marknadsreaktionen var negativ. Micron föll 5,3 procent i förhandeln och Nasdaq 100-terminen var ned 0,25 procent efter torsdagens kraftiga chiprally.",
    "Samtidigt visade nya myndighetsdata färre nya arbetslöshetsansökningar men tydligt svagare bostadsbyggande i november."
  ],
  sections: [
    {
      heading: "Micron satte nytt intäktsrekord",
      paragraphs: [
        "Micron redovisade intäkter på 63,61 miljarder dollar för första kvartalet i räkenskapsåret 2027, jämfört med 54,23 miljarder i föregående kvartal och 13,64 miljarder ett år tidigare.",
        "Rörelseresultatet uppgick till 52,76 miljarder dollar. Investeringarna i kapitalutgifter netto var 11,73 miljarder dollar och det justerade fria kassaflödet 36,52 miljarder dollar.",
        "För andra kvartalet guidar bolaget för intäkter på 68,0 miljarder dollar, plus eller minus 1,5 miljarder. Bruttomarginalen väntas bli cirka 87 procent och den justerade vinsten 43,50 dollar per aktie, plus eller minus 1 dollar."
      ]
    },
    {
      heading: "Stark rapport räckte inte för aktien",
      paragraphs: [
        "Micron föll 5,3 procent i förhandeln enligt Reuters. Marknaden vägde rekordresultatet mot bolagets varningar om amerikanska exportkontroller, svagare konsumentefterfrågan i Kina och striktare regler för datacenter.",
        "Även Intel och Broadcom handlades lägre i förhandeln. Det kom efter att Philadelphia halvledarindex hade stigit 8,6 procent på torsdagen och Nasdaq avslutat dagen 4 procent högre.",
        "Reaktionen visar en tydlig förändring mot gårdagen: den öppna rapportfrågan är besvarad med starka siffror, men investerarna kräver också uthållig efterfrågan och hanterbara regulatoriska risker."
      ]
    },
    {
      heading: "Nike tappade 11 procent i omsättning",
      paragraphs: [
        "Nike redovisade intäkter på 11,0 miljarder dollar för andra kvartalet i räkenskapsåret 2027, en minskning med 11 procent både rapporterat och valutajusterat.",
        "Bruttomarginalen steg 20 baspunkter till 40,8 procent, men rörelseresultatet föll 18 procent till 820 miljoner dollar. Vinsten per aktie var 0,37 dollar.",
        "Bolaget upprepade prognosen om ett högt ensiffrigt intäktsfall för helåret, en justerad rörelsemarginal omkring 6 procent och justerad vinst på 1,15–1,35 dollar per aktie. Aktien handlades lägre inför öppning enligt Reuters."
      ]
    },
    {
      heading: "Bostadsstarterna föll – nya jobbansökningar minskade",
      paragraphs: [
        "USA:s bostadsstarter sjönk 7,1 procent från oktober till en säsongsjusterad årstakt på 1,191 miljoner i november. Bygglov låg också på 1,191 miljoner, 8,2 procent lägre än den reviderade oktobernivån.",
        "Bostadsstarter för enfamiljshus minskade 6,5 procent till 786 000 i årstakt. Utfallet förstärker gårdagens svaga signal från Lennars fallande order och pressade marginaler.",
        "Nya arbetslöshetsansökningar sjönk samtidigt med 14 000 till 181 000 under veckan som slutade den 12 december. Fortsatta ersättningsansökningar ökade däremot med 30 000 till 1,683 miljoner veckan före."
      ]
    },
    {
      heading: "Terminerna var nära oförändrade efter torsdagens rally",
      paragraphs: [
        "Inför fredagens öppning var Dow-terminen upp 0,11 procent, medan S&P 500-terminen var ned 0,11 procent och Nasdaq 100-terminen ned 0,25 procent enligt Reuters.",
        "Den försiktiga bilden följer på torsdagens breda uppgång, då de stora indexen hade sin starkaste dag sedan den 23 november. Fredagens options- och terminsförfall kan samtidigt öka handelsvolym och volatilitet.",
        "Den slutliga amerikanska konsumentsentimentsmätningen kommer efter börsöppningen och artikelns cutoff. Inget utfall eller någon marknadsreaktion från den publiceringen föregrips."
      ]
    }
  ],
  sources: [
    {
      text: "Micron Technology: officiell rapport för första kvartalet i räkenskapsåret 2027 med resultat, kassaflöde, investeringar och guidning",
      href: "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/"
    },
    {
      text: "Nike: officiell rapport för andra kvartalet i räkenskapsåret 2027 med intäkter, marginal, resultat och helårsutsikter",
      href: "https://investors.nike.com/news-events/press-releases/detail/581/nike-inc-reports-fiscal-2027-second-quarter-results"
    },
    {
      text: "U.S. Department of Labor: officiell veckorapport om nya och fortsatta arbetslöshetsansökningar till och med den 12 december 2026",
      href: "https://www.dol.gov/sites/dolgov/files/OPA/newsreleases/ui-claims/20261879.pdf"
    },
    {
      text: "U.S. Census Bureau: officiell rapport om bostadsstarter, bygglov och färdigställda bostäder i november 2026",
      href: "https://www.census.gov/construction/nrc/current/index.html"
    },
    {
      text: "Reuters: färsk USA-förmarknadsrapport den 18 december 2026 med terminer, Micron, Nike och halvledarreaktioner",
      href: "https://www.reuters.com/business/us-stock-futures-dip-chip-rally-pauses-micron-nike-slide-after-results-2026-12-18/"
    }
  ]
};
