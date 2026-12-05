import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — Veckan som gått — 5 december 2026.
 * Editorial research cutoff: 2026-12-05T08:18:13+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.scb.se/en/finding-statistics/statistics-by-subject-area/prices-and-economic-trends/price-statistics/consumer-price-index-cpi/pong/statistical-news/cpi-flash-estimate-november-2026/
 * P0_SOURCE[primary]: https://www.volvocars.com/intl/media/press-releases/ED22C22650C11324/
 * P0_SOURCE[primary]: https://powercellgroup.com/press-releases/powercell-signs-sek-73-million-follow-on-contract-with-lh2-shipping-for-two-additional-hydrogen-powered-vessels/
 * P0_SOURCE[primary]: https://news.cision.com/minesto-ab/r/minesto-resolves-on-a-rights-issue-of-approximately-sek-130-million-and-announces-final-terms,c4429456
 */
export const BORSSVERIGE_5_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-5-december-2026",
  slug: "borssverige-5-december-2026",
  title: "Veckan som gått: Inflation stiger till 1,9 procent – Volvo Cars tappar volym",
  summary:
    "Svensk KPI- och KPIF-inflation steg till 1,9 procent i november. Samtidigt minskade Volvo Cars försäljning 17 procent, PowerCell fick en order på 73 MSEK och Minesto går mot en företrädesemission på cirka 130 MSEK.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-05T08:18:14+01:00",
  url: "/news/borssverige-5-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-05.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-05.png",
  imageAlt: "BörsSverige 2026-12-05 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 5,
  seoTitle: "Veckan som gått: Svensk inflation 1,9 procent och Volvo Cars",
  seoDescription:
    "Svensk inflation steg till 1,9 procent. Volvo Cars tappade volym men ökade elbilsförsäljningen, medan PowerCell och Minesto gav nya besked.",
  seoKeywords: [
    "svensk inflation november 2026",
    "KPIF 1,9 procent",
    "Volvo Cars försäljning",
    "PowerCell order",
    "Minesto företrädesemission",
    "Veckan som gått"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "Veckan som gått",
      "inflation",
      "bilförsäljning",
      "vätgas",
      "företrädesemission"
    ],
    companies: ["Volvo Cars", "PowerCell Sweden", "Minesto"],
    tickers: ["VOLCAR B", "PCELL", "MINEST"],
    relatedNewsSlugs: [
      "borssverige-4-december-2026",
      "borssverige-3-december-2026",
      "norden-i-centrum-5-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Veckans svenska börsbild avslutades med en tydlig makrosignal. SCB:s preliminära novemberutfall visade att både KPI- och KPIF-inflationen steg till 1,9 procent. För KPIF var det en uppgång från 1,1 procent i oktober.",
    "Bland bolagen gav Volvo Cars en tudelad försäljningsbild: totalvolymen föll, men försäljningen av helt eldrivna bilar ökade. PowerCell tog samtidigt en ny marin följdorder, medan Minestos finansiering flyttade fokus till emissionsvillkor och utspädning.",
    "Lördagens BörsSverige sammanfattar de viktigaste svenska beskeden som inte redan står i centrum i dagens nordiska veckosvep. Några kursrörelser anges inte eftersom marknaden är stängd."
  ],
  sections: [
    {
      heading: "Inflationen stiger – men kärnmåttet är fortsatt lågt",
      paragraphs: [
        "SCB:s snabbestimat visar att KPI-inflationen steg från 0,9 procent i oktober till 1,9 procent i november. Månadsförändringen var 0,6 procent. Även KPIF, måttet som Riksbanken använder som målvariabel, steg till 1,9 procent från 1,1 procent och ökade 0,6 procent under månaden.",
        "Bilden är samtidigt mindre entydig under ytan. KPIF exklusive energi steg bara från 0,1 till 0,2 procent i årstakt, medan månadsförändringen var minus 0,5 procent. Det innebär att rubriksiffran ligger nära Riksbankens mål, men att den underliggande prisökningstakten enligt snabbmåttet fortfarande är låg.",
        "Utfallet är preliminärt. SCB publicerar de ordinarie och mer detaljerade novembertalen den 11 december. För svenska räntor, kronan och räntekänsliga aktier blir det nästa kontrollpunkt, eftersom den rapporten visar vilka varu- och tjänstegrupper som drev förändringen."
      ]
    },
    {
      heading: "Volvo Cars tappar 17 procent – elbilarna växer 28 procent",
      paragraphs: [
        "Volvo Cars sålde 150 919 bilar globalt under den rullande tremånadersperioden september–november. Det var 17 procent färre än motsvarande period 2025, då försäljningen uppgick till 181 798 bilar.",
        "Skillnaden mellan drivlinorna var stor. Försäljningen av helt eldrivna bilar ökade 28 procent till 55 435 och stod för 37 procent av totalen. Laddhybrider minskade däremot 36 procent till 29 152, medan mildhybrider och bilar med enbart förbränningsmotor minskade 28 procent till 66 332.",
        "Bolaget beskriver fortsatt press i Kina och USA. I Europa pekar Volvo Cars på stark efterfrågan på elbilar, men också på en långsammare än väntad produktionsupptrappning för EX60 och modellskiften för XC90, XC60 och XC40.",
        "För investerare är huvudfrågan därför inte bara om elbilsandelen fortsätter upp, utan om den kan kompensera för svagare totalvolym. De kommande leveranserna av EX60 och uppdaterade modeller blir den närmaste operationella kontrollpunkten."
      ]
    },
    {
      heading: "PowerCell får följdorder – Minesto går mot stor emission",
      paragraphs: [
        "PowerCell tecknade under veckan ett följdavtal med norska LH2 Shipping om bränslecellsystem till ytterligare två vätgasdrivna lastfartyg. Ordervärdet är cirka 73 MSEK och omfattar 26 Marine System 225 med en sammanlagd installerad effekt på cirka 5,9 megawatt.",
        "Leveranserna väntas slutföras under första halvåret 2029. Tillsammans med avtalet från juni uppgår kontraktsvärdet till cirka 123 MSEK för fyra fartyg. Det nya i beskedet är därmed att kunden går vidare från ett första projekt till fler fartyg på samma tekniska plattform.",
        "Minesto står inför en annan typ av kontrollpunkt. Bolaget har beslutat om en företrädesemission på cirka 130 MSEK före kostnader, med teckningskursen 0,30 kronor per aktie. Emissionen omfattar högst 433 519 353 nya aktier och beräknas ge cirka 115 MSEK netto vid full teckning.",
        "Teckningsåtaganden och garanti uppgår tillsammans till 78 MSEK, motsvarande cirka 60 procent av emissionen. Teckningsperioden löper 7–21 december. För befintliga ägare blir teckningsgraden och kapitalets användning viktigare än den nominella emissionsstorleken: pengarna ska bland annat föra de första kommersiella parkerna närmare investeringsbeslut och finansiera teknisk uppskalning."
      ]
    },
    {
      heading: "Vad förändrades under veckan?",
      paragraphs: [
        "Fredagens inflationsestimat gav ett svar på veckans viktigaste svenska makrofråga: rubrikinflationen är tillbaka nära två procent, men måttet exklusive energi visar ännu inte samma tryck. Det minskar utrymmet för enkla slutsatser om ränteläget före den fullständiga statistiken.",
        "På bolagsnivå blev kontrasten tydlig. Volvo Cars visade att en växande elbilsaffär inte automatiskt innebär högre total försäljning. PowerCell visade i stället kundupprepning i en lång leveranscykel, medan Minesto illustrerade hur kapitalbehovet kan dominera investeringscaset innan kommersiella projekt når beslut.",
        "Dagens Norden i centrum behandlar redan Clas Ohlson, Acast, Norion Bank och Merus Power. De berättelserna upprepas därför inte här, utan BörsSverige kompletterar med svenska makro-, fordons-, industri- och finansieringsbesked."
      ]
    },
    {
      heading: "Det följer vi nästa vecka",
      paragraphs: [
        "Den 11 december publicerar SCB de ordinarie novembertalen för KPI, KPIF och KPIF exklusive energi. Då blir bidragen från bland annat energi, livsmedel, boende och tjänster centrala för att förstå om uppgången är bred eller koncentrerad.",
        "För Volvo Cars följer vi leveranstakten för EX60 och de uppdaterade XC-modellerna samt om totalvolymen stabiliseras. För PowerCell ligger fokus på hur ordern går in i leveransplan och intäktsredovisning fram till 2029.",
        "För Minesto börjar teckningsperioden på måndag. Utfallet avgör hur mycket av den planerade nettolikviden bolaget faktiskt får in och hur långt finansieringen räcker mot de kommersiella projektens nästa beslutspunkter."
      ]
    }
  ],
  sources: [
    {
      text: "SCB:s officiella snabbestimat för KPI, KPIF och KPIF exklusive energi i november 2026 samt datumet för ordinarie publicering",
      href: "https://www.scb.se/en/finding-statistics/statistics-by-subject-area/prices-and-economic-trends/price-statistics/consumer-price-index-cpi/pong/statistical-news/cpi-flash-estimate-november-2026/"
    },
    {
      text: "Volvo Cars officiella försäljningsmeddelande för september–november 2026 med volymer, drivlinemix och regionala kommentarer",
      href: "https://www.volvocars.com/intl/media/press-releases/ED22C22650C11324/"
    },
    {
      text: "PowerCells officiella pressmeddelande om följdordern från LH2 Shipping, ordervärdet, systemomfattningen och leveransplanen",
      href: "https://powercellgroup.com/press-releases/powercell-signs-sek-73-million-follow-on-contract-with-lh2-shipping-for-two-additional-hydrogen-powered-vessels/"
    },
    {
      text: "Minestos officiella emissionsmeddelande med teckningskurs, emissionsstorlek, täckningsgrad, användning av likviden och tidplan",
      href: "https://news.cision.com/minesto-ab/r/minesto-resolves-on-a-rights-issue-of-approximately-sek-130-million-and-announces-final-terms,c4429456"
    }
  ]
};
