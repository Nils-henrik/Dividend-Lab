import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — 29 december 2026.
 * Editorial research cutoff: 2026-12-29T08:21:45+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.mfn.se/cis/a/munters-group/munters-group-ab-munters-vinner-rekordordrar-pa-utrustning-till-datacenter-till-ett-sammanlagt-varde-av-bsek-4-7-cc4fad69.iframe
 * P0_SOURCE[primary]: https://mfn.se/a/np3-fastigheter/np3-fastigheter-forvarvar-fastigheter-for-701-miljoner-kronor
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/finansmarknad/finansmarknadsstatistik/finansmarknadsstatistik/pong/statistiknyhet/finansmarknadsstatistik-november-2026/
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/finansmarknad/finansmarknadsstatistik/finansmarknadsstatistik/
 */
export const BORSSVERIGE_29_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-29-december-2026",
  slug: "borssverige-29-december-2026",
  title: "Munters tar datacenterorder på 4,7 miljarder – rörliga bolåneräntor stiger",
  summary: "Munters bokar beställningarna i fjärde kvartalets orderingång, men leveranserna börjar först 2028. NP3 köper 22 fastigheter och SCB visar högre rörlig bolåneränta i november.",
  category: "market",
  source: "DivLab Redaktion",
  url: "/news/borssverige-29-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-29.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-29.png",
  imageAlt: "BörsSverige 2026-12-29 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Munters datacenterorder på 4,7 miljarder – BörsSverige",
  seoDescription: "Munters tar datacenterorder på 4,7 miljarder kronor med leveransstart 2028. NP3 köper 22 fastigheter och SCB visar högre rörlig bolåneränta.",
  seoKeywords: [
    "Munters datacenterorder 4,7 miljarder",
    "Munters orderingång fjärde kvartalet 2026",
    "NP3 Fastigheter förvärv",
    "SCB bolåneränta november 2026",
    "BörsSverige 29 december"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "Stockholmsbörsen",
      "datacenterkylning",
      "fastighetsförvärv",
      "bolåneräntor"
    ],
    companies: [
      "Munters Group",
      "NP3 Fastigheter"
    ],
    tickers: [
      "MTRS",
      "NP3"
    ],
    relatedNewsSlugs: [
      "borssverige-27-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Munters offentliggjorde på måndagskvällen beställningar på kylutrustning till amerikanska datacenter för cirka 4,7 miljarder kronor. Det är en stor order för den svenska industrikoncernen, men tidpunkten är lika viktig som beloppet: beställningarna syns i orderingången redan i decemberkvartalet, medan leveranserna planeras börja först 2028.",
    "NP3 Fastigheter har samtidigt aviserat förvärv av 22 fastigheter. På tisdagsmorgonen kom också SCB:s svar på frågan vi följde i söndags: den rörliga räntan på nya bolån steg i november, medan räntan på längre bindningstider gick åt andra hållet."
  ],
  sections: [
    {
      heading: "Munters bokar ordern nu – leveranserna börjar 2028",
      paragraphs: [
        "Beskedet kom den 28 december kl. 17.20. Kunden hyr ut datacenterkapacitet i USA och beställningarna gäller utrustning för flera anläggningar. Munters ska leverera bland annat kylaggregat, luftbehandlingsenheter och enheter som fördelar kylvätska. Produktionen ska ske i Texas och Virginia.",
        "Munters uppger att beställningarna ingår i orderingången för fjärde kvartalet 2026. Leveranserna planeras pågå från första kvartalet 2028 till och med andra kvartalet 2029. Ordervärdet är därför inte en uppgift om kvartalets intäkter. Först i kommande rapporter går det att sätta beställningarna i relation till den övriga orderingången; leveranstakten blir sedan viktig för när affären märks i försäljningen."
      ]
    },
    {
      heading: "NP3 förvärvar fastigheter för 701 miljoner kronor",
      paragraphs: [
        "NP3 Fastigheter meddelade på måndagen att bolaget förvärvat 22 fastigheter, främst för industri och handel. Det sammanlagda fastighetsvärdet är 701 miljoner kronor före avdrag för latent skatt. Fastigheter värda 669 miljoner har redan tillträtts under fjärde kvartalet. Tillträde för återstoden är planerat till första kvartalet 2027.",
        "Det årliga hyresvärdet uppgår enligt NP3 till 70,3 miljoner kronor och den ekonomiska uthyrningsgraden till 97 procent. Hyresvärdet är inte samma sak som vad som blir kvar efter drift- och finansieringskostnader. Det är nästa rapport som kan visa hur förvärven påverkar bolagets intäkter och finansiering."
      ]
    },
    {
      heading: "SCB: rörligt blev dyrare medan längre bindning blev billigare",
      paragraphs: [
        "SCB:s novemberstatistik, publicerad på tisdagen, visar att den genomsnittliga rörliga räntan på nya bolån steg från 2,73 till 2,85 procent. Snittet för nya avtal med mer än ett och högst fem års bindning sjönk samtidigt från 3,51 till 3,47 procent.",
        "Det är räntor på nya avtal, inte ett mått på vad alla låntagare betalade. Den totala utlåningen till hushåll ökade samtidigt med 3,6 procent jämfört med november förra året. Nästa kontrollpunkt blir om skillnaden mellan rörligt och bundet fortsätter att minska när SCB uppdaterar statistiken den 29 januari."
      ]
    }
  ],
  sources: [
    {
      text: "Munters regulatoriska pressmeddelande via MFN den 28 december om ordervärde, utrustning och leveranstid",
      href: "https://www.mfn.se/cis/a/munters-group/munters-group-ab-munters-vinner-rekordordrar-pa-utrustning-till-datacenter-till-ett-sammanlagt-varde-av-bsek-4-7-cc4fad69.iframe"
    },
    {
      text: "NP3 Fastigheters pressmeddelande via MFN om 22 förvärvade fastigheter, tillträden och hyresvärde",
      href: "https://mfn.se/a/np3-fastigheter/np3-fastigheter-forvarvar-fastigheter-for-701-miljoner-kronor"
    },
    {
      text: "SCB:s finansmarknadsstatistik för november 2026: räntor på nya bolån och hushållens utlåning",
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/finansmarknad/finansmarknadsstatistik/finansmarknadsstatistik/pong/statistiknyhet/finansmarknadsstatistik-november-2026/"
    },
    {
      text: "SCB:s sida för finansmarknadsstatistik med datum för nästa publicering",
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/finansmarknad/finansmarknadsstatistik/finansmarknadsstatistik/"
    }
  ],
  publishedAt: "2026-12-29T08:22:53+01:00"
};
