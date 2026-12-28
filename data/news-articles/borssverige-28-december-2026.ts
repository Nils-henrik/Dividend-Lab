import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — 28 december 2026.
 * Editorial research cutoff: 2026-12-28T08:25:11+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://mfn.se/cis/a/pricer/pricer-pricer-tecknar-avtal-med-den-europeiska-halsokedjan-medi-market-avseende-digitalisering-av-over-400-butiker-92ff67d7.iframe
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/utrikeshandel/utrikeshandel-med-varor/
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/utrikeshandel/utrikeshandel-med-varor/pong/statistiknyhet/varuexport-varuimport-och-handelsnetto-oktober-2026-i-lopande-priser/
 */
export const BORSSVERIGE_28_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-28-december-2026",
  slug: "borssverige-28-december-2026",
  title: "Pricer tecknar avtal för över 400 butiker – svensk varuhandel visar överskott",
  summary: "Pricers avtal med Medi-Market sträcker sig över fem år, men order räknas först när de kommer in. SCB redovisar samtidigt ett svenskt handelsöverskott på 2,7 miljarder kronor för november.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-28T08:25:39+01:00",
  url: "/news/borssverige-28-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-28.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-28.png",
  imageAlt: "BörsSverige 2026-12-28 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Pricer och Medi-Market: avtal för över 400 butiker",
  seoDescription: "Pricer planerar en femårig utrullning hos Medi-Market från januari 2027. SCB redovisar ett handelsöverskott på 2,7 miljarder kronor i november.",
  seoKeywords: [
    "Pricer Medi-Market avtal 400 butiker",
    "Pricer Plaza orderingång",
    "Sveriges handelsnetto november 2026",
    "BörsSverige 28 december"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "orderingång",
      "butiksdigitalisering",
      "utrikeshandel"
    ],
    companies: [
      "Pricer"
    ],
    relatedNewsSlugs: [
      "norden-i-centrum-28-december-2026",
      "borssverige-27-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Stockholmsnoterade Pricer har tecknat ett avtal med hälsokedjan Medi-Market som omfattar fler än 400 europeiska butiker. Utrullningen är planerad över fem år, med start i januari 2027. Det ger en bild av avtalets omfattning, men inte av hur mycket som hamnar i nästa kvartals orderingång.",
    "Samtidigt kom siffran som morgonens Norden i centrum följde: svensk varuexport översteg varuimporten i november. SCB redovisar ett överskott på 2,7 miljarder kronor."
  ],
  sections: [
    {
      heading: "Pricer tar upp beställningarna först när de kommer in",
      paragraphs: [
        "Avtalet, som offentliggjordes på måndagsmorgonen, omfattar elektroniska hyllkantsetiketter och plattformen Pricer Plaza. Tanken är att Medi-Market ska kunna uppdatera priser och kampanjer centralt i butiksnätet. Kedjan är sedan tidigare kund hos Pricer; det nya är avtalet om den breda utrullningen.",
        "Pricer anger inget samlat ordervärde i beskedet. Bolaget uppger att de enskilda beställningarna tas upp i orderingången när de kommer in. Det går alltså inte att räkna hela butiksprogrammet som en order redan nu. Nästa hållpunkter är starten i januari och hur beställningarna därefter syns i bolagets rapportering."
      ]
    },
    {
      heading: "Varuhandeln gick från underskott till överskott",
      paragraphs: [
        "SCB:s novemberuppgifter visar varuexport på 211,2 miljarder kronor och varuimport på 208,5 miljarder. Överskottet på 2,7 miljarder kan jämföras med underskottet på 1,6 miljarder i SCB:s ursprungliga oktoberpublicering. Jämfört med de tidigare oktobersiffrorna var exportvärdet högre och importvärdet lägre i november.",
        "Mot november 2025 ökade däremot båda handelsflödena i värde: exporten med 21,7 procent och importen med 22,4 procent. Det är värden i kronor, inte mått på förändringen i handelsvolym. Ett överskott säger att exportvärdet var större än importvärdet den månaden, men räcker inte för att slå fast att exportvolymen har ökat."
      ]
    }
  ],
  sources: [
    {
      href: "https://mfn.se/cis/a/pricer/pricer-pricer-tecknar-avtal-med-den-europeiska-halsokedjan-medi-market-avseende-digitalisering-av-over-400-butiker-92ff67d7.iframe",
      text: "Pricers pressmeddelande den 28 december om Medi-Market, butiksetiketterna, utrullningen och hur order tas upp"
    },
    {
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/utrikeshandel/utrikeshandel-med-varor/",
      text: "SCB:s nyckeltal för november 2026: svensk varuexport, varuimport och handelsnetto, uppdaterade den 28 december"
    },
    {
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/utrikeshandel/utrikeshandel-med-varor/pong/statistiknyhet/varuexport-varuimport-och-handelsnetto-oktober-2026-i-lopande-priser/",
      text: "SCB:s ursprungliga oktoberpublicering den 27 november, med då rapporterade export- och importvärden"
    }
  ]
};
