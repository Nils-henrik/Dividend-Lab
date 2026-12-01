import type { NewsArticle } from "@/types/news";

/**
 * Bolaget i fokus — Annexin Pharmaceuticals — 1 december 2026.
 * Editorial research cutoff: 2026-12-01T10:58:56+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://mfn.se/a/annexin-pharmaceuticals/annexin-bekraftar-positiva-kliniska-proof-of-concept-data-inom-diabetesretinopati-fran-fas-2a-studien-nexus
 * P0_SOURCE[primary]: https://mfn.se/a/annexin-pharmaceuticals/annexin-pharmaceuticals-delarsrapport-januari-september-2026
 */
export const BOLAGET_I_FOKUS_ANNEXIN_1_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "bolaget-i-fokus-1-december-2026",
  slug: "bolaget-i-fokus-1-december-2026",
  title: "Bolaget i fokus: Annexin når tidig effektsignal – tre patienter sätter gränsen",
  summary:
    "Annexins fas 2a-studie når sin fördefinierade proof-of-concept-milstolpe i diabetesretinopati. Signalerna är lovande, men bygger på tre patienter i en öppen studie utan kontrollgrupp.",
  category: "company",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-01T10:58:57+01:00",
  url: "/news/bolaget-i-fokus-1-december-2026",
  featured: true,
  readingMinutes: 5,
  seoTitle: "Annexin når proof of concept i NEXUS – tre patienter",
  seoDescription:
    "Annexin rapporterar positiva fas 2a-signaler för vanexin i diabetesretinopati. Vi granskar resultaten, studiens begränsningar, kassan och nästa steg.",
  seoKeywords: [
    "Annexin Pharmaceuticals NEXUS",
    "vanexin diabetesretinopati",
    "Annexin proof of concept",
    "ANNX aktie",
    "fas 2a studie",
    "Bolaget i fokus"
  ],
  internalLinking: {
    topics: [
      "Bolaget i fokus",
      "klinisk studie",
      "fas 2a",
      "diabetesretinopati",
      "bioteknik",
      "finansiering"
    ],
    companies: ["Annexin Pharmaceuticals"],
    tickers: ["ANNX"],
    relatedNewsSlugs: [
      "bolaget-i-fokus-30-november-2026",
      "bolaget-i-fokus-26-november-2026",
      "borssverige-1-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Annexin Pharmaceuticals har nått den fördefinierade proof-of-concept-milstolpen i diabetesretinopati-delen av fas 2a-studien NEXUS. Samtliga tre utvärderade patienter uppfyllde protokollets kriterier för effektsignal efter behandling med läkemedelskandidaten vanexin.",
    "Det är en viktig klinisk milstolpe för det svenska First North-bolaget, men inte ett effektbevis i en registreringsgrundande studie. NEXUS är öppen, saknar placebo- eller jämförelsegrupp och den aktuella kohorten omfattar bara tre patienter.",
    "Annexin har inte behandlats i dagens Norden- eller BörsSverige-artiklar, som fokuserade på konkursbesked, Sivers och SKF Vertevo. Dagens fokus ger därför en ny bolagsvinkel, där den kliniska signalen måste vägas mot både studiedesignen och en kort finansieringshorisont."
  ],
  sections: [
    {
      heading: "Tre av tre patienter nådde protokollets effektskriterier",
      paragraphs: [
        "Diabetesretinopati-kohorten omfattade tre patienter med olika sjukdomsstadier: mild respektive måttlig icke-proliferativ diabetesretinopati samt proliferativ sjukdom. De behandlades med 4 milligram vanexin per dag som en 30 minuter lång intravenös infusion under fem dagar.",
        "Samtliga tre uppfyllde de protokollstipulerade kriterierna för effektsignal. Bolaget rapporterar stabila värden på Diabetic Retinopathy Severity Scale, bevarad central näthinnestruktur och tecken på förbättrad kapillär genomblödning, minskat kärlläckage och minskade retinala blödningar.",
        "De fem infusionerna slutfördes utan behandlingsbegränsande biverkningar, dosavbrott eller infusionsrelaterade reaktioner. Patienterna följdes till och med dag 120."
      ]
    },
    {
      heading: "De största procenttalen kommer från enskilda patienter",
      paragraphs: [
        "Hos patienten med proliferativ sjukdom ökade blodflödet i det djupa kapillära plexat med mer än 160 procent enligt bolagets OCTA-mätning. Hos patienten med måttlig icke-proliferativ sjukdom minskade det vaskulära läckaget bilateralt med cirka 40 procent vid dag 30 och med cirka 70–80 procent vid senare besök.",
        "Systemisk tillförsel exponerar båda ögonen för vanexin. Bilaterala förbättringar var tydligast hos en patient, medan de två andra visade kvantifierade perfusionsförbättringar i det studerade ögat och stabila fynd i det andra.",
        "Procentsiffrorna ska inte läsas som ett genomsnitt för en större patientgrupp. De beskriver individuella observationer i en explorativ kohort och kan därför inte ensamma fastställa behandlingens storlek eller hur ofta effekten uppstår."
      ]
    },
    {
      heading: "Varför resultaten är lovande men fortfarande preliminära",
      paragraphs: [
        "NEXUS är en öppen och adaptiv fas 2a-studie utan placebogrupp eller jämförelse med annan behandling. Varken patienterna eller prövarna var alltså blindade för behandlingen, och tre patienter ger inget robust underlag för statistiska slutsatser om effekt.",
        "Bolaget uppger dessutom att data fortfarande är föremål för slutlig kvalitetskontroll och stängning av databasen. Det innebär att den fullständiga analysen ännu inte är färdig.",
        "Det nya jämfört med den tidigare rekryteringsuppdateringen är att 120-dagarsobservationerna nu har passerat studiens fördefinierade proof-of-concept-kriterier. Nästa utvecklingsbeslut behöver ändå stödjas av större, kontrollerade studier och en fastställd doseringsstrategi."
      ]
    },
    {
      heading: "Effekten avtog – upprepad dosering blir nästa fråga",
      paragraphs: [
        "De observerade effekterna kvarstod enligt bolaget i flera månader men avtog gradvis mellan dag 90 och dag 120. Annexin ser därför en biologisk grund för att pröva upprepade behandlingsomgångar i kommande studier.",
        "Det är både en möjlighet och en viktig osäkerhet. En upprepad regim kan ge längre effekt, men den måste utvärderas på nytt för säkerhet, dosintervall, klinisk nytta och praktisk användning.",
        "Vanexin är ett rekombinant humant Annexin A5-protein. Programmet utvecklas även för retinal venocklusion, där bolaget prövar vanexin efter en inledande anti-VEGF-injektion."
      ]
    },
    {
      heading: "Kassan räckte enligt Q3-rapporten till februari",
      paragraphs: [
        "Annexin hade 14,436 MSEK i likvida medel vid utgången av september. Kassaflödet från den löpande verksamheten var minus 9,954 MSEK i tredje kvartalet och minus 31,742 MSEK för årets första nio månader.",
        "I Q3-rapporten bedömde bolaget att likviditeten räcker till slutet av februari 2027. En företrädesemission under sommaren tillförde 19,9 MSEK, men Annexin uppgav samtidigt att ett aktivt arbete pågår för att säkra framtida finansiering.",
        "Den kliniska milstolpen kan stärka partnerdialoger, men den tar inte bort finansieringsrisken. Ett licensavtal, nytt kapital eller annan finansieringslösning måste verifieras separat och kan inte förutsättas från proof-of-concept-beskedet."
      ]
    },
    {
      heading: "Vad händer härnäst?",
      paragraphs: [
        "I december väntas 30-dagarsdata från tre patienter med retinal venocklusion som fått vanexin efter en första anti-VEGF-behandling. Den uppdateringen ska fokusera på säkerhet, tolerabilitet och effektsignaler.",
        "Ett Type C-möte med amerikanska FDA planeras till tidigt under första kvartalet 2027 för att diskutera fortsatt studiedesign och behandlingsstrategi inför fas 2b och fas 3. Den sista patientens 120-dagarsuppföljning väntas också slutföras under Q1.",
        "Topline-data från hela NEXUS-studien väntas i slutet av första kvartalet 2027. För investerare är de viktigaste kontrollpunkterna större och mer jämförbara patientdata, FDA:s återkoppling samt en verifierad finansieringslösning bortom februari."
      ]
    }
  ],
  sources: [
    {
      text: "Annexin Pharmaceuticals officiella pressmeddelande den 30 november 2026 med proof-of-concept-data, säkerhetsobservationer, studiedesign och kommande milstolpar i NEXUS",
      href: "https://mfn.se/a/annexin-pharmaceuticals/annexin-bekraftar-positiva-kliniska-proof-of-concept-data-inom-diabetesretinopati-fran-fas-2a-studien-nexus"
    },
    {
      text: "Annexin Pharmaceuticals officiella Q3-rapport för januari–september 2026 med kassaflöde, likvida medel, finansieringshorisont och kliniska kontrollpunkter",
      href: "https://mfn.se/a/annexin-pharmaceuticals/annexin-pharmaceuticals-delarsrapport-januari-september-2026"
    }
  ]
};
