import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — 23 december 2026.
 * Editorial research cutoff: 2026-12-23T08:25:10+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://storage.mfn.se/cff98d32-4bcb-497f-8049-19efece25dd2/viscaria-obtains-credit-approval-for-usd-535-million-in-underwritten-project-financing-and-announces-intended-share-issues-of-approximately-sek-1-250-million-in-total.pdf
 * P0_SOURCE[primary]: https://mfn.se/a/emilshus/emilshus-tar-steget-in-i-goteborgsregionen-forvarvar-fastigheter-for-894-miljoner-kronor
 * P0_SOURCE[primary]: https://mfn.se/cis/a/skanska/skanska-to-carry-out-work-at-sjolunda-wastewater-treatment-plant-in-malmo-sweden-for-about-sek-490m-453fd321
 */
export const BORSSVERIGE_23_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-23-december-2026",
  slug: "borssverige-23-december-2026",
  title: "Viscaria säkrar 535 miljoner dollar – men behöver 1,25 miljarder i nytt kapital",
  summary:
    "Viscaria har fått kreditgodkännande för 535 miljoner dollar i projektfinansiering men planerar samtidigt nyemissioner på cirka 1,25 miljarder kronor. Emilshus köper fastigheter för 894 miljoner och Skanska får ett VA-uppdrag värt cirka 490 miljoner.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-23T08:25:11+01:00",
  url: "/news/borssverige-23-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-23.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-23.png",
  imageAlt: "BörsSverige 2026-12-23 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 5,
  seoTitle: "Viscaria säkrar finansiering – planerar emissioner på 1,25 miljarder",
  seoDescription:
    "BörsSverige 23 december: Viscaria får kreditgodkännande för 535 miljoner dollar, Emilshus köper fastigheter och Skanska får en VA-order.",
  seoKeywords: [
    "Viscaria projektfinansiering",
    "Viscaria nyemission 2027",
    "Viscaria 535 miljoner dollar",
    "Emilshus Göteborg 894 miljoner",
    "Skanska Sjölunda 490 miljoner",
    "Stockholmsbörsen idag",
    "BörsSverige"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "projektfinansiering",
      "nyemission",
      "koppargruvor",
      "fastighetsförvärv",
      "infrastruktur",
      "orderingång"
    ],
    companies: ["Gruvaktiebolaget Viscaria", "Fastighetsbolaget Emilshus", "Skanska"],
    tickers: ["COPP", "EMIL B", "SKA B"],
    relatedNewsSlugs: [
      "norden-i-centrum-22-december-2026",
      "borssverige-22-december-2026",
      "borssverige-21-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Viscaria står för onsdagsmorgonens mest materiella nya svenska börsbesked. Bolaget har fått ett kreditgodkänt och garanterat erbjudande från Société Générale om 535 miljoner dollar i projektfinansiering för koppargruvan i Kiruna, under sedvanliga kreditvillkor.",
    "Samtidigt har kapitalbehovet blivit tydligare. Viscaria uppskattar projektkostnaden till omkring 11 miljarder kronor och planerar en riktad emission på cirka 225 miljoner kronor följd av en företrädesemission på cirka 1 025 miljoner kronor.",
    "Emilshus köper dessutom 19 fastigheter i Göteborgsregionen för 894 miljoner kronor och Skanska får arbeten vid Sjölunda avloppsreningsverk till ett värde av cirka 490 miljoner kronor. Ingen kursreaktion beskrivs före Stockholmsbörsens öppning."
  ],
  sections: [
    {
      heading: "Viscaria får kreditgodkännande för 535 miljoner dollar",
      paragraphs: [
        "Société Générales erbjudande omfattar 475 miljoner dollar i senior projektfinansiering och 60 miljoner dollar som stöd för en kostnadsreserv på totalt 100 miljoner dollar. Erbjudandet är kreditgodkänt och garanterat men fortfarande villkorat av bland annat slutlig due diligence och kreditbeslut från exportkreditinstitut och övriga banker.",
        "ING:s kreditbeslut väntas enligt bolaget i mitten av januari 2027. Beslut från exportkreditinstituten Euler Hermes och Finnvera samt syndikatbankerna väntas också i januari.",
        "Det innebär att finansieringen har tagit ett stort steg framåt, men den är ännu inte helt ovillkorad eller utbetald. För investerare blir de återstående kreditbesluten och slutdokumentationen nästa kontrollpunkter."
      ]
    },
    {
      heading: "Projektkostnaden sätts till cirka 11 miljarder kronor",
      paragraphs: [
        "Viscaria uppskattar nu den totala projektkostnaden till omkring 11 miljarder kronor. Av detta ska cirka 6,3 miljarder finansieras med eget kapital och 475 miljoner dollar, motsvarande cirka 4,8 miljarder kronor enligt bolagets beräkning, med senior skuld.",
        "Det ytterligare kapitalbehovet uppgår till cirka 1 miljard kronor. Av beloppet avser 400 miljoner kronor bolagets del av kostnadsreserven, medan 600 miljoner kronor kopplas till allmänna kostnadsökningar och ytterligare investeringar.",
        "Därutöver vill bolaget ta in 250 miljoner kronor för fortsatt prospektering. Sammantaget förklarar det de planerade emissionerna på cirka 1,25 miljarder kronor."
      ]
    },
    {
      heading: "Riktad emission följs av företrädesemission",
      paragraphs: [
        "Styrelsen avser att under första kvartalet 2027 genomföra en riktad emission på cirka 225 miljoner kronor till InfraVia. Emissionen får omfatta högst 14,5 miljoner aktier och teckningskursen är satt till 15,50 kronor per aktie.",
        "Därefter planeras en företrädesemission på cirka 1 025 miljoner kronor. De fullständiga villkoren och tidsplanen ska offentliggöras när styrelsen fattar beslut med stöd av ett kommande stämmobemyndigande.",
        "De två största ägarna, TomEnterprise och InfraVia, har åtagit sig att teckna sina respektive andelar och lämnat garantiåtaganden som tillsammans täcker resterande del av företrädesemissionen, med förbehåll för villkoren. Garantiprovisionen är 1,5 procent på garanterade belopp utöver ägarnas egna andelar."
      ]
    },
    {
      heading: "Gårdagens finansieringsfråga får ett konkret svar",
      paragraphs: [
        "Tisdagens Norden i centrum tog upp Viscarias kopparavtal med Boliden och pekade ut finansieringen och byggstarten som centrala frågor. Det nya beskedet ger nu ett konkret svar på finansieringsstrukturen: bankskuld, kostnadsreserv och ytterligare eget kapital kombineras.",
        "Svaret är samtidigt inte slutligt. Kreditpaketet har kvar villkor och emissionerna kräver formella beslut. Det nya kapitalbehovet innebär dessutom en kommande utspädning vars exakta omfattning inte kan fastställas innan villkoren för företrädesemissionen är publicerade.",
        "Den viktiga förändringen mot tidigare läge är därför dubbel: sannolikheten för en komplett finansieringslösning har ökat, men aktieägarna får också ett tydligare besked om hur mycket nytt eget kapital som krävs."
      ]
    },
    {
      heading: "Emilshus köper 19 fastigheter för 894 miljoner",
      paragraphs: [
        "Emilshus förvärvar 19 fastigheter, huvudsakligen inom lätt industri, i Göteborg, Mölndal och Härryda. Köpeskillingen är 894 miljoner kronor och säljare är Revelop.",
        "Fastigheterna har en uthyrningsbar area på 48 317 kvadratmeter, ett årligt hyresvärde på 76 miljoner kronor och en ekonomisk uthyrningsgrad på 97 procent. Den genomsnittliga återstående hyrestiden är 3,9 år.",
        "Affären är villkorad av godkännande från Inspektionen för strategiska produkter och tillträde planeras till den 1 februari 2027. Efter de kommunicerade decemberförvärven uppger Emilshus att fastighetsvärdet uppgår till 16 miljarder kronor efter genomförda tillträden."
      ]
    },
    {
      heading: "Skanska får VA-arbeten värda cirka 490 miljoner",
      paragraphs: [
        "Skanska och VINCI har tecknat flera avtal med VA SYD om arbeten kopplade till utbyggnaden av Sjölunda avloppsreningsverk i Malmö. Skanskas andel av kontraktsvärdet är cirka 490 miljoner kronor.",
        "Beloppet ska tas upp i Skanskas svenska orderingång för fjärde kvartalet 2026. Arbetena omfattar bland annat förberedelser för två cirka fyra kilometer långa utsläppsledningar, grundläggning, markarbeten och utbyggnad av högspänningsförsörjningen.",
        "Projektet genomförs i samverkan och den nya anläggningen väntas stå färdig 2035. En central kontrollpunkt är miljötillståndet för MAXIMA-projektet, som väntas under 2027."
      ]
    },
    {
      heading: "Vad följer vi härnäst?",
      paragraphs: [
        "För Viscaria följs ING:s, Euler Hermes, Finnveras och syndikatbankernas kreditbeslut i januari, den extra bolagsstämman samt de fullständiga villkoren för företrädesemissionen. För Emilshus är myndighetsgodkännandet och tillträdet den 1 februari nästa steg.",
        "För Skanska följs miljötillståndet och hur arbetet fördelas över den långa genomförandetiden. Ordervärdet beskriver kontraktets storlek men säger inte ensamt något om marginalen.",
        "Det separata rapportsvepet gav ingen större svensk delårsrapport före cutoff som vägde tyngre än Viscarias finansieringsbesked, Emilshus förvärv eller Skanskas order. Dagens Munters- och Bravida-besked behandlas redan i Norden i centrum och upprepas därför inte här."
      ]
    }
  ],
  sources: [
    {
      text: "Viscarias officiella pressmeddelande den 22 december 2026 om det kreditgodkända finansieringserbjudandet, projektkostnaden, kapitalbehovet och de planerade emissionerna",
      href: "https://storage.mfn.se/cff98d32-4bcb-497f-8049-19efece25dd2/viscaria-obtains-credit-approval-for-usd-535-million-in-underwritten-project-financing-and-announces-intended-share-issues-of-approximately-sek-1-250-million-in-total.pdf"
    },
    {
      text: "Emilshus officiella pressmeddelande den 23 december 2026 om fastighetsförvärvet i Göteborgsregionen, köpeskillingen, hyresvärdet och villkoren",
      href: "https://mfn.se/a/emilshus/emilshus-tar-steget-in-i-goteborgsregionen-forvarvar-fastigheter-for-894-miljoner-kronor"
    },
    {
      text: "Skanskas officiella pressmeddelande den 23 december 2026 om VA-arbetena vid Sjölunda, ordervärdet, omfattningen och tidplanen",
      href: "https://mfn.se/cis/a/skanska/skanska-to-carry-out-work-at-sjolunda-wastewater-treatment-plant-in-malmo-sweden-for-about-sek-490m-453fd321"
    }
  ]
};
