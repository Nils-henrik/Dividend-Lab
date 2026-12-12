import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — Veckan som gått — 12 december 2026.
 * Editorial research cutoff: 2026-12-12T14:04:00+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm
 * P0_SOURCE[primary]: https://www.bls.gov/news.release/archives/cpi_12102026.htm
 * P0_SOURCE[primary]: https://www.prnewswire.com/news-releases/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026-financial-results-and-quarterly-dividend-302962491.html
 * P0_SOURCE[secondary]: https://www.reuters.com/world/china/global-markets-wrapup-1-2026-12-11/
 */
export const USA_I_FOKUS_12_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-12-december-2026",
  slug: "usa-i-fokus-12-december-2026-fed-kpi-ai-broadcom",
  title: "Veckan som gått: Fed höjde – AI-oron gav Wall Street en minusvecka",
  summary:
    "Federal Reserve höjde räntan med 25 punkter, novemberinflationen blev 3,7 procent och AI-relaterad oro pressade USA-indexen. Broadcom avslutade samtidigt året med kraftig tillväxt.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-12T14:04:01+01:00",
  url: "/news/usa-i-fokus-12-december-2026-fed-kpi-ai-broadcom",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-12.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-12.png",
  imageAlt: "USA i fokus 2026-12-12 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "Wall Street veckan: Fed, KPI och AI-oro",
  seoDescription:
    "Veckan som gått på Wall Street: Fed höjde räntan, USA:s KPI steg 3,7 procent i årstakt, AI-aktier pressades och Broadcom rapporterade stark tillväxt.",
  seoKeywords: [
    "Wall Street veckan",
    "Federal Reserve december 2026",
    "USA inflation november 2026",
    "Broadcom rapport 2026",
    "Nvidia aktie",
    "S&P 500 veckan",
    "Nasdaq veckan"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Veckan som gått",
      "Wall Street",
      "Federal Reserve",
      "inflation",
      "halvledare",
      "AI-infrastruktur",
      "företagsrapporter",
      "olja",
      "statsräntor"
    ],
    companies: ["Broadcom", "Nvidia"],
    tickers: ["AVGO", "NVDA"],
    relatedNewsSlugs: [
      "usa-i-fokus-9-december-2026-fed-synopsys-gamestop",
      "usa-i-fokus-8-december-2026-ai-toll-brothers-fed",
      "usa-i-fokus-7-december-2026-nvidia-lilly-fed"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Den amerikanska kontantmarknaden är stängd på lördagen. Veckan slutade med en fredag där S&P 500 steg 0,28 procent och Nasdaq Composite 1,09 procent, medan Dow Jones föll 0,31 procent.",
    "Fredagens rekyl räckte inte för att vända veckan. S&P 500 tappade cirka 3,2 procent, Nasdaq 2,5 procent och Dow Jones 3,5 procent när nya frågor om värdering och finansiering av AI-investeringar pressade riskaptiten.",
    "Två av veckans viktigaste öppna frågor fick tydliga svar: Federal Reserve höjde styrräntans målintervall med 25 punkter och BLS rapporterade en novemberinflation på 3,7 procent i årstakt."
  ],
  sections: [
    {
      heading: "Fed höjde målintervallet till 4,00–4,25 procent",
      paragraphs: [
        "Federal Open Market Committee höjde på onsdagen målintervallet för federal funds-räntan med 0,25 procentenheter till 4,00–4,25 procent. Beslutet fattades enhälligt med röstsiffrorna 12–0.",
        "Centralbanken beskrev den ekonomiska aktiviteten som stark och kapitalinvesteringarna som robusta, samtidigt som inflationen fortsatt bedömdes vara förhöjd.",
        "Därmed är den Fed-fråga som stod öppen i de senaste USA-artiklarna besvarad. Marknadens fokus flyttades mot hur många ytterligare höjningar som kan följa, men den här artikeln presenterar inga framtida räntebeslut som givna."
      ]
    },
    {
      heading: "KPI föll under månaden men steg 3,7 procent på ett år",
      paragraphs: [
        "USA:s konsumentprisindex sjönk 0,1 procent i november, säsongsrensat, efter en uppgång på 0,4 procent i oktober. Jämfört med november året före steg KPI 3,7 procent.",
        "Energipriserna minskade 4,6 procent under månaden och bensinindex föll 8,6 procent. Det var den största förklaringen till den månatliga nedgången, medan livsmedelsindex steg 0,5 procent.",
        "Kärnindex, exklusive livsmedel och energi, ökade 0,2 procent under månaden och 2,9 procent i årstakt. Utfallet kom dagen efter Fed-beskedet och gav marknaden ett nytt faktaunderlag för räntesynen."
      ]
    },
    {
      heading: "AI-oro vägde tyngre än fredagens halvledarrekyl",
      paragraphs: [
        "Nasdaq Composite föll 3 procent på torsdagen när oro kring värdet och finansieringen av AI-investeringar tilltog. På fredagen återhämtade sig halvledarindex med 4,2 procent efter föregående dags nedgång på 4,7 procent.",
        "Nvidia steg 1,4 procent på fredagen men tappade mer än 8 procent under veckan. Det innebar att veckans huvudberättelse inte var en enskild rapport, utan en bredare omvärdering av AI-exponering efter en period med stora investeringar och höga förväntningar.",
        "Premarketfrågan från onsdagens USA i fokus fick därmed ett blandat veckosvar: tekniken återhämtade sig i slutet, men indexen och Nvidia avslutade ändå veckan tydligt lägre."
      ]
    },
    {
      heading: "Broadcom kombinerade snabb tillväxt med högre utdelning",
      paragraphs: [
        "Broadcom redovisade intäkter på 35,4 miljarder dollar för fjärde kvartalet, en ökning med 97 procent från motsvarande period året före. GAAP-rörelseresultatet var 19,4 miljarder dollar och utspädd vinst per aktie 3,22 dollar.",
        "Kassaflödet från verksamheten uppgick till 14,3 miljarder dollar. Efter investeringar på 0,9 miljarder blev det fria kassaflödet 13,3 miljarder dollar, motsvarande 38 procent av intäkterna.",
        "För första kvartalet i räkenskapsåret 2027 guidar Broadcom för intäkter på cirka 38,7 miljarder dollar. Styrelsen höjde samtidigt kvartalsutdelningen med 11 procent till 0,72 dollar per aktie."
      ]
    },
    {
      heading: "Olja och räntor föll när veckan stängde",
      paragraphs: [
        "Brentoljan föll 6 procent på fredagen till 84,77 dollar per fat, medan amerikansk WTI sjönk 5,75 procent till 77,20 dollar. Rörelsen minskade en del av veckans energirelaterade pristryck.",
        "Den amerikanska tioårsräntan sjönk 4,8 punkter på fredagen till 4,881 procent och var ned omkring 14 punkter för veckan. Dollarindex föll 0,19 procent på fredagen till 105,49.",
        "När kontantmarknaden öppnar nästa gång blir de första kontrollpunkterna om fredagens halvledarrekyl håller, hur räntemarknaden fortsätter tolka Fed och om oljeprisfallet består. Inga sådana framtida utfall föregrips."
      ]
    }
  ],
  sources: [
    {
      text: "Federal Reserve: officiellt FOMC-besked den 9 december 2026 om höjning av målintervallet till 4,00–4,25 procent",
      href: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell KPI-rapport för november 2026 med månads- och årsförändringar för total- och kärninflation",
      href: "https://www.bls.gov/news.release/archives/cpi_12102026.htm"
    },
    {
      text: "Broadcom: officiellt distribuerad rapport för fjärde kvartalet och helåret 2026 med intäkter, resultat, kassaflöde, guidning och utdelning",
      href: "https://www.prnewswire.com/news-releases/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026-financial-results-and-quarterly-dividend-302962491.html"
    },
    {
      text: "Reuters: verifierad fredags- och veckosammanställning för USA-index, halvledare, Nvidia, olja, dollar och amerikanska statsräntor den 11 december 2026",
      href: "https://www.reuters.com/world/china/global-markets-wrapup-1-2026-12-11/"
    }
  ]
};
