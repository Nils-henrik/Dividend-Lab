import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — 25 december 2026.
 * Editorial research cutoff: 2026-12-25T07:59:31+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://live.euronext.com/en/markets/oslo/equities/company-news
 * P0_SOURCE[primary]: https://www.mfn.se/cis/a/beowulf-mining/beowulf-update-on-financing-and-extension-of-maturity-of-convertible-loan-notes-4a668f3c.iframe
 * P0_SOURCE[primary]: https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm
 */
export const NORDEN_I_CENTRUM_25_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-25-december-2026",
  slug: "norden-i-centrum-25-december-2026",
  title: "Vow får återvinningsorder på 4,2 miljoner euro – Beowulf får mer tid",
  summary: "Norska Vow får ett kontrakt för däckåtervinning i Storbritannien. Spotlightnoterade Beowulf Mining flyttar förfallet på sina konvertibler till januari, men har ännu inte presenterat något refinansieringsavtal.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-25T08:00:00+01:00",
  url: "/news/norden-i-centrum-25-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-25.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-25.png",
  imageAlt: "Norden i centrum 2026-12-25 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Vows återvinningsorder och Beowulfs lånefrist | Norden i centrum",
  seoDescription: "Norden i centrum på juldagen: Vow får ett kontrakt på 4,2 miljoner euro och Beowulf flyttar konvertibellånens förfall till januari.",
  seoKeywords: [
    "Vow Industries däckåtervinning Storbritannien",
    "Vow kontrakt 4,2 miljoner euro",
    "Beowulf Mining refinansiering januari 2027",
    "nordiska börser juldagen"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "industriell återvinning",
      "orderingång",
      "refinansiering",
      "konvertibellån"
    ],
    companies: [
      "Vow",
      "Beowulf Mining"
    ],
    tickers: [
      "VOW",
      "BEO"
    ],
    relatedNewsSlugs: [
      "norden-i-centrum-24-december-2026",
      "norden-i-centrum-23-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Två bolagsbesked från julafton sticker ut inför nästa handelsdag. Oslo-noterade Vow meddelade på kvällen att Vow Industries fått ett kontrakt på 4,2 miljoner euro för ett brittiskt projekt inom däckåtervinning i industriell skala. Beowulf Mining, som handlas på svenska Spotlight, har avtalat med sin långivare om en månads längre löptid på befintliga konvertibler.",
    "Aktiehandeln i Stockholm, Köpenhamn och Helsingfors håller stängt på juldagen enligt Nasdaq. Det nya sedan gårdagens genomgång är alltså bolagens affärs- och finansieringsbesked, inte någon ny kursreaktion."
  ],
  sections: [
    {
      heading: "Vow får en beställning för däckåtervinning i industriell skala",
      paragraphs: [
        "Vow ASA offentliggjorde kontraktet via Oslobörsen den 24 december klockan 18.35. Affären gäller Vow Industries och ett brittiskt projekt för återvinning av däck. Kontraktsvärdet är 4,2 miljoner euro.",
        "Det konkreta beskedet är att Vow har fått ett uppdrag för ett projekt i industriell skala. Kontraktsvärdet visar storleken på beställningen, men är inte detsamma som kvartalsintäkter eller vinst. Nästa sak att följa är när projektet ska levereras och när ordern börjar synas i bolagets rapportering."
      ]
    },
    {
      heading: "Beowulf flyttar förfallet till den 24 januari",
      paragraphs: [
        "Beowulf Mining och långivaren Alumni Capital har flyttat förfallodagen för de befintliga konvertibellånen från den 24 december 2026 till den 24 januari 2027. Lånen gavs ut i december 2025. Beowulf är noterat på brittiska AIM och handlas på Spotlight under kortnamnet BEO.",
        "Förlängningen ger bolaget ytterligare en månad att förhandla. Beowulf uppgav att diskussionerna med flera parter var långt gångna men att det inte fanns något finansieringsavtal när beskedet publicerades. För aktieägarna är den skillnaden avgörande: den gamla förfallodagen flyttas, men förlängningen tillför i sig inte nytt kapital.",
        "Nästa kontrollpunkt är om bolaget presenterar ett avtal före den nya förfallodagen och på vilka villkor. Fram till ett sådant besked går det inte att bedöma hur en ny finansiering skulle påverka befintliga aktieägare."
      ]
    }
  ],
  sources: [
    {
      text: "Euronexts börsmeddelandelista för Oslo, med Vow ASA:s kontraktsbesked den 24 december kl. 18.35",
      href: "https://live.euronext.com/en/markets/oslo/equities/company-news"
    },
    {
      text: "Beowulf Minings regulatoriska besked om förlängning av konvertibellån och status för refinansieringen",
      href: "https://www.mfn.se/cis/a/beowulf-mining/beowulf-update-on-financing-and-extension-of-maturity-of-convertible-loan-notes-4a668f3c.iframe"
    },
    {
      text: "Nasdaqs officiella aktiekalender för Stockholm, Köpenhamn och Helsingfors på juldagen 2026",
      href: "https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm"
    }
  ]
};
