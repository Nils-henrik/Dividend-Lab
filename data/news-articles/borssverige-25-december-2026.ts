import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — 25 december 2026.
 * Editorial research cutoff: 2026-12-25T08:17:54+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://view.news.eu.nasdaq.com/view?id=bf8a555d1d125499a969a809f8efd1470&lang=en&src=socialmedia
 * P0_SOURCE[primary]: https://www.mfn.se/a/transfer-group/transfer-group-fortydligar-uppgift-om-kassaflode-for-november-2026.iframe
 * P0_SOURCE[primary]: https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm
 */
export const BORSSVERIGE_25_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-25-december-2026",
  slug: "borssverige-25-december-2026",
  title: "Hilbert planerar nyemission på 144 miljoner – en del ska kvitta skulder",
  summary: "Hilbert Group vill ta in nytt kapital och göra upp om sin konvertibelskuld. Emissionsbeloppet är större än den möjliga kontantlikviden. Transfer Group förtydligar samtidigt sitt kassaflöde för november.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-25T08:18:28+01:00",
  url: "/news/borssverige-25-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-25.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-25.png",
  imageAlt: "BörsSverige 2026-12-25 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Hilbert Groups nyemission: kontanter, kvittning och villkor",
  seoDescription: "Hilbert planerar en företrädesemission på högst cirka 144,2 miljoner kronor. Så skiljer sig kontantdelen från skuldkvittningen inför stämman den 27 januari.",
  seoKeywords: [
    "Hilbert Group nyemission",
    "Hilbert Group företrädesemission 2027",
    "Hilbert Helena Global konvertibelskuld",
    "Transfer Group kassaflöde november",
    "Stockholmsbörsen juldagen 2026"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "företrädesemission",
      "skuldkvittning",
      "kassaflöde"
    ],
    companies: [
      "Hilbert Group",
      "Transfer Group"
    ],
    tickers: [
      "HILB B"
    ],
    relatedNewsSlugs: [
      "borssverige-24-december-2026",
      "borssverige-23-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Stockholmsbörsens aktiehandel är stängd på juldagen. Bland beskeden från julafton märks Hilbert Groups planerade företrädesemission: bolaget vill både fylla på kassan och minska skulderna. De två delarna behöver läsas var för sig.",
    "Transfer Group har under tiden förtydligat vilken finansiering som inte ingick i den kassaflödessiffra som bolaget tidigare redovisade för november."
  ],
  sections: [
    {
      heading: "Hilberts emissionsbelopp är inte samma sak som tillskottet till kassan",
      paragraphs: [
        "Hilbert Group, noterat på Nasdaq First North, meddelade på julafton att bolaget planerar en företrädesemission av B-aktier på högst cirka 144,2 miljoner kronor före kostnader. Enligt bolaget täcker teckningsåtaganden och garantier cirka 71,9 procent av beloppet. Av de cirka 103,7 miljoner kronor som åtagandena omfattar avser 42,3 miljoner kontant betalning och 61,4 miljoner kvittning av fordringar.",
        "Vid full teckning räknar Hilbert med cirka 82,8 miljoner kronor i kontant bruttolikvid, inklusive ett brygglån som ännu inte betalats ut och som bolaget avser att återbetala med emissionslikviden. Kvittning betyder att en fordringsägare får aktier som betalning för sin fordran. Det minskar skulden utan att ge bolaget nya kontanter. För ägarna är det därför viktigt att skilja på emissionsbeloppet, hur mycket skuld som kan försvinna och hur mycket pengar som faktiskt blir kvar i bolaget."
      ]
    },
    {
      heading: "Konvertibelskulden ska regleras i stället för att förlängas",
      paragraphs: [
        "I november aviserade Hilbert en principöverenskommelse om att förlänga konvertibellånen från Helena Global. Den förlängningen ska inte genomföras. Den nya uppgörelsen går ut på att reglera fordran på cirka 52,4 miljoner kronor i samband med emissionen. Helena Global har åtagit sig att kvitta hälften mot aktier. Hur mycket av resten som behöver betalas kontant beror på i vilken utsträckning garantiåtagandet för den delen tas i anspråk.",
        "Hilbert räknar med att lämna teckningskurs och slutliga villkor den 26 januari 2027. Emissionen förutsätter att den extra bolagsstämman den 27 januari ändrar bolagsordningens gränser för aktiekapital och antal aktier. För befintliga ägare blir teckningskursen och antalet nya aktier avgörande för att kunna bedöma utspädningen."
      ]
    },
    {
      heading: "Transfer Groups novembersiffra inkluderade inte emissionspengar",
      paragraphs: [
        "Transfer Group uppgav på julafton att det tidigare redovisade positiva kassaflödet på 1,3 miljoner kronor för november 2026 inte inkluderade likviden från den riktade unitemission som genomfördes den månaden. Förtydligandet svarar på om just de emissionspengarna ingick. Det visar inte i sig hur mycket den löpande verksamheten bidrog med eller om det positiva kassaflödet håller i sig."
      ]
    }
  ],
  sources: [
    {
      href: "https://view.news.eu.nasdaq.com/view?id=bf8a555d1d125499a969a809f8efd1470&lang=en&src=socialmedia",
      text: "Hilbert Groups börsmeddelande om företrädesemissionen, skulden till Helena Global och den preliminära tidplanen"
    },
    {
      href: "https://www.mfn.se/a/transfer-group/transfer-group-fortydligar-uppgift-om-kassaflode-for-november-2026.iframe",
      text: "Transfer Groups officiella förtydligande om novemberkassaflödet och likviden från den riktade emissionen"
    },
    {
      href: "https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm",
      text: "Nasdaqs handelskalender för Stockholmsbörsens aktiehandel på juldagen 2026"
    }
  ]
};
