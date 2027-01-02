import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — Veckan som gått — 2 januari 2027.
 * Editorial research cutoff: 2027-01-02T08:00:28+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://placera.se/pressmeddelanden/vestas-wind-systems-vestas-adds-618-mw-to-q4-order-intake-20261231
 * P0_SOURCE[primary]: https://www.placera.se/pressmeddelanden/vestas-wind-systems-vestas-announces-orders-in-italy-romania-and-portugal-for-a-total-of-383-mw-20261231
 * P0_SOURCE[primary]: https://www.mfn.se/ob/a/sea1-offshore/sea1-acquisition-of-vessels-8fc9774e.iframe
 * P0_SOURCE[primary]: https://www.mfn.se/a/biovica-international/medicare-payment-rate-for-divitum-tka-increases-32-to-usd-426-31-per-test-from-1-january-2027
 */
export const NORDEN_I_CENTRUM_2_JANUARI_2027_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-2-januari-2027",
  slug: "norden-i-centrum-2-januari-2027",
  title: "Veckan som gått: Vestas tar vindorder på 1 001 MW i två besked",
  summary: "Danska Vestas fyllde på fjärde kvartalets orderingång på nyårsafton. Norska Sea1 Offshore tecknade avtal om tre fartyg, och svenska Biovica fick en högre amerikansk Medicare-taxa för sitt blodtest.",
  category: "market",
  source: "DivLab Redaktion",
  url: "/news/norden-i-centrum-2-januari-2027",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2027-01-02.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2027-01-02.png",
  imageAlt: "Norden i centrum 2027-01-02 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Nordiska börsveckan: Vestas order, Sea1:s fartyg och Biovica",
  seoDescription: "Två av Vestas orderbesked på nyårsafton summerar till 1 001 MW. Sea1 Offshore tecknar fartygsavtal och Medicare höjer ersättningen för Biovicas test.",
  seoKeywords: [
    "Vestas order 618 MW 383 MW",
    "Vestas orderingång fjärde kvartalet 2026",
    "Sea1 Offshore tre AHTS-fartyg",
    "Biovica DiviTum Medicare 2027",
    "Norden i centrum veckan som gått"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "Veckan som gått",
      "vindkraft",
      "offshore",
      "medicinteknik",
      "orderingång"
    ],
    companies: [
      "Vestas Wind Systems",
      "Sea1 Offshore",
      "Biovica International"
    ],
    relatedNewsSlugs: [
      "norden-i-centrum-26-december-2026",
      "norden-i-centrum-1-januari-2027"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Årsskiftesveckan avslutades med två stora orderbesked från danska Vestas: 618 megawatt i Latinamerika och 383 i södra och östra Europa. På nyårsdagen följde norska Sea1 Offshore med ett avtal om tre fartyg. Svenska Biovica meddelade samtidigt att den amerikanska Medicare-taxan för bolagets blodtest höjts med omkring 32 procent."
  ],
  sections: [
    {
      heading: "Vestas fyller på orderboken – leveranserna kommer senare",
      paragraphs: [
        "Två av Vestas orderbesked den 31 december summerar till 1 001 megawatt. I Latinamerika gav bolaget inga projektnamn, men uppgav att beställningarna omfattar de första turbinerna av modellen V182-7.2 MW som bolaget sålt i regionen. De europeiska beställningarna fördelas på 185 megawatt i Italien, 126 i Rumänien och sammanlagt 72 i Portugal.",
        "Båda beskeden hör till orderingången för fjärde kvartalet. De är inte ett mått på kvartalets intäkter, och summan gäller just de två offentliggjorda orderbeskeden. Två av de portugisiska beställningarna har planerad leverans under andra halvåret 2027, medan leveranserna till de italienska projekten är planerade till andra kvartalet 2028. Bokslutet blir nästa hållpunkt för att se hur beställningarna passar in i kvartalets totala orderingång."
      ]
    },
    {
      heading: "Sea1 Offshore tecknar avtal om tre fartyg",
      paragraphs: [
        "Sea1 Offshore meddelade den 1 januari att bolaget har tecknat avtal om att köpa tre fartyg för bland annat ankarhantering och bogsering. Det är systerfartyg till de fem AHTS-fartyg som bolaget redan äger. Om alla tre tillkommer som planerat och inget annat ändras i flottan går den fartygsgruppen från fem till åtta.",
        "Leverans väntas i början av 2027. Bolaget angav ingen köpeskilling i beskedet. När leveranserna bekräftas går det att se när den nya kapaciteten blir tillgänglig. Priset behövs för att kunna bedöma vad flottökningen kostar."
      ]
    },
    {
      heading: "Biovica får en högre Medicare-taxa för DiviTum TKa",
      paragraphs: [
        "Biovica meddelade på nyårsdagen att den slutliga amerikanska Medicare-taxan för blodtestet DiviTum TKa har höjts från 322,96 till 426,31 amerikanska dollar per test. Den nya nivån gäller från den 1 januari.",
        "Höjningen förbättrar ersättningsnivån per test som omfattas av taxan, men den visar inte hur många tester som kommer att ersättas. Biovica beskriver nivån som en referens i diskussioner med andra betalare. Den bestämmer inte vad privata försäkringsbolag eller andra kunder faktiskt betalar."
      ]
    }
  ],
  sources: [
    {
      text: "Vestas eget pressmeddelande via Inderes och Placera den 31 december om beställningarna på 618 MW i Latinamerika",
      href: "https://placera.se/pressmeddelanden/vestas-wind-systems-vestas-adds-618-mw-to-q4-order-intake-20261231"
    },
    {
      text: "Vestas eget pressmeddelande via Inderes och Placera om 383 MW i Italien, Rumänien och Portugal samt planerade leveranser",
      href: "https://www.placera.se/pressmeddelanden/vestas-wind-systems-vestas-announces-orders-in-italy-romania-and-portugal-for-a-total-of-383-mw-20261231"
    },
    {
      text: "Sea1 Offshores börsmeddelande den 1 januari om avtalet för tre AHTS-fartyg och förväntad leverans",
      href: "https://www.mfn.se/ob/a/sea1-offshore/sea1-acquisition-of-vessels-8fc9774e.iframe"
    },
    {
      text: "Biovicas pressmeddelande den 1 januari om Medicare-taxan för DiviTum TKa, jämförelsebeloppet och ikraftträdandet",
      href: "https://www.mfn.se/a/biovica-international/medicare-payment-rate-for-divitum-tka-increases-32-to-usd-426-31-per-test-from-1-january-2027"
    }
  ],
  publishedAt: "2027-01-02T08:01:26+01:00"
};
