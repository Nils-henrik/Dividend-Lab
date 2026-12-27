import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — Veckan som kommer, 27 december 2026.
 * Editorial research cutoff: 2026-12-27T08:17:24+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.corem.se/investor-relations/kalender/
 * P0_SOURCE[primary]: https://www.sagax.se/financial-information/shares/dividend/schedule-dividend-payments
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/finansmarknad/finansmarknadsstatistik/finansmarknadsstatistik/
 * P0_SOURCE[primary]: https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm
 */
export const BORSSVERIGE_27_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-27-december-2026",
  slug: "borssverige-27-december-2026",
  title: "Veckan som kommer: Utdelningsdatum för Corem och Sagax D",
  summary: "Corem och Sagax D har avstämningsdag för utdelning den 30 december, årets sista handelsdag. Dagen före uppdaterar SCB statistiken över svenska låneräntor och utlåning.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-27T08:17:55+01:00",
  url: "/news/borssverige-27-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-27.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-27.png",
  imageAlt: "BörsSverige 2026-12-27 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Corem och Sagax D: utdelningsdatum i nyårsveckan 2026",
  seoDescription: "Corem och Sagax D har avstämningsdag den 30 december. Se vilka aktieslag som berörs och vad nästa svenska finansmarknadsstatistik kan visa.",
  seoKeywords: [
    "Corem utdelning december 2026",
    "Sagax D avstämningsdag 30 december",
    "Stockholmsbörsen nyårsveckan 2026",
    "SCB finansmarknadsstatistik december 2026"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "Veckan som kommer",
      "utdelningar",
      "fastighetsaktier",
      "bolåneräntor"
    ],
    companies: [
      "Corem Property Group",
      "Sagax"
    ],
    relatedNewsSlugs: [
      "borssverige-26-december-2026",
      "norden-i-centrum-27-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Corem och Sagax D har avstämningsdag för utdelning onsdag den 30 december. Datumet är detsamma, men beskeden gäller olika aktieslag. För Corem väntas pengarna betalas ut först i januari.",
    "På tisdagen uppdateras samtidigt statistiken över svenska låneräntor och utlåning. Där går det att följa både vad nya bolån kostar och hur snabbt hushållens samlade lån växer."
  ],
  sections: [
    {
      heading: "Corem och Sagax D: vilka aktier berörs?",
      paragraphs: [
        "Corems kalender anger den 30 december som avstämningsdag för stamaktierna A, B och D samt preferensaktien. Utbetalning väntas den 7 januari 2027. Sagax anger samma avstämningsdag för stamaktien av serie D. Den posten i Sagax kalender gäller alltså inte övriga aktieslag.",
        "Avstämningsdagen är den dag då innehavet stäms av för att avgöra vem som har rätt till utdelningen. Det är inte samma datum som utbetalningsdagen eller den första handelsdagen utan rätt till utdelningen. För den som läser en utdelningskalender gäller det därför att jämföra rätt datum för rätt aktieslag.",
        "Avstämningen är inte ett nytt utdelningsbeslut. Nästa planerade bokslutskommuniké från Corem kommer den 12 februari 2027."
      ]
    },
    {
      heading: "Tisdag: En ny läsning av svenska låneräntor",
      paragraphs: [
        "SCB:s nästa publicering av finansmarknadsstatistiken är planerad till den 29 december. I oktober var genomsnittsräntan på hushållens nya bolåneavtal 2,86 procent. För nya avtal med rörlig ränta var snittet 2,73 procent, medan räntan för avtal med ett till fem års bindningstid var 3,51 procent.",
        "Räntan på nya avtal visar vilka villkor som möter hushåll som tecknar nya avtal, inte vad alla bolåntagare betalar. Utlåningen till hushållen ökade samtidigt med 3,5 procent i årstakt i oktober. Tisdagens uppdatering ger underlag för att följa räntevillkoren och utlåningen var för sig."
      ]
    },
    {
      heading: "Onsdag är sista handelsdagen i Stockholm",
      paragraphs: [
        "Enligt Nasdaqs kalender är den svenska aktiehandeln öppen måndag till onsdag, 28–30 december. Stockholmsbörsen håller stängt på nyårsafton och nyårsdagen. Corems och Sagax D:s avstämningar infaller därmed på årets sista handelsdag."
      ]
    }
  ],
  sources: [
    {
      href: "https://www.corem.se/investor-relations/kalender/",
      text: "Corems finansiella kalender med avstämningsdagen den 30 december, berörda aktieslag och förväntad utbetalningsdag"
    },
    {
      href: "https://www.sagax.se/financial-information/shares/dividend/schedule-dividend-payments",
      text: "Sagax officiella utdelningskalender för stamaktier av serie D med avstämningsdag den 30 december"
    },
    {
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/finansmarknad/finansmarknadsstatistik/finansmarknadsstatistik/",
      text: "SCB:s finansmarknadsstatistik med nästa publiceringsdatum och oktoberutfall för bolåneräntor och utlåning"
    },
    {
      href: "https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm",
      text: "Nasdaqs officiella kalendrar för Stockholms aktiehandel under nyårsveckan 2026–2027"
    }
  ]
};
