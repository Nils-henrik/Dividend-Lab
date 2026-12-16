import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 16 december 2026.
 * Editorial research cutoff: 2026-12-16T14:00:10+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.bls.gov/news.release/ppi.htm
 * P0_SOURCE[primary]: https://www.census.gov/economic-indicators/calendar-listview-2026.html
 * P0_SOURCE[primary]: https://investors.jabil.com/news/news-details/2026/Jabils-First-Quarter-of-Fiscal-Year-2027-Earnings-Announcement-Set/default.aspx
 * P0_SOURCE[primary]: https://investors.lennar.com/press-releases/2026/12-02-2026-213019513
 * P0_SOURCE[secondary]: https://www.reuters.com/business/us-stock-futures-rise-ai-trade-recovers-data-tap-2026-12-16/
 */
export const USA_I_FOKUS_16_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-16-december-2026",
  slug: "usa-i-fokus-16-december-2026-ppi-ai-terminer-detaljhandel",
  title: "PPI föll – AI-terminerna stiger inför detaljhandeln",
  summary:
    "USA:s producentpriser sjönk 0,1 procent i november men tjänstepriserna steg. Nasdaq-terminen avancerade drygt 1 procent inför detaljhandelsdata, medan Jabil och Lennar står i rapportfokus.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-16T14:00:11+01:00",
  url: "/news/usa-i-fokus-16-december-2026-ppi-ai-terminer-detaljhandel",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-16.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-16.png",
  imageAlt: "USA i fokus 2026-12-16 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA inför öppning: PPI, AI-terminer och detaljhandel",
  seoDescription:
    "USA inför öppning den 16 december 2026: producentpriserna föll men tjänster steg, Nasdaq-terminen avancerar och detaljhandel väntar.",
  seoKeywords: [
    "USA producentpriser november 2026",
    "Wall Street idag",
    "Nasdaq terminer",
    "USA detaljhandel november 2026",
    "Jabil rapport 2026",
    "Lennar rapport 2026",
    "AI aktier"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "producentpriser",
      "detaljhandel",
      "inflation",
      "Federal Reserve",
      "AI-infrastruktur",
      "halvledare",
      "företagsrapporter"
    ],
    companies: ["Nvidia", "Micron Technology", "Jabil", "Lennar", "Oracle"],
    tickers: ["NVDA", "MU", "JBL", "LEN", "ORCL"],
    relatedNewsSlugs: [
      "usa-i-fokus-15-december-2026-oracle-ai-ppi-terminer",
      "usa-i-fokus-14-december-2026-oracle-ai-g20-producentpriser",
      "usa-i-fokus-13-december-2026-oracle-micron-ppi-detaljhandel"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Gårdagens öppna PPI-fråga har fått ett verifierat svar: USA:s producentprisindex för slutlig efterfrågan sjönk 0,1 procent i november, men tjänstepriserna steg 0,5 procent och årstakten låg kvar på 5,7 procent.",
    "Inför onsdagens USA-öppning återhämtade sig AI- och halvledaraktier i förhandeln. Klockan 07.03 Eastern Time var S&P 500-terminen upp 0,51 procent och Nasdaq 100-terminen 1,04 procent.",
    "Nästa makrobesked kommer efter artikelns cutoff: Census Bureau publicerar detaljhandeln för november klockan 08.30 Eastern Time, motsvarande 14.30 i Stockholm."
  ],
  sections: [
    {
      heading: "Producentpriserna föll – men tjänster höll uppe trycket",
      paragraphs: [
        "Bureau of Labor Statistics rapporterade att producentprisindex för slutlig efterfrågan sjönk 0,1 procent i november, säsongsrensat. I oktober steg index 0,1 procent efter revidering och i september ökade det 1,4 procent.",
        "Jämfört med november året före var producentpriserna 5,7 procent högre. Varupriserna föll 1,4 procent under månaden, medan priserna för tjänster steg 0,5 procent.",
        "Indexet exklusive livsmedel, energi och handelstjänster ökade 0,4 procent under månaden och 4,9 procent i årstakt. Det förklarar varför marknaden trots totalindexets nedgång fortsatt såg ett underliggande pristryck."
      ]
    },
    {
      heading: "Oracles lättnad höll inte hela tisdagen",
      paragraphs: [
        "Oracles starka rapport gav stöd åt teknikaktier tidigt på tisdagen, men uppgången tappade kraft och Wall Street stängde lägre. Dow Jones noterade enligt Reuters sin femte nedgångsdag i följd.",
        "Ränteoron tog åter över när investerare vägde tjänstepriserna och den underliggande PPI-utvecklingen mot förväntningar om fler Fed-höjningar nästa år.",
        "Det innebär att gårdagens Oracle-svar bara löste en del av AI-frågan. Efterfrågan och kontraktsstocken var starka, men finansieringskostnad och ränteläge fortsätter att påverka hur marknaden värderar investeringscykeln."
      ]
    },
    {
      heading: "Nasdaq-terminen steg drygt 1 procent",
      paragraphs: [
        "Klockan 07.03 Eastern Time steg Dow-terminen 0,02 procent, S&P 500-terminen 0,51 procent och Nasdaq 100-terminen 1,04 procent.",
        "Nvidia var upp 1,1 procent i förhandeln, Intel 2,7 procent och Micron 3,5 procent. Även Meta steg 1,4 procent, medan Microsoft avancerade 0,4 procent.",
        "Rörelsen markerar en återhämtning efter tisdagens svaga avslut, men den sker före detaljhandelsdata och den ordinarie börsöppningen. Artikeln föregriper därför inte om uppgången håller under handelsdagen."
      ]
    },
    {
      heading: "Detaljhandeln klockan 14.30 blir nästa test",
      paragraphs: [
        "Census Bureau publicerar preliminär försäljning för detaljhandel och restauranger i november onsdagen den 16 december klockan 08.30 Eastern Time, motsvarande 14.30 i Stockholm.",
        "Utfallet blir veckans tydligaste breda temperaturmätare på den amerikanska varukonsumtionen. Total försäljning, bilhandel och de undergrupper som används i BNP-beräkningar behöver läsas tillsammans med eventuella revideringar.",
        "Detaljhandelssiffrorna publiceras efter artikelns cutoff. Inget utfall, ingen ränterörelse och ingen börsreaktion beskrivs därför som känd i förväg."
      ]
    },
    {
      heading: "Jabil och Lennar leder dagens rapportsvep",
      paragraphs: [
        "Jabil har bekräftat resultat för första kvartalet i räkenskapsåret 2027 på onsdagen, med konferenssamtal klockan 08.30 Eastern Time. Bolaget är relevant för AI-infrastruktur genom sin tillverkning och leveranskedja, men inga nya resultatsiffror var verifierade i den öppnade bolagskällan vid cutoff.",
        "Lennar publicerar sitt fjärde kvartal efter marknadens stängning den 16 december. Bolagets konferenssamtal hålls torsdagen den 17 december klockan 11.00 Eastern Time.",
        "Jabil ger ett nytt datapunkt från teknikens fysiska leveranskedja och Lennar från bostadsmarknaden. Deras resultat, marginaler och guidning måste verifieras efter publicering och föregrips inte här."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Bureau of Labor Statistics: officiell PPI-rapport för november 2026 med totalindex, varor, tjänster och underliggande producentpriser",
      href: "https://www.bls.gov/news.release/ppi.htm"
    },
    {
      text: "U.S. Census Bureau: officiell publiceringskalender för preliminär detaljhandel i november den 16 december 2026 klockan 08.30 Eastern Time",
      href: "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    },
    {
      text: "Jabil: officiellt besked om resultat och konferenssamtal för första kvartalet i räkenskapsåret 2027 den 16 december 2026",
      href: "https://investors.jabil.com/news/news-details/2026/Jabils-First-Quarter-of-Fiscal-Year-2027-Earnings-Announcement-Set/default.aspx"
    },
    {
      text: "Lennar: officiellt besked om rapport efter stängning den 16 december och konferenssamtal den 17 december 2026",
      href: "https://investors.lennar.com/press-releases/2026/12-02-2026-213019513"
    },
    {
      text: "Reuters: färsk förmarknadsrapport den 16 december 2026 med USA-terminer, AI- och halvledaraktier samt marknadens PPI-tolkning",
      href: "https://www.reuters.com/business/us-stock-futures-rise-ai-trade-recovers-data-tap-2026-12-16/"
    }
  ]
};
