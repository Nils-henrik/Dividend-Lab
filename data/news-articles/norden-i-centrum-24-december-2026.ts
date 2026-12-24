import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — 24 december 2026.
 * Editorial research cutoff: 2026-12-24T08:03:16+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://mfn.se/a/eltel/eltel-tilldelas-kontrakt-vart-47-miljoner-euro-for-kraftinfrastruktur-till-atnorths-nya-datacenter-i-finland
 * P0_SOURCE[primary]: https://www.vestas.com/en/investor/announcements/wind-turbines-orders
 * P0_SOURCE[primary]: https://kommunikasjon.ntb.no/pressemelding/19186602/new-nok-180-million-order-for-gnss-on-board-units?lang=en&publisherId=4954260
 * P0_SOURCE[primary]: https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm
 */
export const NORDEN_I_CENTRUM_24_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-24-december-2026",
  slug: "norden-i-centrum-24-december-2026",
  title: "Eltel får datacenterorder på 47 miljoner euro – Vestas tar order i Italien",
  summary: "Eltel ska bygga elanslutningen till atNorths datacenter i finländska Salo. Vestas har nya vindkraftsorder i Italien och norska NORBIT får en följdorder värd cirka 180 miljoner norska kronor.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-24T08:03:47+01:00",
  url: "/news/norden-i-centrum-24-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-24.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-24.png",
  imageAlt: "Norden i centrum 2026-12-24 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 3,
  seoTitle: "Eltel tar datacenterorder i Finland – Vestas får Italiensorder",
  seoDescription: "Norden i centrum på julafton: Eltel får ett kraftkontrakt på 47 miljoner euro i Salo, Vestas säljer 81 MW och NORBIT får en följdorder.",
  seoKeywords: [
    "Eltel atNorth Salo 47 miljoner euro",
    "datacenter Finland elanslutning",
    "Vestas Italien 81 MW",
    "NORBIT order 180 miljoner norska kronor",
    "nordiska börser julafton"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "datacenter",
      "elnät",
      "vindkraft",
      "orderingång"
    ],
    companies: [
      "Eltel",
      "Vestas",
      "NORBIT"
    ],
    relatedNewsSlugs: [
      "norden-i-centrum-23-december-2026",
      "norden-i-centrum-22-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Stockholm, Köpenhamn och Helsingfors håller aktiehandeln stängd på julafton. Bland beskeden som kom efter onsdagens morgonöversikt finns ett nytt datacenterkontrakt: Eltel ska bygga kraftinfrastruktur åt atNorth i Salo i Finland för omkring 47 miljoner euro.",
    "Vestas har samtidigt offentliggjort italienska vindkraftsorder på sammanlagt 81 megawatt, och norska NORBIT har fått en ny order från en befintlig kund. Beskeden säger mer om framtida leveranser än om hur mycket bolagen tjänar på affärerna."
  ],
  sections: [
    {
      heading: "Eltel får bygga nätanslutningen i Salo",
      paragraphs: [
        "Eltels uppdrag omfattar en transformatorstation och anslutningen till elnätet, båda på 110 kilovolt. Bolaget beskriver det som sitt finländska dotterbolags största datacenterkontrakt hittills. Projekteringen är planerad att börja i januari 2027, byggarbetet i maj samma år och projektet väntas bli klart i slutet av 2028.",
        "I gårdagens Norden i centrum handlade atNorth-beskedet om Bravidas entreprenad i Kista. Den nya ordern gäller ett annat projekt och en annan del av investeringen: elförsörjningen fram till anläggningen i Salo. Den tillför därmed något konkret till bilden av vilka nordiska leverantörer som får uppdrag när datacenter byggs.",
        "De 47 miljonerna är kontraktsvärdet för Eltels uppdrag, inte en uppgift om vinst eller om hur mycket som redovisas under ett enskilt år. När projekteringen går över i byggfas är tidplanen och hur arbetet slår igenom i Eltels rapporter viktigare än att bara följa rubriksiffran."
      ]
    },
    {
      heading: "Vestas fyller på orderboken i Italien",
      paragraphs: [
        "Danska Vestas förde den 23 december upp nya italienska beställningar motsvarande 81 megawatt på sin lista över offentliggjorda order för fjärde kvartalet. Megawatt beskriver turbinernas effekt, inte affärens värde i pengar.",
        "Listan omfattar inte alla beställningar. Vestas anger att den volym som inte har offentliggjorts separat redovisas i årsrapporten för 2026. För den som vill avgöra hur starkt kvartalet blev är det den samlade orderingången, inte bara de enskilda pressmeddelandena, som är nästa kontrollpunkt."
      ]
    },
    {
      heading: "NORBIT får en ny order från en befintlig kund",
      paragraphs: [
        "Norska NORBITs affärsområde Connectivity ska leverera ombordenheter för satellitpositionering, så kallad GNSS. Bolaget uppskattar ordervärdet till 180 miljoner norska kronor men namnger inte kunden i beskedet.",
        "Leveranserna ska enligt bolagets plan börja i mars 2027 och vara klara under tredje kvartalet samma år. Att kunden beställer igen är nytt i sig; leveransplanen ger dessutom en tydligare hållpunkt än orderbeloppet för när affären ska genomföras."
      ]
    },
    {
      heading: "Julstängt på tre nordiska marknader",
      paragraphs: [
        "Nasdaqs kalender anger att aktiehandeln i Stockholm, Köpenhamn och Helsingfors är stängd både den 24 och den 25 december. Den här morgonöversikten beskriver därför bolagens besked och tidplaner, inte någon kursreaktion på julafton."
      ]
    }
  ],
  sources: [
    {
      text: "Eltels officiella pressmeddelande om ordervärdet, nätanslutningen i Salo och projektets tidplan",
      href: "https://mfn.se/a/eltel/eltel-tilldelas-kontrakt-vart-47-miljoner-euro-for-kraftinfrastruktur-till-atnorths-nya-datacenter-i-finland"
    },
    {
      text: "Vestas officiella orderlista med de italienska beställningarna och upplysningen om ej offentliggjord orderingång för fjärde kvartalet",
      href: "https://www.vestas.com/en/investor/announcements/wind-turbines-orders"
    },
    {
      text: "NORBITs officiella börsmeddelande om ordern från en befintlig kund, värde och leveransperiod",
      href: "https://kommunikasjon.ntb.no/pressemelding/19186602/new-nok-180-million-order-for-gnss-on-board-units?lang=en&publisherId=4954260"
    },
    {
      text: "Nasdaqs handelskalender för aktier i Stockholm, Köpenhamn och Helsingfors under julhelgen 2026",
      href: "https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm"
    }
  ]
};
