import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 25 december 2026.
 * Editorial research cutoff: 2026-12-25T13:57:54+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars
 * P0_SOURCE[primary]: https://www.nasdaq.com/market-activity/stock-market-holiday-schedule
 * P0_SOURCE[primary]: https://www.census.gov/economic-indicators/calendar-listview-2026.html
 * P0_SOURCE[primary]: https://www.dallasfed.org/research/surveys/tmos/
 * P0_SOURCE[secondary]: https://apnews.com/article/wall-street-stocks-dow-nasdaq-dcbd87ad2f33878336d558458af1d023
 * P0_SOURCE[secondary]: https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/
 */
export const USA_I_FOKUS_25_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-25-december-2026",
  slug: "usa-i-fokus-25-december-2026-julstangt-chipforslag-wall-street",
  title: "Wall Street tar julpaus efter uppgång – nytt besked om chipförslaget",
  summary: "USA-börserna håller stängt på juldagen efter att de stora indexen steg på julafton. Donald Trump säger att han tänker skriva under förslaget om skärpta exportkontroller för avancerade AI-chip till Kina.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-25T13:58:52+01:00",
  url: "/news/usa-i-fokus-25-december-2026-julstangt-chipforslag-wall-street",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-25.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-25.png",
  imageAlt: "USA i fokus 2026-12-25 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA-börsen på juldagen: stängt efter uppgång, nytt chipbesked",
  seoDescription: "Wall Street håller julstängt den 25 december. Så stängde S&P 500, Dow och Nasdaq på julafton, och det här följer marknaden på måndag.",
  seoKeywords: [
    "USA-börsen juldagen 2026",
    "Wall Street julstängt",
    "S&P 500 julafton",
    "USA exportkontroll AI-chip",
    "USA makrostatistik 28 december"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "börsens öppettider",
      "handelspolitik",
      "halvledare",
      "USA-makro"
    ],
    companies: [
      "Nvidia"
    ],
    tickers: [
      "NVDA"
    ],
    relatedNewsSlugs: [
      "usa-i-fokus-22-december-2026-chipforslag-nvidia-paychex-kb-home",
      "usa-i-fokus-23-december-2026-pce-paychex-kb-home"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Julaftonens terminsuppgång följdes av plus även i den ordinarie handeln. S&P 500 steg 0,7 procent under den förkortade sessionen och avslutade sin andra uppgångsvecka i rad. På juldagen är både NYSE och Nasdaq stängda.",
    "En fråga som fortfarande var öppen i gårdagens USA-genomgång var hur Vita huset skulle ställa sig till skärpta exportkontroller för AI-chip. På julafton sade Donald Trump att han tänker skriva under kongressens förslag. Det är ett politiskt besked, inte i sig en bekräftelse på att reglerna har trätt i kraft."
  ],
  sections: [
    {
      heading: "S&P 500 avslutade veckan upp 1,8 procent",
      paragraphs: [
        "Den ordinarie handeln stängde redan klockan 19.00 svensk tid på julafton. Vid stängning var S&P 500 upp 0,7 procent, Dow Jones Industrial Average 0,9 procent och Nasdaq Composite 0,6 procent, enligt Associated Press.",
        "För handelsveckan steg indexen med 1,8, 1,9 respektive 1,2 procent. Det är avslutade handelsutfall, inte indikativa kurser för juldagen. Nasdaq Composite mäter dessutom en annan uppsättning aktier än den Nasdaq 100-termin som följdes inför öppningen i går."
      ]
    },
    {
      heading: "Trump säger att han vill skriva under chipförslaget",
      paragraphs: [
        "Trump sade i en intervju med NBC på torsdagen att han tänker skriva under förslaget om skärpta exportkontroller för avancerade amerikanska AI-chip till Kina, rapporterar Reuters. Därmed har presidentens avsikt blivit tydligare sedan kongressen godkände förslaget.",
        "För bolag som Nvidia är nästa fråga vilka produkter och försäljningskanaler som faktiskt omfattas om förslaget blir lag. Det är en annan fråga än tullvillkoren i handelsvapenvilan. Ett besked om tullar innebär inte automatiskt att reglerna för chipexport lättas."
      ]
    },
    {
      heading: "Två amerikanska statistikbesked på måndag",
      paragraphs: [
        "Måndag den 28 december klockan 14.30 svensk tid publicerar Census Bureau sin preliminära novemberstatistik för utrikeshandel och lager. Det är nästa schemalagda datapunkt i den här genomgången och kommer före den ordinarie aktiehandelns öppning.",
        "Klockan 16.30 svensk tid väntas Dallas Feds decemberenkät bland tillverkare i Texas. Den ger en regional bild av industrin; förhandsstatistiken från Census Bureau och Dallas Feds enkät mäter olika delar av ekonomin."
      ]
    }
  ],
  sources: [
    {
      text: "NYSE: officiella handels- och helgtider för julafton och juldagen 2026",
      href: "https://www.nyse.com/trade/hours-calendars"
    },
    {
      text: "Nasdaq: officiell helgkalender för den amerikanska aktiemarknaden 2026",
      href: "https://www.nasdaq.com/market-activity/stock-market-holiday-schedule"
    },
    {
      text: "U.S. Census Bureau: publiceringstid för förhandsstatistiken för november den 28 december",
      href: "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    },
    {
      text: "Dallas Fed: publiceringskalender för Texas Manufacturing Outlook Survey i december",
      href: "https://www.dallasfed.org/research/surveys/tmos/"
    },
    {
      text: "Associated Press: amerikanska index vid julaftonens stängning och veckans utveckling",
      href: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-dcbd87ad2f33878336d558458af1d023"
    },
    {
      text: "Reuters: Trumps besked den 24 december om förslaget till skärpt exportkontroll för AI-chip",
      href: "https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/"
    }
  ]
};
