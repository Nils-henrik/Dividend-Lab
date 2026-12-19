import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 19 december 2026.
 * Editorial research cutoff: 2026-12-19T14:06:43+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx
 * P0_SOURCE[primary]: https://investors.jabil.com/news/news-details/2026/Jabil-Posts-First-Quarter-Results/default.aspx
 * P0_SOURCE[primary]: https://www.bls.gov/news.release/ppi.htm
 * P0_SOURCE[primary]: https://www.census.gov/retail/sales.html
 * P0_SOURCE[secondary]: https://www.reuters.com/business/us-stock-futures-dip-chip-rally-pauses-micron-nike-slide-after-results-2026-12-18/
 */
export const USA_I_FOKUS_19_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-19-december-2026",
  slug: "usa-i-fokus-19-december-2026-chiprally-micron-jabil-makro",
  title: "Veckan som gått: Chiprally lyfte Nasdaq trots Microns fall",
  summary:
    "Nasdaq steg 5,51 procent under veckan när halvledaraktier återhämtade sig. Micron föll efter rekordrapporten, medan Jabil höjde utsikterna och makrobilden förblev blandad.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-19T14:06:44+01:00",
  url: "/news/usa-i-fokus-19-december-2026-chiprally-micron-jabil-makro",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-19.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-19.png",
  imageAlt: "USA i fokus 2026-12-19 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA veckan: Nasdaq steg, Micron föll efter rekordrapport",
  seoDescription:
    "USA veckan till 18 december 2026: Nasdaq steg 5,51 procent, Micron föll efter rekordresultat, Jabil höjde utsikterna och PPI sjönk.",
  seoKeywords: [
    "Wall Street veckan",
    "Nasdaq veckan",
    "Micron rapport 2027",
    "Jabil rapport 2027",
    "USA producentpriser",
    "USA detaljhandel",
    "halvledaraktier"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "halvledare",
      "AI-infrastruktur",
      "företagsrapporter",
      "inflation",
      "detaljhandel"
    ],
    companies: ["Micron Technology", "Jabil"],
    tickers: ["MU", "JBL"],
    relatedNewsSlugs: [
      "usa-i-fokus-17-december-2026-jabil-lennar-micron-terminer",
      "usa-i-fokus-16-december-2026-ppi-ai-terminer-detaljhandel",
      "usa-i-fokus-15-december-2026-oracle-ai-ppi-terminer"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Veckans amerikanska huvudberättelse blev en bred återhämtning med halvledare i centrum. S&P 500 steg 3,33 procent, Nasdaq 5,51 procent och Dow Jones 1,19 procent under veckan.",
    "Gårdagens öppna frågor fick samtidigt tydliga svar. Micron redovisade rekordresultat men aktien föll 6,2 procent på fredagen, medan Jabil höjde helårsutsikterna efter ett starkt kvartal.",
    "Makrobilden gav inget entydigt besked: producentpriserna sjönk totalt i november, tjänstepriserna steg och detaljhandeln var i stort sett oförändrad från oktober."
  ],
  sections: [
    {
      heading: "Nasdaq steg 5,51 procent under veckan",
      paragraphs: [
        "Fredagens handel avslutade veckan med en bred uppgång. Dow Jones steg 1,23 procent till 49 574,63, S&P 500 ökade 1,46 procent till 7 301,33 och Nasdaq steg 1,92 procent till 24 888,18.",
        "För veckan blev uppgången 3,33 procent för S&P 500, 5,51 procent för Nasdaq och 1,19 procent för Dow Jones. S&P 500 och Dow Jones noterade därmed sina första veckouppgångar på tre veckor.",
        "Räknat över de tre senaste handelsdagarna steg S&P 500 5,9 procent och Nasdaq 7,7 procent. Det var respektive index största tredagarsuppgång sedan slutet av april 2025."
      ]
    },
    {
      heading: "Microns rekordresultat räckte inte för aktien",
      paragraphs: [
        "Micron redovisade intäkter på 63,61 miljarder dollar i första kvartalet i räkenskapsåret 2027, jämfört med 54,23 miljarder dollar föregående kvartal och 13,64 miljarder dollar ett år tidigare.",
        "GAAP-nettoresultatet var 47,21 miljarder dollar, motsvarande 41,19 dollar per aktie. På justerad basis var nettoresultatet 45,90 miljarder dollar och vinsten 39,93 dollar per aktie. Det operativa kassaflödet uppgick till 48,25 miljarder dollar.",
        "För andra kvartalet guidar Micron för intäkter på 68,0 miljarder dollar, plus eller minus 1,5 miljarder, en bruttomarginal omkring 87 procent och en justerad vinst på 43,50 dollar per aktie, plus eller minus 1 dollar.",
        "Trots rekordresultatet föll Micron 6,2 procent på fredagen. Philadelphia Semiconductor Index steg endast 0,1 procent efter att ha ökat 15,2 procent under de två föregående handelsdagarna."
      ]
    },
    {
      heading: "Jabil höjde prognosen när AI-intäkterna växte",
      paragraphs: [
        "Jabil redovisade intäkter på 12,5 miljarder dollar för första kvartalet i räkenskapsåret 2027. GAAP-rörelseresultatet var 598 miljoner dollar, GAAP-vinsten 3,88 dollar per aktie och den justerade kärnvinsten 4,96 dollar per aktie.",
        "Bolaget höjde helårsutsikterna till 50,4 miljarder dollar i intäkter, 6,5 procents justerad rörelsemarginal, 22,25 dollar i justerad vinst per aktie och mer än 1,8 miljarder dollar i justerat fritt kassaflöde.",
        "AI-relaterade intäkter väntas nu uppgå till cirka 27,6 miljarder dollar, 92 procent mer än föregående år. Beskedet gav ett bolagsspecifikt stöd åt veckans tema kring datacenter och AI-infrastruktur."
      ]
    },
    {
      heading: "Producentpriser föll men tjänster steg",
      paragraphs: [
        "USA:s producentprisindex för slutlig efterfrågan sjönk 0,1 procent i november. Varupriserna föll 1,4 procent, medan tjänstepriserna steg 0,5 procent.",
        "Jämfört med ett år tidigare var producentpriserna 5,7 procent högre. Exklusive livsmedel, energi och handelstjänster steg index 0,4 procent från oktober och 4,9 procent i årstakt.",
        "Detaljhandeln och restaurangförsäljningen uppgick samtidigt till 748,7 miljarder dollar i november. Nivån var i stort sett oförändrad från oktober men 6,2 procent högre än ett år tidigare. Oktoberökningen reviderades upp till 0,3 procent från 0,2 procent."
      ]
    },
    {
      heading: "Det marknaden tar med sig",
      paragraphs: [
        "Veckans uppgång var bred: samtliga elva sektorer i S&P 500 steg på fredagen och volatilitetindexet VIX avslutade på 17,39, den lägsta nivån sedan den 4 november.",
        "Samtidigt visar Microns kursreaktion att starka rapportsiffror inte automatiskt räcker efter en snabb sektoruppgång. När marknaden öppnar igen blir nästa kontrollpunkt om den breda återhämtningen håller och hur investerare väger rekordresultaten mot värdering och efterfrågerisk.",
        "Jabil och Micron ger tillsammans ett konkret facit på den öppna AI-frågan från tidigare i veckan: efterfrågan och resultat är starka, men aktiemarknadens mottagande är mer selektivt."
      ]
    }
  ],
  sources: [
    {
      text: "Micron Technology: officiell rapport för första kvartalet i räkenskapsåret 2027 med resultat, kassaflöde och guidning",
      href: "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx"
    },
    {
      text: "Jabil: officiell rapport för första kvartalet i räkenskapsåret 2027 med resultat och höjda helårsutsikter",
      href: "https://investors.jabil.com/news/news-details/2026/Jabil-Posts-First-Quarter-Results/default.aspx"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell producentprisrapport för november 2026",
      href: "https://www.bls.gov/news.release/ppi.htm"
    },
    {
      text: "U.S. Census Bureau: officiell detaljhandelsrapport för november 2026",
      href: "https://www.census.gov/retail/sales.html"
    },
    {
      text: "Reuters: marknadsrapport från den 18 december 2026 med fredagens stängning, veckoutveckling, Microns kursreaktion och marknadsbredd",
      href: "https://www.reuters.com/business/us-stock-futures-dip-chip-rally-pauses-micron-nike-slide-after-results-2026-12-18/"
    }
  ]
};
