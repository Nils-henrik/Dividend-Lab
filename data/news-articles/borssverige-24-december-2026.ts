import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — 24 december 2026.
 * Editorial research cutoff: 2026-12-24T08:25:06+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.mfn.se/a/scandinavian-enviro-systems/scandinavian-enviro-systems-ansoker-om-konkurs.iframe
 * P0_SOURCE[primary]: https://mfn.se/cis/a/infracom-group/infracom-group-ab-infracom-forvarvar-it-driftbolaget-remote24-7318d6f2
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/prisindex-i-producent-och-importled-ppi/pong/statistiknyhet/prisindex-i-producent--och-importled-november-2026/
 * P0_SOURCE[primary]: https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm
 */
export const BORSSVERIGE_24_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-24-december-2026",
  slug: "borssverige-24-december-2026",
  title: "Enviro beslutar att ansöka om konkurs – InfraCom köper Remote24",
  summary: "Enviro meddelade att styrelsen beslutat att ansöka om konkurs sedan rekonstruktionen upphört. InfraCom har tecknat avtal om Remote24, medan nya svenska producentpriser visar hur elpriserna drog upp novemberutfallet.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-24T08:25:40+01:00",
  url: "/news/borssverige-24-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-24.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-24.png",
  imageAlt: "BörsSverige 2026-12-24 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "BörsSverige på julafton: Enviros konkursbesked och InfraComs köp",
  seoDescription: "Enviro beslutar att ansöka om konkurs, InfraCom avtalar om köp av Remote24 och svenska producentpriser stiger 2,7 procent i november.",
  seoKeywords: [
    "Scandinavian Enviro Systems konkursansökan",
    "InfraCom Remote24 förvärv",
    "producentprisindex november 2026",
    "Stockholmsbörsen julafton 2026"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "företagsrekonstruktion",
      "förvärv",
      "producentpriser",
      "elpriser"
    ],
    companies: [
      "Scandinavian Enviro Systems",
      "InfraCom"
    ],
    tickers: [
      "INFRA"
    ],
    relatedNewsSlugs: [
      "borssverige-23-december-2026",
      "borssverige-22-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Stockholmsbörsens aktiehandel är stängd på julafton. Bland beskeden efter onsdagens BörsSverige finns två stora förändringar för de berörda bolagen: Scandinavian Enviro Systems styrelse har beslutat att ansöka om konkurs, medan InfraCom har avtalat om att köpa Göteborgsbolaget Remote24.",
    "SCB:s novemberstatistik ger samtidigt ett svar på hur brett prisuppgången i producentledet var. Svenska producentpriser steg från oktober, men importpriserna föll och högre elpriser drog upp hemmamarknadens utfall."
  ],
  sections: [
    {
      heading: "Rekonstruktionen upphörde – Enviro valde att gå vidare med konkursansökan",
      paragraphs: [
        "Enviro meddelade på onsdagen att Göteborgs tingsrätt inte hade beviljat en förlängning av företagsrekonstruktionen. Den upphörde därför omedelbart. Styrelsen bedömde att finansieringen inte räckte för fortsatt verksamhet och meddelade senare samma dag sitt beslut att ansöka om konkurs.",
        "Det avgörande är skillnaden mellan styrelsens beslut och tingsrättens prövning. I börsmeddelandet uppgav Enviro att ansökan skulle lämnas in omgående. Beskedet från bolaget är inte i sig ett beslut från domstolen om konkurs. För aktieägare och fordringsägare är nästa kontrollpunkt vad tingsrätten beslutar och, vid en konkurs, vem som utses till förvaltare."
      ]
    },
    {
      heading: "InfraCom betalar 37 miljoner vid tillträdet",
      paragraphs: [
        "InfraCom har avtalat om att köpa samtliga aktier i Remote24. Avtalet anger en kontant betalning på 37 miljoner kronor vid tillträdet och en möjlig tilläggsköpeskilling på högst 12 miljoner. Den senare beror på om Remote24 behåller sina återkommande intäkter under mätperioderna 2027 och 2028.",
        "Enligt InfraCom omsätter Remote24 omkring 31 miljoner kronor på årsbasis och har ett justerat rörelseresultat på cirka 9,9 miljoner kronor. Drygt 70 procent av intäkterna är återkommande. För köparen handlar det därför inte bara om att lägga till omsättning: samma kundintäkter som gör verksamheten attraktiv avgör också om hela tilläggsbeloppet betalas.",
        "InfraCom anger tidigast den 11 januari 2027 för tillträdet och pekar på godkännande från Inspektionen för strategiska produkter. Det är den närmaste kontrollpunkten; det faktiska utfallet av tilläggsköpeskillingen ligger längre fram."
      ]
    },
    {
      heading: "El lyfte svenska producentpriser – importpriserna gick åt andra hållet",
      paragraphs: [
        "SCB:s statistik, publicerad på onsdagen, visar att producentprisindex steg 2,7 procent från oktober till november 2026. Årstakten ökade från 11,8 till 13,5 procent. Priserna på hemmamarknaden steg med 5,4 procent under månaden, medan exportpriserna sjönk 0,1 procent och importpriserna sjönk 2,4 procent.",
        "Enligt SCB hade månadsförändringen på hemmamarknaden varit negativ utan bidraget från elpriserna. Det gör skillnaden mellan hemmamarknad och import viktigare än rubriksiffran för att förstå företagens läge. Producentprisindex visar inte vad hushållen betalar, och samma prisutfall innebär inte samma marginaleffekt för olika företag."
      ]
    },
    {
      heading: "Ingen aktiehandel i Stockholm på julafton eller juldagen",
      paragraphs: [
        "Nasdaqs handelskalender anger att Stockholmsbörsens aktiehandel är stängd den 24 och 25 december. I stället för en kursbild för julafton är det domstolens besked, villkoren för InfraComs tillträde och nästa utfall för producentpriserna som är värda att följa."
      ]
    }
  ],
  sources: [
    {
      href: "https://www.mfn.se/a/scandinavian-enviro-systems/scandinavian-enviro-systems-ansoker-om-konkurs.iframe",
      text: "Scandinavian Enviro Systems officiella besked om styrelsens beslut att ansöka om konkurs och att företagsrekonstruktionen har upphört"
    },
    {
      href: "https://mfn.se/cis/a/infracom-group/infracom-group-ab-infracom-forvarvar-it-driftbolaget-remote24-7318d6f2",
      text: "InfraComs officiella pressmeddelande om Remote24, köpeskillingen, villkoren för tilläggsbetalning och planerat tillträde"
    },
    {
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/prisindex-i-producent-och-importled-ppi/pong/statistiknyhet/prisindex-i-producent--och-importled-november-2026/",
      text: "SCB:s statistiknyhet om producent- och importprisindex i november 2026, med jämförelser och elprisernas bidrag"
    },
    {
      href: "https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm",
      text: "Nasdaqs officiella handelskalender för Stockholmsbörsens aktiehandel den 24 och 25 december 2026"
    }
  ]
};
