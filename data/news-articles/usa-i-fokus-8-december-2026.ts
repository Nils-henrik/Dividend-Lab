import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 8 december 2026.
 * Editorial research cutoff: 2026-12-08T14:04:32+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.sec.gov/Archives/edgar/data/794170/000079417026000118/tol-10312026x8kexh991.htm
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-December.htm
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/2026/
 * P0_SOURCE[primary]: https://investor.gamestop.com/news-releases/news-details/2026/GameStop-Announces-Release-Date-for-Third-Quarter-Fiscal-2026-Results/default.aspx
 * P0_SOURCE[secondary]: https://www.reuters.com/business/wall-st-futures-edge-up-ai-firms-recover-fed-focus-2026-12-08/
 */
export const USA_I_FOKUS_8_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-8-december-2026",
  slug: "usa-i-fokus-8-december-2026-ai-toll-brothers-fed",
  title: "USA i fokus: AI-aktier studsar – Toll Brothers faller efter rapport",
  summary:
    "USA-terminerna steg försiktigt inför öppning när Nvidia och andra AI-aktier återhämtade sig. Toll Brothers föll efter lägre vinst och svagare kontraktsvärde, medan Fed-mötet inleds.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-08T14:04:33+01:00",
  url: "/news/usa-i-fokus-8-december-2026-ai-toll-brothers-fed",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-08.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-08.png",
  imageAlt: "USA i fokus 2026-12-08 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA i fokus: AI-rekyl, Toll Brothers och Fed",
  seoDescription:
    "USA i fokus 8 december: Nvidia och chipaktier återhämtas i förhandeln, Toll Brothers faller efter rapport och Fed-mötet inleds.",
  seoKeywords: [
    "Wall Street premarket",
    "Nvidia aktie",
    "Toll Brothers rapport",
    "USA terminer",
    "Federal Reserve december 2026",
    "produktivitetsdata USA",
    "GameStop rapport"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "AI",
      "halvledare",
      "bostadsmarknad",
      "Federal Reserve",
      "produktivitet",
      "företagsrapporter"
    ],
    companies: ["Nvidia", "Intel", "Advanced Micro Devices", "Micron Technology", "Toll Brothers", "GameStop"],
    tickers: ["NVDA", "INTC", "AMD", "MU", "TOL", "GME"],
    relatedNewsSlugs: [
      "usa-i-fokus-7-december-2026-nvidia-lilly-fed",
      "usa-i-fokus-6-december-2026-fed-kpi-broadcom",
      "usa-i-fokus-5-december-2026-jobbrapport-ai-wall-street"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA-terminerna pekade svagt upp inför tisdagens öppning efter måndagens teknikpress. Klockan 05.06 amerikansk östkusttid steg Dow-terminen 0,12 procent, S&P 500-terminen 0,30 procent och Nasdaq 100-terminen 0,44 procent.",
    "Nvidia steg 1,4 procent i förhandeln efter att aktien hade tappat mer än 16 procent under fyra handelsdagar. Intel, AMD och Micron steg samtidigt 2,2, 2,6 respektive 1,8 procent.",
    "På rapportsidan föll Toll Brothers 9 procent i förhandeln. Bolaget redovisade högre bostadsintäkter men lägre vinst, lägre kontraktsvärde och mindre orderbok än ett år tidigare."
  ],
  sections: [
    {
      heading: "AI-aktier försöker återhämta måndagens fall",
      paragraphs: [
        "Tisdagens premarketbild innebar en tydlig förändring från måndagen, då Nvidia och andra AI-relaterade aktier pressade indexen. Nvidia, Intel, AMD och Micron låg alla på plus före öppning.",
        "Nvidias uppgång ska ses mot en nedgång på mer än 16 procent under de fyra föregående handelsdagarna. Bolagets försenade 10-Q och kontrollfrågor, som stod i centrum i gårdagens USA i fokus, är ännu inte slutligt lösta.",
        "Premarketnivåerna är ögonblicksbilder och kan ändras snabbt. Artikeln beskriver därför inte rekylen som ett bekräftat trendbrott och föregriper inte kontantmarknadens utveckling."
      ]
    },
    {
      heading: "Toll Brothers: högre intäkter men lägre vinst och orderbok",
      paragraphs: [
        "Toll Brothers redovisade nettoresultat på 381,4 miljoner dollar och utspädd vinst per aktie på 4,11 dollar för räkenskapsårets fjärde kvartal. Ett år tidigare var motsvarande siffror 446,7 miljoner dollar och 4,58 dollar.",
        "Bostadsintäkterna steg till 3,55 miljarder dollar från 3,41 miljarder, medan bruttomarginalen för bostadsförsäljning sjönk till 23,0 procent från 25,5 procent. Värdet på nya undertecknade kontrakt minskade till 2,11 miljarder dollar från 2,53 miljarder.",
        "Orderbokens värde vid kvartalets slut var 4,81 miljarder dollar, jämfört med 5,49 miljarder ett år tidigare. För räkenskapsåret 2027 guidar bolaget för 8 500–9 500 levererade bostäder och en justerad bruttomarginal på 25,0 procent."
      ]
    },
    {
      heading: "Fed-mötet inleds – gårdagens öppna fråga kvarstår",
      paragraphs: [
        "Federal Reserves tvådagarsmöte inleds den 8 december och avslutas den 9 december. Beskedet publiceras onsdag klockan 14.00 ET, motsvarande 20.00 svensk tid, och presskonferensen börjar 30 minuter senare.",
        "Gårdagens öppna fråga om ränteläget har därmed ännu inte fått något verifierat svar. Artikeln antar varken beslutets riktning, storlek eller marknadsreaktion.",
        "Före tisdagens öppning väntar dessutom reviderad amerikansk produktivitets- och kostnadsstatistik för tredje kvartalet klockan 08.30 ET, eller 14.30 svensk tid. Eftersom publiceringen sker efter artikelns cutoff anges inget utfall."
      ]
    },
    {
      heading: "Rapportsvepet: GameStop efter cutoff",
      paragraphs: [
        "GameStop har meddelat att bolaget publicerar resultat för tredje kvartalet i räkenskapsåret 2026 tisdagen den 8 december. Bolagets besked anger datumet men ingen exakt publiceringstid.",
        "Resultatet fanns inte publicerat före artikelns cutoff. Omsättning, resultat, kassaflöde och eventuell marknadsreaktion får därför beskrivas först efter separat verifiering.",
        "Senare i veckan väntar även rapporter från Broadcom och Adobe. Tisdagens artikel upprepar inte prognoser eller antagna utfall för dessa rapporter."
      ]
    },
    {
      heading: "Det marknaden följer efter cutoff",
      paragraphs: [
        "Den första kontrollpunkten är produktivitetsrapporten klockan 14.30 svensk tid. Därefter står stabiliteten i AI-rekylen och Toll Brothers kursreaktion i fokus när kontantmarknaden öppnar.",
        "Fed-beskedet kommer först på onsdag kväll svensk tid. Fram till dess kan nya data och bolagsrapporter ändra marknadsbilden, men inga sådana utfall föregrips här.",
        "Nästa uppdatering behöver särskilt verifiera produktivitetsutfallet, GameStops rapport och om tisdagens positiva terminsbild höll efter öppning."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Securities and Exchange Commission: Toll Brothers rapport för fjärde kvartalet 2026 med intäkter, resultat, marginaler, kontraktsvärde, orderbok och guidning",
      href: "https://www.sec.gov/Archives/edgar/data/794170/000079417026000118/tol-10312026x8kexh991.htm"
    },
    {
      text: "Federal Reserve: officiell decemberkalender med FOMC-mötet 8–9 december, besked klockan 14.00 ET och presskonferens klockan 14.30 ET",
      href: "https://www.federalreserve.gov/newsevents/2026-December.htm"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell kalender för reviderad produktivitet och kostnader för tredje kvartalet den 8 december klockan 08.30 ET",
      href: "https://www.bls.gov/schedule/2026/"
    },
    {
      text: "GameStop Investor Relations: officiellt besked att resultatet för tredje kvartalet 2026 publiceras den 8 december",
      href: "https://investor.gamestop.com/news-releases/news-details/2026/GameStop-Announces-Release-Date-for-Third-Quarter-Fiscal-2026-Results/default.aspx"
    },
    {
      text: "Reuters: termins- och premarketbild klockan 05.06 ET den 8 december 2026 för USA-index, Nvidia, chipaktier och Toll Brothers",
      href: "https://www.reuters.com/business/wall-st-futures-edge-up-ai-firms-recover-fed-focus-2026-12-08/"
    }
  ]
};
