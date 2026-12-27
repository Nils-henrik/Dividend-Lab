import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — Veckan som kommer, 27 december 2026.
 * Editorial research cutoff: 2026-12-27T08:05:47+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.nasdaq.com/european-market-activity/trading-hours
 * P0_SOURCE[primary]: https://www.euronext.com/en/trading/trading-hours-holidays
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/publiceringskalendern/?period=Forward1Year&prodKod=HA0201
 * P0_SOURCE[primary]: https://www.ssb.no/en/varehandel-og-tjenesteyting/varehandel/statistikk/varehandelsindeksen
 */
export const NORDEN_I_CENTRUM_27_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-27-december-2026",
  slug: "norden-i-centrum-27-december-2026",
  title: "Veckan som kommer: Tre nordiska handelsdagar före nyår",
  summary: "Stockholm, Köpenhamn, Helsingfors och Oslo handlar måndag till onsdag. Svenska siffror för varuhandeln och norska detaljhandelssiffror står på kalendern före årsskiftet.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-27T08:06:19+01:00",
  url: "/news/norden-i-centrum-27-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-27.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-27.png",
  imageAlt: "Norden i centrum 2026-12-27 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Nordiska börser vid nyår 2026: öppettider och statistik",
  seoDescription: "Tre nordiska handelsdagar före nyår. SCB publicerar svensk varuhandel den 28 december och norska SSB uppdaterar handelsindex den 29 december.",
  seoKeywords: [
    "nordiska börser öppettider nyår 2026",
    "Oslobörsen nyårsafton 2026",
    "SCB handelsbalans november 2026",
    "norsk detaljhandel 29 december 2026"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "Veckan som kommer",
      "börsens öppettider",
      "utrikeshandel",
      "detaljhandel"
    ],
    relatedNewsSlugs: [
      "norden-i-centrum-26-december-2026",
      "norden-i-centrum-24-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Nyårsveckan bjuder på tre handelsdagar i Stockholm, Köpenhamn, Helsingfors och Oslo. Aktiehandeln är enligt börskalendrarna öppen måndag till onsdag, den 28–30 december, och stängd på nyårsafton och nyårsdagen.",
    "Två statistikbesked infaller på varsin handelsdag: svensk varuhandel på måndagen och en norsk uppdatering av handelsindex på tisdagen."
  ],
  sections: [
    {
      heading: "Onsdag är årets sista handelsdag",
      paragraphs: [
        "Alla fyra aktiemarknaderna håller stängt torsdag 31 december och fredag 1 januari. Oslobörsens kalender anger fulla handelsdagar måndag till onsdag.",
        "För Stockholm gäller det att skilja på aktier och räntor. Nasdaqs kalender anger halvdag för Stockholms räntemarknad onsdag 30 december, men inte för aktiehandeln. Den som lägger en order inför årsskiftet behöver därför kontrollera tiderna för rätt instrument."
      ]
    },
    {
      heading: "Måndag: SCB visar Sveriges varuhandel i november",
      paragraphs: [
        "SCB planerar att publicera export, import och handelsnetto för november kl. 08.00 den 28 december. Handelsnettot är skillnaden mellan värdet av varuexporten och värdet av varuimporten. Ett högre netto kan bero på starkare export men också på lägre import, så exporten och importen behöver läsas var för sig.",
        "SCB har också en separat publicering samma dag för oktober, med export och import i både löpande och fasta priser. Den uppdelningen hjälper läsaren att skilja förändringar i handelsvärdet från förändringar i volym. Blanda inte ihop oktoberunderlaget med måndagens nya handelsnetto för november."
      ]
    },
    {
      heading: "Tisdag: Ny norsk detaljhandelsstatistik",
      paragraphs: [
        "Efter lördagens genomgång av svenska butikssiffror kommer nästa datapunkt från Norge. Statistisk sentralbyrå uppdaterar sitt handelsindex den 29 december. I det senast publicerade utfallet ökade den norska detaljhandelns volym med 0,5 procent i oktober jämfört med september, säsongsrensat. Mot oktober föregående år låg volymen 0,4 procent lägre, kalenderkorrigerat.",
        "Det är två olika jämförelser. Läs därför månadsförändringen för att se om uppgången från september håller i sig, och årstakten för att sätta försäljningen i ett längre perspektiv. Måndagens svenska handelsnetto besvarar en annan fråga och kan inte användas som ett jämförbart mått på butikernas försäljning."
      ]
    }
  ],
  sources: [
    {
      href: "https://www.nasdaq.com/european-market-activity/trading-hours",
      text: "Nasdaqs officiella helgkalendrar för aktiehandeln i Stockholm, Köpenhamn och Helsingfors vid årsskiftet 2026–2027"
    },
    {
      href: "https://www.euronext.com/en/trading/trading-hours-holidays",
      text: "Euronexts kalendrar för Oslobörsens handelsdagar den 28–30 december och stängningen på nyårsafton och nyårsdagen"
    },
    {
      href: "https://www.scb.se/hitta-statistik/publiceringskalendern/?period=Forward1Year&prodKod=HA0201",
      text: "SCB:s publiceringskalender för november månads svenska varuexport, varuimport och handelsnetto den 28 december"
    },
    {
      href: "https://www.ssb.no/en/varehandel-og-tjenesteyting/varehandel/statistikk/varehandelsindeksen",
      text: "Statistisk sentralbyrås handelsindex med nästa publiceringsdatum och senast publicerade detaljhandelsvolym"
    }
  ]
};
