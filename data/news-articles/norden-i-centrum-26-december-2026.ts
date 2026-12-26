import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — Veckan som gått, 26 december 2026.
 * Editorial research cutoff: 2026-12-26T08:02:46+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://news.cision.com/solstad-offshore-asa/r/solstad-offshore-asa---agreement-for-refinancing-of-the-group-s-debt-and-financing-of-csv-normand-ma,c4440020
 * P0_SOURCE[primary]: https://www.vestas.com/en/investor/announcements/wind-turbines-orders
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/foretagens-produktion-forsaljning-och-ekonomi--kortperiodisk-statistik/omsattning-inom-tjanstesektorn/pong/statistiknyhet/detaljhandelns-forsaljning-november-2026/
 */
export const NORDEN_I_CENTRUM_26_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-26-december-2026",
  slug: "norden-i-centrum-26-december-2026",
  title: "Veckan som gått: Solstad säkrar nya lån – Vestas fyller på orderboken",
  summary: "Norska Solstad Offshore har tecknat ny finansiering för skulder och ett fartygsköp. Danska Vestas offentliggjorde 272 megawatt i beställningar under julveckan, medan svensk detaljhandel stod stilla från oktober till november.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-26T08:03:21+01:00",
  url: "/news/norden-i-centrum-26-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-26.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-26.png",
  imageAlt: "Norden i centrum 2026-12-26 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Nordiska börsveckan: Solstads nya lån och Vestas order",
  seoDescription: "Solstad Offshore tecknar nya låneavtal, Vestas offentliggör 272 MW i order den 22–23 december och svensk detaljhandel står stilla från oktober.",
  seoKeywords: [
    "Solstad Offshore refinansiering Normand Maximus",
    "Vestas orderingång december 2026",
    "SCB detaljhandel november 2026",
    "Norden i centrum veckan som gått"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "Veckan som gått",
      "refinansiering",
      "vindkraft",
      "detaljhandel"
    ],
    companies: [
      "Solstad Offshore",
      "Vestas"
    ],
    relatedNewsSlugs: [
      "norden-i-centrum-24-december-2026",
      "norden-i-centrum-22-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Solstad Offshore tecknade under julveckan nya låneavtal som ska ersätta befintliga skulder och finansiera ett fartygsköp. För Vestas kom flera nya vindkraftsbeställningar, där Italienordern som vi skrev om på julafton var en del av en större veckosumma.",
    "Den svenska detaljhandeln bjöd på två olika bilder: försäljningsvolymen var högre än för ett år sedan, men oförändrad jämfört med oktober."
  ],
  sections: [
    {
      heading: "Solstad tecknar nya lån för skulder och fartygsköp",
      paragraphs: [
        "Norska Solstad Offshore meddelade den 22 december att bolaget tecknat avtal om säkerställda lån på 230 miljoner amerikanska dollar och en separat kreditram på 20 miljoner dollar. Finansieringen förfaller under fjärde kvartalet 2030. Räntan på utnyttjade belopp är den rörliga dollarräntan SOFR plus 3,20 procentenheter.",
        "Av lånen ska 70 miljoner dollar användas för att refinansiera moderbolagets befintliga skuld, med planerat uttag i januari 2027. Omkring april ska 35 miljoner dollar användas för att ersätta lån i den brasilianska verksamheten. De återstående 125 miljonerna är avsedda för köpet av offshorefartyget Normand Maximus från Solstad Maritime, med planerat uttag i oktober 2027.",
        "Avtalet ger koncernen en finansieringsplan för skulderna och fartyget. Det betyder inte att hela beloppet har betalats ut eller att fartygsköpet är klart. Lånevillkoren medger utdelning bara om tillräcklig likviditet finns kvar efteråt; finansieringsbeskedet är inget utdelningsbeslut."
      ]
    },
    {
      heading: "Vestas Italienorder var en del av 272 megawatt",
      paragraphs: [
        "Vestas lista visar att bolaget den 22 december offentliggjorde 87 megawatt i Grekland, 67 i Tyskland och 37 i Sydkorea. Dagen därpå tillkom de italienska beställningarna på 81 megawatt. Tillsammans ger det 272 megawatt i offentliggjorda order under de två dagarna.",
        "Veckosumman visar att Italienbeskedet bara var en del av orderingången. Megawatt mäter turbinernas effekt, inte ordervärde eller marginal. Vestas uppger att den volym som inte meddelats separat ska redovisas i årsrapporten för 2026. Först då går det att bedöma kvartalets samlade ordervolym."
      ]
    },
    {
      heading: "Svenska butiker sålde mer än i fjol, men inte mer än i oktober",
      paragraphs: [
        "SCB:s preliminära novemberutfall visar att detaljhandelns försäljningsvolym var oförändrad från oktober efter kalender- och säsongsrensning. Mot november 2025 steg volymen 4,7 procent i kalenderkorrigerade tal. Båda jämförelserna är i fasta priser, så en prisökning räknas inte i sig som större försäljningsvolym.",
        "Dagligvaruhandeln exklusive Systembolaget ökade 0,7 procent jämfört med oktober, medan sällanköpshandeln stod stilla. Årsjämförelsen visar alltså ett högre försäljningsläge, men månadsutfallet visar ingen ny bred uppgång. SCB publicerar decemberutfallet den 29 januari 2027."
      ]
    }
  ],
  sources: [
    {
      href: "https://news.cision.com/solstad-offshore-asa/r/solstad-offshore-asa---agreement-for-refinancing-of-the-group-s-debt-and-financing-of-csv-normand-ma,c4440020",
      text: "Solstad Offshores börsmeddelande den 22 december om de undertecknade låneavtalen, fartygsköpet och villkoren för utdelning"
    },
    {
      href: "https://www.vestas.com/en/investor/announcements/wind-turbines-orders",
      text: "Vestas officiella orderlista med vindkraftsbeställningarna den 22 och 23 december och uppgift om när kvartalets övriga order redovisas"
    },
    {
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/foretagens-produktion-forsaljning-och-ekonomi--kortperiodisk-statistik/omsattning-inom-tjanstesektorn/pong/statistiknyhet/detaljhandelns-forsaljning-november-2026/",
      text: "SCB:s preliminära novemberutfall för detaljhandeln, branschtabell och publiceringsdatum för decemberstatistiken"
    }
  ]
};
