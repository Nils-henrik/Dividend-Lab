import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — 29 november 2026.
 * Editorial research cutoff: 2026-11-29T08:25:50+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://cdn.skfmediahub.skf.com/api/public/09eb05ae238e3e49/pdf_preview_medium/SKF_Vertevo_-_Final_typeset_prospectus_%2820261109%29_pdf_preview_medium.pdf
 * P0_SOURCE[primary]: https://about.clasohlson.com/sv/
 * P0_SOURCE[primary]: https://www.sivers-semiconductors.com/press/change-of-date-for-sivers-semiconductors-q3-2026-report-and-invitation-to-presentation/
 * P0_SOURCE[primary]: https://www.scb.se/en/finding-statistics/publishing-calendar/
 */
export const BORSSVERIGE_29_NOVEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-29-november-2026",
  slug: "borssverige-29-november-2026",
  title: "Veckan som kommer: SKF Vertevo börsnoteras – Clas Ohlson rapporterar",
  summary:
    "SKF Vertevo väntas börja handlas på Nasdaq Stockholm på tisdag. Sivers och Clas Ohlson rapporterar under veckan, som avslutas med SCB:s första inflationsestimat för november.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-11-29T08:25:51+01:00",
  url: "/news/borssverige-29-november-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-11-29.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-11-29.png",
  imageAlt: "BörsSverige 2026-11-29 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 5,
  seoTitle: "Veckan som kommer: SKF Vertevo, Clas Ohlson och inflation",
  seoDescription:
    "SKF Vertevo väntas börja handlas 1 december. Sivers och Clas Ohlson rapporterar, medan SCB:s inflationsestimat avslutar börsveckan.",
  seoKeywords: [
    "Stockholmsbörsen vecka 49",
    "SKF Vertevo börsnotering",
    "Clas Ohlson Q2 2026 2027",
    "Sivers Q3 2026",
    "svensk inflation november 2026",
    "BörsSverige"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "veckan som kommer",
      "börsnotering",
      "kvartalsrapporter",
      "inflation",
      "Stockholmsbörsen"
    ],
    companies: ["SKF", "SKF Vertevo", "Clas Ohlson", "Sivers Semiconductors"],
    tickers: ["SKF B", "SKFVER B", "CLAS B", "SIVE"],
    relatedNewsSlugs: [
      "borssverige-27-november-2026",
      "borssverige-26-november-2026",
      "borssverige-25-november-2026",
      "norden-i-centrum-29-november-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Veckan 30 november–4 december innehåller en ovanligt konkret förändring på Stockholmsbörsen: SKF Vertevo väntas börja handlas som självständigt bolag på tisdag efter avknoppningen från SKF. Därutöver kommer rapporter från Sivers Semiconductors och Clas Ohlson samt ett första officiellt inflationsestimat för november.",
    "Fredagens BörsSverige handlade om att svensk BNP ökade 0,5 procent i tredje kvartalet samtidigt som konsumentförtroendet försämrades. Nästa vecka blir en naturlig fortsättning: bolagsrapporterna ger nya efterfrågesignaler och fredagens inflationsdata kompletterar bilden av hushållens ekonomiska miljö.",
    "Söndagens artikel är en verifierad förhandsbild. Inga kommande rapportutfall, inflationssiffror eller kursreaktioner har antagits."
  ],
  sections: [
    {
      heading: "Tisdag: SKF Vertevo väntas börja handlas",
      paragraphs: [
        "SKF Vertevos prospekt anger den 1 december 2026 som förväntad första handelsdag på Nasdaq Stockholm. A- och B-aktien får kortnamnen SKFVER A respektive SKFVER B.",
        "Avknoppningen sker genom utdelning till SKF:s aktieägare. Varje femtal SKF-aktier av en viss serie berättigar till en SKF Vertevo-aktie av samma serie, med den 27 november som avstämningsdag. Prospektet avser ingen nyemission och någon utspädning uppstår därför inte genom själva utdelningen.",
        "SKF Vertevo hade en nettoomsättning på 23,69 miljarder kronor under de senaste tolv månaderna fram till den 30 september och 7 435 anställda. De beräknade transaktionskostnaderna för uppdelningen uppgår till cirka 3,0 miljarder kronor, inklusive separations- och noteringskostnader."
      ]
    },
    {
      heading: "Det marknaden behöver prissätta i ett fristående Vertevo",
      paragraphs: [
        "Vertevo blir ett renodlat fordonsbolag med egen ledning och kapitalallokering. Samtidigt är verksamheten känslig för fordonsproduktion, kundernas prispress och övergången från SKF:s etablerade varumärke till en egen identitet.",
        "Prospektet pekar också på likviditetsrisk i den nya aktien, särskilt i A-serien, och på att separationen medför betydande engångskostnader. För investerare blir den första handelsdagen därför startpunkten för en fristående värdering – inte ett resultatbesked.",
        "Någon förväntad kursnivå anges inte. Det som går att följa efter noteringen är faktisk handel, likviditet och hur marknaden värderar fordonsverksamheten separat från SKF:s industriverksamhet."
      ]
    },
    {
      heading: "Måndag och torsdag: två rapportkontroller",
      paragraphs: [
        "Sivers Semiconductors publicerar sin rapport för tredje kvartalet på måndag omkring klockan 18.00, följd av en webbpresentation 18.30. Bolaget flyttade rapporten från den 26 till den 30 november för att undvika den amerikanska Thanksgiving-helgen.",
        "Clas Ohlson har delårsrapporten för andra kvartalet 2026/2027 på kalendern den 3 december. Samma datum finns också försäljningssiffror för november i bolagets kalender.",
        "Rapporterna fyller olika roller. Sivers ger en kontroll av utvecklingen i ett mindre teknikbolag med inriktning mot fotonik och trådlösa lösningar, medan Clas Ohlson ger en mer direkt signal om nordisk konsumentefterfrågan inför julhandeln."
      ]
    },
    {
      heading: "Fredag: snabbestimatet för novemberinflationen",
      paragraphs: [
        "SCB publicerar snabbestimatet för konsumentprisindex i november fredagen den 4 december. SCB:s statistikpubliceringar sker normalt klockan 08.00 på vardagar.",
        "Den senaste fullständiga utgångspunkten är oktober, men söndagens artikel använder inga prognoser för november. Först när snabbestimatet är publicerat går det att slå fast om inflationstakten har stigit, sjunkit eller varit oförändrad.",
        "Tidigare under veckan publicerar SCB bland annat omsättningen i tjänstesektorn och detaljhandeln för oktober på måndag samt konjunkturindikatorer för november på onsdag."
      ]
    },
    {
      heading: "Vad är nytt jämfört med fredagen?",
      paragraphs: [
        "Fredagens BNP-utfall visade fortsatt svensk tillväxt, medan KI:s svagare konsumentförtroende lämnade en öppen fråga om hushållens efterfrågan. Clas Ohlsons rapport och försäljningssiffror kan ge en ny bolagsnära kontrollpunkt, men något svar finns ännu inte före söndagens cutoff.",
        "Minestos emissionsvillkor, som behandlades i torsdags, förändras inte av nästa veckas kalender. Aktien handlas enligt den verifierade marknadsagendan utan rätt till teckningsrätter från onsdagen, men dagens artikel upprepar inte emissionens redan publicerade huvudvillkor.",
        "Veckans tydligaste nya börshändelse är därför Vertevos separata notering. Den förändrar bolagsstrukturen på Stockholmsbörsen och skapar två fristående värderingsobjekt där det tidigare fanns ett."
      ]
    },
    {
      heading: "Det här följer vi under veckan",
      paragraphs: [
        "På tisdag följer vi att handeln i SKF Vertevo faktiskt inleds och hur likviditeten utvecklas. Kursrörelser ska beskrivas först när färsk marknadsdata har verifierats nära en kommande redaktionell cutoff.",
        "I Sivers och Clas Ohlson prioriteras redovisade intäkter, resultat, marginaler, kassaflöde och eventuell guidning. För Clas Ohlson blir även novemberförsäljningen en viktig kontroll av efterfrågan.",
        "På fredag är KPI- och KPIF-utfallen centrala. Först därefter går det att avgöra om inflationsbilden har förändrats och vad det kan betyda för svenska räntor, konsumentbolag och Stockholmsbörsen."
      ]
    }
  ],
  sources: [
    {
      text: "SKF Vertevos officiella prospekt med villkoren för utdelningen från SKF, förväntad första handelsdag, kortnamn, finansiell storlek och separationskostnader",
      href: "https://cdn.skfmediahub.skf.com/api/public/09eb05ae238e3e49/pdf_preview_medium/SKF_Vertevo_-_Final_typeset_prospectus_%2820261109%29_pdf_preview_medium.pdf"
    },
    {
      text: "Clas Ohlsons officiella investerarsida med kalendern för Q2-rapporten 2026/2027 och försäljningssiffrorna för november",
      href: "https://about.clasohlson.com/sv/"
    },
    {
      text: "Sivers Semiconductors officiella bolagsmeddelande om flytten av Q3-rapporten till den 30 november samt publicerings- och presentationstider",
      href: "https://www.sivers-semiconductors.com/press/change-of-date-for-sivers-semiconductors-q3-2026-report-and-invitation-to-presentation/"
    },
    {
      text: "SCB:s officiella publiceringskalender för veckan, inklusive KPI-snabbestimatet för november och övriga svenska statistikpubliceringar",
      href: "https://www.scb.se/en/finding-statistics/publishing-calendar/"
    }
  ]
};
