import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 20 december 2026.
 * Editorial research cutoff: 2026-12-20T14:03:11+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.bea.gov/news/schedule?mod=article_inline
 * P0_SOURCE[primary]: https://www.census.gov/economic-indicators/calendar-listview-2026.html
 * P0_SOURCE[primary]: https://www.conference-board.org/topics/consumer-confidence/
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars?os=os/
 * P0_SOURCE[secondary]: https://www.reuters.com/business/wall-st-week-ahead-inflation-data-headlines-holiday-shortened-week-investors-2026-12-18/
 * P0_SOURCE[secondary]: https://www.kiplinger.com/investing/stocks/17494/next-week-earnings-calendar-stocks
 */
export const USA_I_FOKUS_20_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-20-december-2026",
  slug: "usa-i-fokus-20-december-2026-pce-bnp-julhandel",
  title: "Veckan som kommer: PCE och BNP möter julkort handel",
  summary:
    "Wall Street går in i en julförkortad vecka där onsdagens PCE-inflation, BNP-revidering, orderingång och bostadsdata samlas före torsdagens tidiga stängning.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-20T14:03:12+01:00",
  url: "/news/usa-i-fokus-20-december-2026-pce-bnp-julhandel",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-20.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-20.png",
  imageAlt: "USA i fokus 2026-12-20 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 5,
  seoTitle: "USA veckan: PCE, BNP och julförkortad handel",
  seoDescription:
    "USA veckan 21–25 december 2026: PCE-inflation, BNP, konsumentförtroende, orderingång och bostadsdata inför tidig julstängning.",
  seoKeywords: [
    "Wall Street veckan",
    "PCE inflation november 2026",
    "USA BNP tredje kvartalet 2026",
    "USA konsumentförtroende",
    "durable goods november 2026",
    "USA börsens öppettider jul 2026",
    "USA rapportkalender"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "Veckan som kommer",
      "inflation",
      "Federal Reserve",
      "BNP",
      "konsumentförtroende",
      "industridata",
      "bostadsmarknad",
      "företagsrapporter"
    ],
    companies: ["Paychex", "KB Home"],
    tickers: ["PAYX", "KBH"],
    relatedNewsSlugs: [
      "usa-i-fokus-19-december-2026-chiprally-micron-jabil-makro",
      "usa-i-fokus-17-december-2026-jabil-lennar-micron-terminer",
      "usa-i-fokus-16-december-2026-ppi-ai-terminer-detaljhandel"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA:s kontantmarknad är stängd på söndagen. När handeln återupptas på måndag möter investerarna en julförkortad vecka där merparten av den marknadskänsliga statistiken samlas på onsdag.",
    "Veckans viktigaste punkt är novemberutfallet för Federal Reserves föredragna inflationsmått PCE. Samtidigt publiceras den tredje beräkningen av BNP för tredje kvartalet, varaktiga varor samt senare under dagen försäljningen av nya bostäder.",
    "Rapportkalendern är tunn. Paychex och KB Home är de tydligaste bolagspunkterna på tisdagen, medan torsdagens aktiehandel stänger tidigt och fredagen är helt stängd för jul."
  ],
  sections: [
    {
      heading: "Onsdag samlar veckans tyngsta besked",
      paragraphs: [
        "Bureau of Economic Analysis publicerar både Personal Income and Outlays för november och den tredje BNP-beräkningen för tredje kvartalet klockan 08.30 Eastern Time på onsdag den 23 december. Det motsvarar klockan 14.30 i Stockholm.",
        "PCE-statistiken omfattar både total och underliggande inflation. Enligt en Reutersenkät väntas kärn-PCE ha stigit 3,3 procent i årstakt i november, men detta är endast en förväntan; utfallet publiceras efter artikelns cutoff.",
        "Reuters bedömer PCE som veckans viktigaste marknadskänsliga publicering eftersom den kan påverka förväntningarna på Federal Reserves räntebana under 2027."
      ]
    },
    {
      heading: "BNP, orderingång och bostäder kommer samma dag",
      paragraphs: [
        "Samtidigt med PCE publicerar BEA den tredje beräkningen av USA:s BNP för tredje kvartalet, tillsammans med uppdateringar om branscher och företagsvinster.",
        "Census Bureau publicerar också novemberrapporten över varaktiga varor klockan 08.30 Eastern Time. Klockan 10.00, motsvarande 16.00 i Stockholm, följer försäljningen av nya bostäder för november.",
        "Kombinationen gör onsdagen till veckans tydligaste kontrollpunkt för inflation, tillväxt, företagens investeringsefterfrågan och bostadsmarknaden. Inga utfall eller marknadsreaktioner från dessa publiceringar föregrips."
      ]
    },
    {
      heading: "Konsumentförtroendet öppnar statistikveckan",
      paragraphs: [
        "På måndagen finns inga lika tunga schemalagda amerikanska statistiksläpp. På tisdagen den 22 december publicerar The Conference Board sitt konsumentförtroendeindex för december klockan 10.00 Eastern Time, motsvarande 16.00 i Stockholm.",
        "Utfallet blir en ny kontrollpunkt efter förra veckans detaljhandel, som var i stort sett oförändrad från oktober men 6,2 procent högre än ett år tidigare.",
        "Statistiken kan ge mer information om hushållens syn på ekonomi och arbetsmarknad inför årsskiftet, men indexnivån är okänd vid artikelns cutoff."
      ]
    },
    {
      heading: "Paychex och KB Home i en tunn rapportkalender",
      paragraphs: [
        "Det separata rapportsvepet visar få större amerikanska rapporter under julveckan. Enligt Kiplingers kalender väntas Paychex rapportera före tisdagens öppning och KB Home efter stängning samma dag.",
        "Konsensus i kalendern är 1,28 dollar per aktie för Paychex och 1,22 dollar per aktie för KB Home. Det är analytikerestimat och inte verifierade utfall.",
        "För KB Home blir orderingång, leveranser, marginal och utsikter särskilt relevanta efter förra veckans svaga ordersignal från Lennar. För Paychex ligger fokus på intäkter, marginal och vägledning om efterfrågan på personal- och lönetjänster."
      ]
    },
    {
      heading: "Tunn handel kan förstärka rörelser",
      paragraphs: [
        "NYSE stänger den ordinarie aktiehandeln klockan 13.00 Eastern Time på torsdag den 24 december, motsvarande 19.00 i Stockholm. På fredag den 25 december är marknaden stängd för jul.",
        "Reuters räknar med lägre handelsvolymer mot årsskiftet. När likviditeten minskar kan enskilda affärer få större genomslag, vilket gör att små nyhetsöverraskningar kan ge större rörelser än normalt.",
        "Förra veckan steg S&P 500 3,33 procent och Nasdaq 5,51 procent, men Micron föll efter rekordresultat. Nästa vecka prövas därför både inflationsbilden och om den breda återhämtningen håller i en tunnare marknad."
      ]
    }
  ],
  sources: [
    {
      text: "U.S. Bureau of Economic Analysis: officiellt publiceringsschema för PCE, personalinkomster och BNP den 23 december 2026",
      href: "https://www.bea.gov/news/schedule?mod=article_inline"
    },
    {
      text: "U.S. Census Bureau: officiellt publiceringsschema för varaktiga varor och försäljning av nya bostäder i december 2026",
      href: "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    },
    {
      text: "The Conference Board: officiellt besked om konsumentförtroendets nästa publicering den 22 december 2026",
      href: "https://www.conference-board.org/topics/consumer-confidence/"
    },
    {
      text: "NYSE: officiell kalender med tidig stängning den 24 december och julhelgens handelstider",
      href: "https://www.nyse.com/trade/hours-calendars?os=os/"
    },
    {
      text: "Reuters: veckoförhandsrapport den 18 december 2026 med PCE-fokus, marknadskontext och inflationsförväntningar",
      href: "https://www.reuters.com/business/wall-st-week-ahead-inflation-data-headlines-holiday-shortened-week-investors-2026-12-18/"
    },
    {
      text: "Kiplinger: rapportkalender för veckan 21–25 december 2026 med Paychex och KB Home samt konsensusestimat",
      href: "https://www.kiplinger.com/investing/stocks/17494/next-week-earnings-calendar-stocks"
    }
  ]
};
