import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — 28 december 2026.
 * Editorial research cutoff: 2026-12-28T08:04:07+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.mfn.se/one/a/unlimit-group/unlimit-group-a-s-nedjusterer-forventningerne-til-2026-e0a4e01a.iframe
 * P0_SOURCE[primary]: https://www.mfn.se/one/a/unlimit-group/unlimit-group-a-s-strategisk-fokus-pa-koncepter-baseret-pa-egen-softwareplatform-2c254233.iframe
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/utrikeshandel/utrikeshandel-med-varor/
 */
export const NORDEN_I_CENTRUM_28_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-28-december-2026",
  slug: "norden-i-centrum-28-december-2026",
  title: "Unlimit sänker prognosen – svensk varuhandel i fokus",
  summary: "Danska Unlimit Group räknar nu med negativt EBITDA och negativt kassaflöde från verksamheten för 2026. I Sverige riktas blicken mot SCB:s uppdatering av varuhandeln.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-28T08:04:37+01:00",
  url: "/news/norden-i-centrum-28-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-28.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-28.png",
  imageAlt: "Norden i centrum 2026-12-28 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Unlimit sänker prognosen för 2026 – SCB:s varuhandel",
  seoDescription: "Unlimit Group väntar negativt EBITDA och negativt rörelsekassaflöde för 2026. I Sverige aviserar SCB nya siffror för varuhandeln den 28 december.",
  seoKeywords: [
    "Unlimit Group prognos 2026",
    "Unlimit aiOS testbutiker",
    "SCB varuhandel december 2026",
    "Norden i centrum 28 december"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "vinstvarning",
      "kassaflöde",
      "utrikeshandel"
    ],
    companies: [
      "Unlimit Group"
    ],
    relatedNewsSlugs: [
      "norden-i-centrum-27-december-2026",
      "norden-i-centrum-26-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Danska Unlimit Group sänkte sin prognos på söndagseftermiddagen. Bolaget räknar nu med både negativt EBITDA, det vill säga rörelseresultat före avskrivningar, och negativt kassaflöde från den löpande verksamheten för 2026.",
    "I Sverige är SCB:s uppdatering av varuhandeln måndagens bevakningspunkt. Det senast verifierade utfallet visar ett underskott i oktober. Det nya utfallet behöver läsas med både exporten och importen i blickfånget."
  ],
  sections: [
    {
      heading: "Senare order gör att Unlimit missar sina tidigare förväntningar",
      paragraphs: [
        "I halvårsrapporten räknade Unlimit med positivt EBITDA vid räkenskapsårets slut och med positivt kassaflöde från verksamheten inom två månader. Bolaget anger nu att de förväntningarna inte infrias eftersom orderingången under andra halvåret kom senare än väntat. Beskedet gäller prognosen, inte ett färdigt bokslut.",
        "Unlimit ser också över målet om sammanlagt 500 miljoner danska kronor i omsättning till och med 2028. Bolaget räknar med att målet justeras ned, men har ännu inte angett någon ny nivå. Uppdaterade förväntningar aviseras i januari 2027 och en investeraruppdatering är planerad till den 28 januari."
      ]
    },
    {
      heading: "Butikstesterna förutsätter avtal",
      paragraphs: [
        "I ett separat besked säger Unlimit att bolaget ska fokusera på lösningar som bygger på den egna mjukvaruplattformen aiOS. De första testerna med butikskedjor i Danmark väntas under första kvartalet 2027, förutsatt att avtal tecknas. Utvecklingen är inte klar. Nästa sak att följa är därför om dialogen leder till avtal och när testerna faktiskt kan starta."
      ]
    },
    {
      heading: "SCB:s handelsstatistik: oktoberutfallet är jämförelsepunkten",
      paragraphs: [
        "Gårdagens Norden i centrum pekade ut dagens svenska varuhandel som en av nyårsveckans datapunkter. SCB:s produktsida anger den 28 december som nästa publiceringsdag. Vid faktakontrollen var oktober det senaste verifierade utfallet: exporten uppgick till 207,9 miljarder kronor och importen till 209,5 miljarder, vilket gav ett underskott på 1,6 miljarder kronor.",
        "När nästa utfall finns går det att se om underskottet består. En förbättring i handelsnettot behöver inte betyda att exporten har ökat; den kan också bero på att importen har minskat. Därför är det de båda flödena, inte bara saldot, som ger svaret."
      ]
    }
  ],
  sources: [
    {
      href: "https://www.mfn.se/one/a/unlimit-group/unlimit-group-a-s-nedjusterer-forventningerne-til-2026-e0a4e01a.iframe",
      text: "Unlimit Groups börsmeddelande den 27 december om sänkta prognoser för 2026, omsättningsmålet och nästa investeraruppdatering"
    },
    {
      href: "https://www.mfn.se/one/a/unlimit-group/unlimit-group-a-s-strategisk-fokus-pa-koncepter-baseret-pa-egen-softwareplatform-2c254233.iframe",
      text: "Unlimit Groups separata börsmeddelande om plattformen aiOS och villkoren för planerade butikstester"
    },
    {
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/utrikeshandel/utrikeshandel-med-varor/",
      text: "SCB:s produktsida för utrikeshandel med varor, med oktoberutfallet och den aviserade publiceringen den 28 december"
    }
  ]
};
