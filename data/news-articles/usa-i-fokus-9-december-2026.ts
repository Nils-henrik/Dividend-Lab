import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 9 december 2026.
 * Editorial research cutoff: 2026-12-09T14:02:40+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.federalreserve.gov/newsevents/2026-December.htm
 * P0_SOURCE[primary]: https://www.bls.gov/news.release/archives/prod2_12082026.htm
 * P0_SOURCE[primary]: https://investor.gamestop.com/news-releases/news-details/2026/GameStop-Discloses-Third-Quarter-2026-Results/default.aspx
 * P0_SOURCE[primary]: https://news.synopsys.com/2026-12-08-Synopsys-Posts-Financial-Results-for-Fourth-Quarter-and-Fiscal-Year-2026
 * P0_SOURCE[secondary]: https://www.reuters.com/business/us-stock-futures-edge-down-after-recovery-fed-focus-2026-12-09/
 */
export const USA_I_FOKUS_9_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-9-december-2026",
  slug: "usa-i-fokus-9-december-2026-fed-synopsys-gamestop",
  title: "USA i fokus: Teknikterminer faller inför Fed – Synopsys stiger efter rapport",
  summary:
    "USA-terminerna backade inför kvällens Fed-besked. Synopsys steg efter rekordomsättning och starka mål, medan GameStop visade lägre försäljning men högre rörelseresultat.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-09T14:02:41+01:00",
  url: "/news/usa-i-fokus-9-december-2026-fed-synopsys-gamestop",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-09.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-09.png",
  imageAlt: "USA i fokus 2026-12-09 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA i fokus: Fed, Synopsys och GameStop",
  seoDescription:
    "USA i fokus 9 december: teknikterminer faller inför Fed, Synopsys stiger efter rapport och GameStop visar lägre försäljning men bättre rörelseresultat.",
  seoKeywords: [
    "Wall Street premarket",
    "Federal Reserve december 2026",
    "Synopsys rapport 2026",
    "GameStop rapport 2026",
    "USA terminer",
    "USA produktivitet",
    "Broadcom rapport"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "premarket",
      "Federal Reserve",
      "halvledare",
      "företagsrapporter",
      "produktivitet",
      "AI-infrastruktur"
    ],
    companies: ["Synopsys", "GameStop", "Nvidia", "Advanced Micro Devices", "Micron Technology", "Broadcom", "Adobe"],
    tickers: ["SNPS", "GME", "NVDA", "AMD", "MU", "AVGO", "ADBE"],
    relatedNewsSlugs: [
      "usa-i-fokus-8-december-2026-ai-toll-brothers-fed",
      "usa-i-fokus-7-december-2026-nvidia-lilly-fed",
      "usa-i-fokus-6-december-2026-fed-kpi-broadcom"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA-terminerna pekade ned inför onsdagens öppning efter tisdagens teknikledda återhämtning. Klockan 06.45 amerikansk östkusttid var Dow-terminen ned 0,43 procent, S&P 500-terminen ned 0,54 procent och Nasdaq 100-terminen ned 0,98 procent.",
    "Nvidia föll 0,9 procent i förhandeln, medan AMD, Micron och Broadcom backade 1,9, 2,0 respektive 1,8 procent. Synopsys gick mot strömmen med en uppgång på 4 procent efter sin rapport.",
    "Dagens huvudkatalysator kommer efter artikelns cutoff: Federal Reserve publicerar sitt räntebesked klockan 20.00 svensk tid och håller presskonferens klockan 20.30. Inget beslut eller någon marknadsreaktion föregrips."
  ],
  sections: [
    {
      heading: "Teknikrekylen tappar fart inför Fed",
      paragraphs: [
        "Tisdagens teknikledda uppgång följdes av en svagare premarketbild på onsdagen. Nedgången var tydligast i Nasdaq 100-terminen och flera stora halvledaraktier låg på minus före öppning.",
        "Nvidia hade ännu inte löst den öppna frågan från veckans tidigare artiklar om den försenade 10-Q-rapporten. Bolagets förlängda tidsfrist löper ut på onsdagen, men artikeln tillskriver inget utfall innan en inlämning faktiskt har verifierats.",
        "Premarketnivåerna är ögonblicksbilder. De visar läget nära cutoff men säger inte hur kontantmarknaden kommer att utvecklas efter öppning."
      ]
    },
    {
      heading: "Synopsys avslutar året med rekordomsättning och större orderbok",
      paragraphs: [
        "Synopsys redovisade omsättning på 2,612 miljarder dollar för fjärde kvartalet, upp från 2,255 miljarder ett år tidigare. Helårsomsättningen steg till 9,774 miljarder dollar från 7,054 miljarder.",
        "GAAP-resultatet för kvartalet var 162,0 miljoner dollar, eller 0,84 dollar per utspädd aktie, jämfört med 448,7 miljoner dollar och 2,39 dollar ett år tidigare. Det justerade resultatet steg samtidigt till 850,1 miljoner dollar, eller 4,42 dollar per aktie.",
        "Orderboken var cirka 14 miljarder dollar, mer än 3 miljarder högre än föregående kvartal. För räkenskapsåret 2027 guidar bolaget för omsättning på 11,1–11,2 miljarder dollar och justerad vinst per aktie på 19,04–19,12 dollar."
      ]
    },
    {
      heading: "GameStop: lägre försäljning men högre rörelseresultat",
      paragraphs: [
        "GameStops nettoomsättning minskade 9,1 procent till 746,0 miljoner dollar under tredje kvartalet. Bolaget hänförde nedgången främst till planerade butiksstängningar och försäljningen av den franska verksamheten.",
        "Rörelseresultatet steg till ett rekord för tredje kvartalet på 163,7 miljoner dollar från 41,3 miljoner, medan rörelsemarginalen ökade till 21,9 procent från 5,0 procent. Samlarprodukter stod för 376,6 miljoner dollar och ökade 47 procent.",
        "GAAP-resultatet sjönk till 33,3 miljoner dollar från 77,1 miljoner, bland annat efter en förlust på 430,5 miljoner dollar från ett utbyte av konvertibler och en orealiserad vinst på 330,7 miljoner dollar på eBay-aktier. Aktien var ned 6,22 procent i förhandeln enligt Reuters marknadsbild."
      ]
    },
    {
      heading: "Produktivitetsfrågan fick ett verifierat svar",
      paragraphs: [
        "Tisdagens öppna fråga om reviderad produktivitet är nu besvarad. BLS höjde produktivitetsökningen i den privata icke-jordbrukssektorn till 4,9 procent i årstakt under tredje kvartalet från preliminära 3,6 procent.",
        "Enhetsarbetskostnaderna reviderades samtidigt till en nedgång på 2,0 procent från tidigare minus 0,7 procent. Jämfört med samma kvartal året före ökade produktiviteten 2,4 procent och enhetsarbetskostnaderna 1,8 procent.",
        "Utfallet ger verifierad bakgrund inför Fed-beskedet men artikeln gör inget antagande om hur centralbanken väger statistiken eller hur marknaden reagerar på den."
      ]
    },
    {
      heading: "Efter cutoff: Fed först, Broadcom och Adobe senare",
      paragraphs: [
        "Federal Reserves tvådagarsmöte avslutas onsdagen den 9 december. Beskedet publiceras klockan 14.00 ET, motsvarande 20.00 svensk tid, och presskonferensen börjar 30 minuter senare.",
        "Broadcom och Adobe väntas rapportera efter den amerikanska marknadens stängning. Eftersom rapporterna kommer efter cutoff anges inga resultat, prognoser eller efterhandelsreaktioner.",
        "Nästa uppdatering behöver därför verifiera Fed-beslutet och prognoserna, eventuella nya uppgifter i Nvidias 10-Q samt rapporterna från Broadcom och Adobe. Torsdagens amerikanska KPI publiceras också först efter denna artikels cutoff."
      ]
    }
  ],
  sources: [
    {
      text: "Federal Reserve: officiell decemberkalender med FOMC-mötet 8–9 december, besked klockan 14.00 ET och presskonferens klockan 14.30 ET",
      href: "https://www.federalreserve.gov/newsevents/2026-December.htm"
    },
    {
      text: "U.S. Bureau of Labor Statistics: reviderad produktivitet och enhetsarbetskostnader för tredje kvartalet 2026",
      href: "https://www.bls.gov/news.release/archives/prod2_12082026.htm"
    },
    {
      text: "GameStop Investor Relations: officiell rapport för tredje kvartalet 2026 med försäljning, lönsamhet, segment och balansposter",
      href: "https://investor.gamestop.com/news-releases/news-details/2026/GameStop-Discloses-Third-Quarter-2026-Results/default.aspx"
    },
    {
      text: "Synopsys: officiell rapport för fjärde kvartalet och helåret 2026 med omsättning, resultat, orderbok och mål för 2027",
      href: "https://news.synopsys.com/2026-12-08-Synopsys-Posts-Financial-Results-for-Fourth-Quarter-and-Fiscal-Year-2026"
    },
    {
      text: "Reuters: termins- och premarketbild klockan 06.45 ET den 9 december 2026 för USA-index, halvledare, Synopsys och GameStop",
      href: "https://www.reuters.com/business/us-stock-futures-edge-down-after-recovery-fed-focus-2026-12-09/"
    }
  ]
};
