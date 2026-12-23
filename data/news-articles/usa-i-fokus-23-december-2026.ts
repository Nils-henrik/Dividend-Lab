import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 23 december 2026.
 * Editorial research cutoff: 2026-12-23T13:58:22+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.sec.gov/Archives/edgar/data/723531/000072353126000011/payx-ex99_1.htm
 * P0_SOURCE[primary]: https://investor.kbhome.com/company-news/news-releases/press-release-details/2026/KB-HOME-REPORTS-2026-FOURTH-QUARTER-AND-FULL-YEAR-RESULTS/default.aspx
 * P0_SOURCE[primary]: https://www.conference-board.org/topics/consumer-confidence/?nl=paul-krugman&te=1
 * P0_SOURCE[primary]: https://www.bea.gov/news/schedule?trk=article-ssr-frontend-pulse_little-text-block
 * P0_SOURCE[secondary]: https://www.reuters.com/business/us-stock-futures-steady-before-inflation-data-ai-worries-focus-2026-12-23/
 */
export const USA_I_FOKUS_23_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-23-december-2026",
  slug: "usa-i-fokus-23-december-2026-pce-paychex-kb-home",
  title: "PCE väntar – Paychex höjer vinstutsikten och KB Home tappar",
  summary:
    "USA-terminerna är nära oförändrade inför PCE och BNP. Paychex höjer sin prognos för justerad vinsttillväxt, medan KB Homes intäkter, orderingång och marginaler faller.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-23T13:58:23+01:00",
  url: "/news/usa-i-fokus-23-december-2026-pce-paychex-kb-home",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-23.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-23.png",
  imageAlt: "USA i fokus 2026-12-23 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "USA inför öppning: PCE, Paychex och KB Home i fokus",
  seoDescription:
    "USA inför öppning 23 december 2026: terminerna är stabila inför PCE och BNP, Paychex höjer vinstutsikten och KB Homes orderingång faller 24 procent.",
  seoKeywords: [
    "Wall Street idag",
    "PCE inflation november 2026",
    "USA BNP tredje kvartalet 2026",
    "Paychex rapport Q2 2027",
    "KB Home rapport Q4 2026",
    "USA konsumentförtroende december 2026",
    "Nasdaq terminer"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "PCE-inflation",
      "BNP",
      "företagsrapporter",
      "lönetjänster",
      "bostadsmarknad",
      "konsumentförtroende"
    ],
    companies: ["Paychex", "KB Home", "Nvidia", "Intel", "Micron Technology", "Camurus"],
    tickers: ["PAYX", "KBH", "NVDA", "INTC", "MU", "CAMX"],
    relatedNewsSlugs: [
      "usa-i-fokus-22-december-2026-chipforslag-nvidia-paychex-kb-home",
      "usa-i-fokus-21-december-2026-terminer-nasdaq-100-paychex-kb-home",
      "usa-i-fokus-20-december-2026-pce-bnp-julhandel",
      "bolaget-i-fokus-23-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA-terminerna låg nära oförändrade inför onsdagens stora makroblock. Klockan 05.27 Eastern Time var Dow-terminen upp 0,32 procent, S&P 500-terminen upp 0,12 procent och Nasdaq 100-terminen upp 0,04 procent.",
    "Marknaden väntar på novemberrapporten Personal Income and Outlays med PCE-priser samt den tredje BNP-beräkningen för tredje kvartalet. Båda publiceras klockan 08.30 Eastern Time, motsvarande 14.30 i Stockholm, och ligger efter artikelns cutoff.",
    "Två av gårdagens öppna rapportfrågor har samtidigt fått svar. Paychex visar 4 procents intäktstillväxt och höjer utsikten för justerad vinst per aktie, medan KB Home rapporterar lägre intäkter, leveranser, orderingång och marginaler."
  ],
  sections: [
    {
      heading: "Terminerna stabiliseras efter tisdagens nedgång",
      paragraphs: [
        "Onsdagens terminsrörelser är små efter att Wall Street på tisdagen bröt en fyra dagar lång uppgångssvit. Halvledarna stabiliserades i förhandeln efter föregående dags nedgångar.",
        "Intel var ned 0,5 procent, medan Micron steg 0,3 procent vid Reuters mättidpunkt. KB Home föll 2,1 procent efter sin kvartalsrapport.",
        "Premarketnivåerna är ögonblicksbilder före den ordinarie handeln. De beskriver marknadsläget vid cutoff men föregriper inte öppnings- eller stängningskurser."
      ]
    },
    {
      heading: "Paychex växer 4 procent och justerar prognosmixen",
      paragraphs: [
        "Paychex ökade intäkterna med 4 procent till 1,6 miljarder dollar i andra kvartalet av räkenskapsåret 2027. Management Solutions växte 3 procent till 1,2 miljarder dollar, medan PEO and Insurance Solutions ökade 11 procent till 374,5 miljoner dollar.",
        "Rörelseresultatet var i stort sett oförändrat på 573,8 miljoner dollar. Den rapporterade rörelsemarginalen sjönk till 35,3 procent från 36,7 procent och justerad marginal till 40,4 procent från 41,7 procent. Rapporterad vinst per aktie steg 3 procent till 1,13 dollar och justerad vinst per aktie till 1,30 dollar.",
        "Bolaget behåller prognosen om 5–6 procents intäktstillväxt. Prognosen för justerad vinst per aktie höjs till 8–9 procents tillväxt från tidigare 7–9 procent, men Management Solutions sänks till 4–4,5 procent från 5–6 procent. PEO and Insurance Solutions höjs samtidigt till 8,5–9,5 procent från 7–8 procent."
      ]
    },
    {
      heading: "KB Homes orderingång faller 24 procent",
      paragraphs: [
        "KB Homes intäkter minskade 9 procent till 1,54 miljarder dollar i fjärde kvartalet. Leveranserna föll 10 procent till 3 240 bostäder, medan genomsnittspriset steg svagt till 469 900 dollar.",
        "Nettoresultatet föll till 65,5 miljoner dollar från 101,5 miljoner och resultatet per aktie till 1,07 dollar från 1,55 dollar. Bostadsbyggandets rörelsemarginal sjönk till 4,7 procent från 6,9 procent. Exklusive lagerrelaterade kostnader var marginalen 5,9 procent mot 7,8 procent.",
        "Orderingången minskade 24 procent till 1 827 bostäder och avbokningsgraden steg till 25 procent från 18 procent. För första kvartalet 2027 guidar bolaget för 2 000–2 100 leveranser, bostadsintäkter på 900–950 miljoner dollar och en justerad bruttomarginal på 11,2–12,8 procent."
      ]
    },
    {
      heading: "Gårdagens konsumentfråga fick ett svagt svar",
      paragraphs: [
        "The Conference Boards Consumer Confidence Index föll 10,2 punkter till 92,2 i december från reviderade 102,4 i november. Därmed reverserades en stor del av novemberuppgången som gårdagens artikel pekade ut som dagens kontrollpunkt.",
        "Indexet för nuläget sjönk till 119,9 och förväntningsindex till 73,8. Bedömningen av arbetsmarknaden försvagades och hushållens planer på att köpa bilar och bostäder minskade.",
        "Utfallet ger en svagare hushållssignal inför dagens PCE-data och förstärker relevansen i KB Homes rapport. Det är däremot inte i sig ett bevis för hur onsdagens börshandel kommer att utvecklas."
      ]
    },
    {
      heading: "PCE och BNP kommer efter cutoff",
      paragraphs: [
        "Bureau of Economic Analysis publicerar Personal Income and Outlays för november samt den tredje BNP-beräkningen för tredje kvartalet klockan 14.30 svensk tid.",
        "Reuters sammanställning inför publiceringen pekar på förväntningar om 3,7 procents årlig PCE-inflation och 3,4 procents kärninflation. Dessa nivåer är prognoser, inte publicerade utfall.",
        "Eftersom statistiken kommer efter artikelns frysta cutoff anges varken utfall, revideringar eller marknadsreaktion här. Efter publiceringen blir nästa fråga om inflation och tillväxt ändrar marknadens räntesyn inför den julförkortade handeln."
      ]
    }
  ],
  sources: [
    {
      text: "SEC: Paychex officiella resultatmeddelande för andra kvartalet i räkenskapsåret 2027 med intäkter, marginaler, vinst per aktie och uppdaterad helårsprognos",
      href: "https://www.sec.gov/Archives/edgar/data/723531/000072353126000011/payx-ex99_1.htm"
    },
    {
      text: "KB Home: officiellt resultatmeddelande för fjärde kvartalet och helåret 2026 med leveranser, orderingång, marginaler, resultat och guidning för första kvartalet 2027",
      href: "https://investor.kbhome.com/company-news/news-releases/press-release-details/2026/KB-HOME-REPORTS-2026-FOURTH-QUARTER-AND-FULL-YEAR-RESULTS/default.aspx"
    },
    {
      text: "The Conference Board: officiellt decemberutfall för Consumer Confidence Index med nuläges- och förväntningsindex samt hushållens köpplaner",
      href: "https://www.conference-board.org/topics/consumer-confidence/?nl=paul-krugman&te=1"
    },
    {
      text: "U.S. Bureau of Economic Analysis: officiell publiceringskalender för Personal Income and Outlays och tredje BNP-beräkningen den 23 december 2026",
      href: "https://www.bea.gov/news/schedule?trk=article-ssr-frontend-pulse_little-text-block"
    },
    {
      text: "Reuters: färsk USA-förmarknadsrapport den 23 december 2026 med terminer, halvledare, KB Homes kursreaktion och marknadens PCE-förväntningar",
      href: "https://www.reuters.com/business/us-stock-futures-steady-before-inflation-data-ai-worries-focus-2026-12-23/"
    }
  ]
};
