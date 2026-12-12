import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — Veckan som gått — 12 december 2026.
 * Editorial research cutoff: 2026-12-12T08:04:59+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/konsumentprisindex-kpi/pong/statistiknyhet/konsumentprisindex-kpi-november-2026/
 * P0_SOURCE[primary]: https://www.ssb.no/en/priser-og-prisindekser/konsumpriser/statistikk/konsumprisindeksen
 * P0_SOURCE[primary]: https://www.dst.dk/da/Statistik/udgivelser/NytHtml?cid=53349
 * P0_SOURCE[primary]: https://investors.rusta.com/en/interim-report-q2-26-27-strong-quarter-with-profitable-growth-in-all-segments/
 */
export const NORDEN_I_CENTRUM_12_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-12-december-2026",
  slug: "norden-i-centrum-12-december-2026",
  title: "Veckan som gått: El lyfte svensk inflation – Rusta växte 16 procent",
  summary:
    "Svensk KPI- och KPIF-inflation steg till 1,9 procent när elpriserna drog upp utfallet. Norge låg på 3,3 procent och Danmark på 2,3 procent, medan Rusta ökade försäljningen med 15,7 procent i Q2.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-12T08:05:00+01:00",
  url: "/news/norden-i-centrum-12-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-12.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-12.png",
  imageAlt: "Norden i centrum 2026-12-12 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 5,
  seoTitle: "Nordisk inflation och Rustas Q2 – veckan som gått",
  seoDescription:
    "Veckan som gått i Norden: svensk inflation steg till 1,9 procent, Norge låg på 3,3 procent, Danmark på 2,3 procent och Rusta visade stark Q2-tillväxt.",
  seoKeywords: [
    "nordiska börsen veckan",
    "svensk inflation november 2026",
    "norsk inflation november 2026",
    "dansk inflation november 2026",
    "Rusta rapport Q2 2026",
    "Veckan som gått"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "Veckan som gått",
      "inflation",
      "konsumentpriser",
      "detaljhandel",
      "bolagsrapporter"
    ],
    companies: ["Rusta"],
    tickers: ["RUSTA"],
    relatedNewsSlugs: [
      "norden-i-centrum-9-december-2026",
      "norden-i-centrum-7-december-2026",
      "norden-i-centrum-6-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Veckans nordiska huvudberättelse blev en tydlig skillnad mellan ländernas inflationsbilder. Sveriges KPI- och KPIF-inflation steg till 1,9 procent i november, medan motsvarande KPI-tal var 3,3 procent i Norge och 2,3 procent i Danmark.",
    "Den svenska uppgången drevs framför allt av elpriser. Samtidigt visade mått som rensar bort energi att pristrycket såg betydligt svagare ut i Sverige än den breda rubriksiffran.",
    "På bolagssidan gav Rustas Q2-rapport ett verifierat svar på en av veckans utpekade kontrollpunkter: försäljningen ökade 15,7 procent, jämförbar försäljning steg 6,4 procent och den justerade EBITA-marginalen förbättrades."
  ],
  sections: [
    {
      heading: "Elpriser lyfte svensk inflation till 1,9 procent",
      paragraphs: [
        "SCB redovisade att inflationstakten enligt både KPI och KPIF var 1,9 procent i november. KPI steg därmed från 0,9 procent i oktober och KPIF från 1,1 procent. Mellan oktober och november ökade KPI med 0,6 procent och KPIF med 0,5 procent.",
        "Elpriserna steg 32,9 procent på en månad och var 40,8 procent högre än ett år tidigare. De bidrog med 1,5 procentenheter till den årliga KPI-inflationen. Samtidigt sjönk drivmedelspriserna 9,8 procent från oktober och motverkade en del av uppgången.",
        "Skillnaden mellan rubriksiffran och den underliggande bilden var stor. KPIF exklusive energiprodukter ökade bara 0,2 procent i årstakt. För investerare betyder det att novemberutfallet inte bör läsas som ett entydigt tecken på brett stigande pristryck."
      ]
    },
    {
      heading: "Norge låg högst – dansk kärninflation sjönk",
      paragraphs: [
        "I Norge var KPI-inflationen 3,3 procent i november. Konsumentprisindex sjönk 0,1 procent från oktober, medan måttet justerat för skatteförändringar och exklusive energi, CPI-ATE, ökade 3,0 procent i årstakt.",
        "Danmarks inflation steg till 2,3 procent från 2,2 procent i oktober. Konsumentprisindex sjönk samtidigt 0,3 procent under månaden. Kärninflationen, där energi och oförädlade livsmedel räknas bort, föll till 1,4 procent från 1,7 procent.",
        "Veckans tre utfall visar därför olika nordiska riskbilder. Norge hade den högsta breda inflationen och ett tydligare underliggande pristryck, medan Sveriges rubrikuppgång var starkt energidriven och dansk kärninflation föll."
      ]
    },
    {
      heading: "Rusta svarade på veckans rapportfråga",
      paragraphs: [
        "Rusta ökade nettoomsättningen i andra kvartalet, augusti–oktober, till 3 412 miljoner kronor från 2 948 miljoner. Det motsvarar en ökning på 15,7 procent. Försäljningen i jämförbara varuhus steg 6,4 procent exklusive valutaeffekter.",
        "Bruttovinsten ökade till 1 560 miljoner kronor och bruttomarginalen förbättrades till 45,7 procent från 44,8 procent. Justerad EBITA steg till 245 miljoner kronor från 196 miljoner och marginalen ökade till 7,2 procent från 6,7 procent.",
        "Kassaflödet från den löpande verksamheten var 384 miljoner kronor, jämfört med 151 miljoner ett år tidigare. Rusta öppnade tio nya varuhus under kvartalet. Rapporten visar därmed att expansionen hittills kombinerats med högre jämförbar försäljning, bättre marginal och starkare kassaflöde."
      ]
    },
    {
      heading: "Tidigare öppna frågor fick verifierade svar",
      paragraphs: [
        "Söndagens Veckan som kommer pekade ut novemberinflationen i Sverige, Norge och Danmark samt Rustas Q2 som centrala kontrollpunkter. Samtliga fyra frågor har nu fått svar från respektive primärkälla.",
        "Det nya läget är att svensk inflation steg betydligt i rubriken utan motsvarande bred acceleration när energi räknas bort. Samtidigt visade Rusta att tillväxten inte enbart kom från nya varuhus, eftersom även jämförbar försäljning ökade.",
        "Devyser, T-DRILL, Kongsberg och Storebrand upprepas inte från veckans tidigare artiklar eftersom de öppnade källorna inte gav en ny, mer materiell utveckling som motiverade samma huvudberättelse igen."
      ]
    },
    {
      heading: "Vad följer vi härnäst?",
      paragraphs: [
        "För svensk ekonomi blir nästa fråga om elprisernas stora bidrag består eller faller tillbaka och om KPIF exklusive energi fortsätter ligga nära noll. I Norge blir det viktigt om det underliggande pristrycket på 3,0 procent mattas, medan Danmark går in i nästa mätning med lägre kärninflation.",
        "För Rusta följer vi om jämförbar försäljning och bruttomarginal kan hållas uppe när butiksexpansionen fortsätter. Kassaflödet blir också en viktig kontrollpunkt när fler varuhus binder kapital.",
        "Ingen kursreaktion anges i denna lördagsartikel. Veckans slutsats bygger på verifierade rapport- och statistikutfall, inte på en efterhandsförklaring av enskilda aktierörelser."
      ]
    }
  ],
  sources: [
    {
      text: "SCB: officiell statistiknyhet om KPI, KPIF, KPIF-XE och prisbidrag i Sverige för november 2026",
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/konsumentprisindex-kpi/pong/statistiknyhet/konsumentprisindex-kpi-november-2026/"
    },
    {
      text: "Statistisk sentralbyrå: officiella norska KPI- och CPI-ATE-tal för november 2026",
      href: "https://www.ssb.no/en/priser-og-prisindekser/konsumpriser/statistikk/konsumprisindeksen"
    },
    {
      text: "Danmarks Statistik: officiell novemberpublicering om dansk inflation, kärninflation och konsumentprisindex 2026",
      href: "https://www.dst.dk/da/Statistik/udgivelser/NytHtml?cid=53349"
    },
    {
      text: "Rusta Investor Relations: officiell Q2-rapport 2026/27 med försäljning, marginaler, kassaflöde och butiksexpansion",
      href: "https://investors.rusta.com/en/interim-report-q2-26-27-strong-quarter-with-profitable-growth-in-all-segments/"
    }
  ]
};
