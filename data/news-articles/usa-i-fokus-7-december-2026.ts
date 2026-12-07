import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 7 december 2026.
 * Editorial research cutoff: 2026-12-07T14:03:14+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/q3fy27nt10-q.htm
 * P0_SOURCE[primary]: https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-first-therapy-deliver-superior-weight-loss-vs
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-December.htm
 * P0_SOURCE[secondary]: https://www.reuters.com/business/sp-dow-futures-drift-investors-reassess-ai-trade-before-fed-meet-2026-12-07/
 */
export const USA_I_FOKUS_7_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-7-december-2026",
  slug: "usa-i-fokus-7-december-2026-nvidia-lilly-fed",
  title: "USA i fokus: Nvidia pressar Nasdaq – Lilly stiger på studiedata",
  summary:
    "Nasdaq 100-terminen backade inför öppning när Nvidia föll efter en försenad 10-Q och nya uppgifter om kontrollbrister. Eli Lilly steg samtidigt efter jämförande fas 3-data för retatrutide.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-07T14:03:15+01:00",
  url: "/news/usa-i-fokus-7-december-2026-nvidia-lilly-fed",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-07.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-07.png",
  imageAlt: "USA i fokus 2026-12-07 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA i fokus: Nvidia faller – Lilly stiger",
  seoDescription:
    "USA i fokus 7 december: Nvidia faller i förhandeln efter försenad 10-Q, Lilly stiger på fas 3-data och Nasdaq-terminen backar inför Fed.",
  seoKeywords: [
    "Nvidia 10-Q",
    "Nvidia intern kontroll",
    "Eli Lilly retatrutide",
    "Nasdaq 100 terminer",
    "Wall Street premarket",
    "Federal Reserve december 2026",
    "USA i fokus"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "halvledare",
      "AI",
      "läkemedel",
      "obesitas",
      "Federal Reserve"
    ],
    companies: ["Nvidia", "Eli Lilly", "Advanced Micro Devices", "Broadcom", "Micron Technology", "Alphabet", "Meta Platforms"],
    tickers: ["NVDA", "LLY", "AMD", "AVGO", "MU", "GOOGL", "META"],
    relatedNewsSlugs: [
      "usa-i-fokus-6-december-2026-fed-kpi-broadcom",
      "usa-i-fokus-5-december-2026-jobbrapport-ai-wall-street",
      "usa-i-fokus-4-december-2026-nasdaq-salesforce-jobbrapport"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Teknikterminerna pekade ned inför måndagens USA-öppning. Klockan 07.15 amerikansk östkusttid var Nasdaq 100-terminen ned 0,76 procent och S&P 500-terminen ned 0,22 procent, medan Dow-terminen steg 0,15 procent.",
    "Nvidia föll 4,7 procent i förhandeln efter att bolaget skjutit upp sin kvartalsrapport på Form 10-Q och redovisat väsentliga svagheter i den interna kontrollen. Rörelsen följde fredagens nedgång på 7,8 procent.",
    "Mot strömmen steg Eli Lilly 1,8 procent efter att bolaget presenterat positiva topline-resultat från en direkt jämförande fas 3-studie mellan den ännu ej godkända kandidaten retatrutide och Zepbound."
  ],
  sections: [
    {
      heading: "Nvidia försenar 10-Q och omprövar intern kontroll",
      paragraphs: [
        "Nvidias anmälan till SEC den 4 december anger att bolaget behöver mer tid för att färdigställa Form 10-Q för kvartalet som slutade den 25 oktober 2026. Bolaget avser att lämna rapporten inom den tillåtna förlängningsperioden.",
        "Bolaget identifierade väsentliga svagheter som inte ledde till någon felaktighet i tidigare publicerade historiska koncernredovisningar, men som enligt anmälan kan medföra att en väsentlig felaktighet inte förebyggs eller upptäcks i tid.",
        "Ledningens tidigare slutsats om den interna kontrollens effektivitet per den 25 januari 2026, liksom revisorns rapport i den delen, ska inte längre åberopas. Nvidia omprövar samtidigt vissa leveranser av kontrollerade produkter i Taiwan i förhållande till amerikanska regler och deras konsekvenser för redovisning och kontroll."
      ]
    },
    {
      heading: "Halvledare tynger medan megacap är splittrat",
      paragraphs: [
        "Nvidias nedgång var del av en bredare svaghet bland halvledarbolagen. AMD, Broadcom och Micron backade mellan 2 och 4,5 procent i förhandeln, enligt Reuters marknadsbild klockan 07.15 ET.",
        "Samtidigt steg Alphabet 1,5 procent och Meta 1,1 procent. Skillnaden visar att måndagens rörelse inte var en enhetlig nedgång för alla stora teknikbolag, utan framför allt ett tryck på delar av halvledarsektorn.",
        "Premarketnivåerna är ögonblicksbilder före kontantmarknadens öppning och kan ändras snabbt. Artikeln tillskriver därför inga senare kursrörelser eller slutliga marknadsutfall dessa nivåer."
      ]
    },
    {
      heading: "Lillys retatrutide överträffar Zepbound i topline-data",
      paragraphs: [
        "Eli Lillys TRIUMPH-5 var en randomiserad, dubbelblind fas 3-studie med 863 vuxna med fetma, med eller utan typ 2-diabetes. Retatrutide är en experimentell veckobehandling och är inte godkänd av FDA eller någon annan tillsynsmyndighet.",
        "Efter 80 veckor hade deltagare utan typ 2-diabetes i genomsnitt minskat vikten med 28,9 procent med retatrutide, jämfört med 23,5 procent med Zepbound. Bland deltagare med typ 2-diabetes var motsvarande minskning 22,8 respektive 17,3 procent.",
        "I hela studiegruppen nådde 50,0 procent med retatrutide ett BMI under 30, jämfört med 32,7 procent med Zepbound. Avbrott på grund av biverkningar var 7,9 procent respektive 3,9 procent. Resultaten är bolagets topline-data; detaljer ska presenteras vid ett framtida medicinskt möte och publiceras i en fackgranskad tidskrift."
      ]
    },
    {
      heading: "Gårdagens Fed-fråga står kvar inför onsdagen",
      paragraphs: [
        "Söndagens USA i fokus pekade ut Federal Reserves möte som veckans huvudkatalysator. Den frågan har ännu inte fått något utfall: FOMC möts den 8–9 december och beslutet publiceras onsdag klockan 14.00 ET, motsvarande 20.00 svensk tid.",
        "Presskonferensen börjar klockan 14.30 ET, eller 20.30 svensk tid. Den här artikeln föregriper varken beslutet, prognoserna eller marknadens reaktion.",
        "Efter måndagens cutoff återstår därför två tydliga kontrollpunkter: om trycket på halvledare består efter öppning och hur marknaden positionerar sig inför Fed-beskedet. Båda kräver ny verifiering när utfallet finns."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Securities and Exchange Commission: Nvidias Form 12b-25 om försenad 10-Q, väsentliga kontrollsvagheter och omprövning av kontrollerade produktleveranser i Taiwan",
      href: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/q3fy27nt10-q.htm"
    },
    {
      text: "Eli Lilly Investor Relations: officiella topline-resultat från den jämförande fas 3-studien TRIUMPH-5 för retatrutide och Zepbound",
      href: "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-first-therapy-deliver-superior-weight-loss-vs"
    },
    {
      text: "Federal Reserve: officiell decemberkalender med FOMC-mötet 8–9 december, beslut klockan 14.00 ET och presskonferens klockan 14.30 ET",
      href: "https://www.federalreserve.gov/newsevents/2026-December.htm"
    },
    {
      text: "Reuters: termins- och premarketbild klockan 07.15 ET den 7 december 2026 för USA-index, Nvidia, halvledare och Eli Lilly",
      href: "https://www.reuters.com/business/sp-dow-futures-drift-investors-reassess-ai-trade-before-fed-meet-2026-12-07/"
    }
  ]
};
