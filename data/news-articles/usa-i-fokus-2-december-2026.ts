import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 2 december 2026.
 * Editorial research cutoff: 2026-12-02T14:03:25+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://investor.marvell.com/_assets/_f8f97fd21c26b38792bb59ba5eabada4/marvell/news/2026-12-01_Marvell_Technology_Inc_Reports_Third_Quarter_of_1045.pdf
 * P0_SOURCE[primary]: https://www.bls.gov/news.release/jolts.htm
 * P0_SOURCE[primary]: https://investor.salesforce.com/news/news-details/2026/Salesforce-Announces-Date-of-Third-Quarter-Fiscal-2027-Earnings-Release-and-Webcast/
 * P0_SOURCE[secondary]: https://www.reuters.com/business/nasdaq-futures-slip-ai-rebound-loses-momentum-2026-12-02/
 */
export const USA_I_FOKUS_2_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-2-december-2026",
  slug: "usa-i-fokus-2-december-2026-marvell-jolts-nasdaq",
  title: "USA i fokus: Marvell faller trots rekordintäkter när Nasdaq-terminen backar",
  summary:
    "Marvell föll 7,1 procent i förhandeln trots rekordintäkter och höjd långsiktig prognos. Nasdaq 100-terminen backade 0,71 procent, medan JOLTS gav 7,7 miljoner lediga jobb och Salesforce väntar efter stängning.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-02T14:03:26+01:00",
  url: "/news/usa-i-fokus-2-december-2026-marvell-jolts-nasdaq",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2026-12-02.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2026-12-02.png",
  imageAlt: "USA i fokus 2026-12-02 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 6,
  seoTitle: "Wall Street: Marvell faller efter rapport, Nasdaq-termin ned",
  seoDescription:
    "USA i fokus 2 december: Marvell föll 7,1 procent trots rekordintäkter, Nasdaq 100-terminen backade och JOLTS visade 7,7 miljoner lediga jobb.",
  seoKeywords: [
    "Wall Street terminer",
    "Marvell rapport",
    "Marvell aktie",
    "Nasdaq 100 termin",
    "JOLTS oktober 2026",
    "AI aktier USA",
    "Salesforce rapport"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "AI-infrastruktur",
      "halvledare",
      "arbetsmarknad",
      "företagsrapporter",
      "Nasdaq"
    ],
    companies: ["Marvell Technology", "Lumentum", "Nvidia", "Salesforce"],
    tickers: ["MRVL", "LITE", "NVDA", "CRM"],
    relatedNewsSlugs: [
      "usa-i-fokus-1-december-2026-rubrik-ai-jolts-marvell",
      "usa-i-fokus-30-november-2026-terminer-ai-opec",
      "usa-i-fokus-29-november-2026-jobbdata-salesforce-marvell"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Gårdagens öppna frågor har nu fått två tydliga svar. Marvell redovisade rekordintäkter efter Wall Streets stängning, men aktien föll 7,1 procent i onsdagens förhandel när investerare enligt Reuters oroade sig för det planerade förvärvet av Lumentum.",
    "Samtidigt tappade AI-återhämtningen fart inför öppningen. Klockan 07.13 amerikansk östkusttid var Nasdaq 100-terminen ned 0,71 procent, medan S&P 500-terminen var nära oförändrad och Dow-terminen steg.",
    "JOLTS för oktober visade 7,7 miljoner lediga jobb, i stort sett oförändrat från månaden före. Efter dagens cutoff riktas rapportfokus mot Salesforce, som publicerar sitt tredje kvartal efter stängning."
  ],
  sections: [
    {
      heading: "Marvell sätter intäktsrekord",
      paragraphs: [
        "Marvells omsättning steg 52 procent från året före till rekordhöga 3,155 miljarder dollar under tredje kvartalet i räkenskapsåret 2027. Datacenterverksamheten växte 75 procent jämfört med samma period föregående år.",
        "GAAP-resultatet uppgick till 693,1 miljoner dollar, motsvarande 0,75 dollar per utspädd aktie. Det justerade resultatet var 1,025 miljarder dollar eller 1,11 dollar per aktie.",
        "Det operativa kassaflödet nådde rekordhöga 775,5 miljoner dollar. Bruttomarginalen var 52,8 procent enligt GAAP och 58,4 procent justerat."
      ]
    },
    {
      heading: "Stark guidning räckte inte i förhandeln",
      paragraphs: [
        "För fjärde kvartalet guidar Marvell för en omsättning på 3,9 miljarder dollar, med ett intervall på plus eller minus 5 procent. Bolaget räknar samtidigt med att datacenterintäkterna mer än fördubblas jämfört med året före.",
        "Marvell höjde också sin intäktsprognos för räkenskapsåret 2028 jämfört med beskedet på investerardagen den 6 oktober. Det är en framåtblickande bolagsprognos och inte ett realiserat utfall.",
        "Trots rapporten föll Marvell 7,1 procent och Lumentum 5,9 procent i förhandeln enligt Reuters. Nyhetsbyrån kopplade reaktionen till investerarnas oro kring Marvells planerade aktiefinansierade förvärv av Lumentum."
      ]
    },
    {
      heading: "JOLTS ger svar på gårdagens makrofråga",
      paragraphs: [
        "U.S. Bureau of Labor Statistics rapporterade 7,7 miljoner lediga jobb i oktober. Nivån var i stort sett oförändrad, liksom antalet nyanställningar på 5,4 miljoner och totala separationer på 5,2 miljoner.",
        "Antalet frivilliga uppsägningar var 3,3 miljoner och uppsägningar samt avsked 1,6 miljoner. Båda nivåerna förändrades lite under månaden.",
        "Jämfört med ett år tidigare ökade antalet lediga jobb med 569 000. Inom finans och försäkring ökade de med 162 000, medan delstatlig och lokal offentlig sektor exklusive utbildning minskade med 69 000."
      ]
    },
    {
      heading: "Nasdaq-terminen leder nedgången",
      paragraphs: [
        "Vid Reuters mättidpunkt klockan 07.13 ET var Dow-terminen upp 216 punkter, eller 0,42 procent. S&P 500-terminen var ned 0,04 procent och Nasdaq 100-terminen tappade 0,71 procent.",
        "Nvidia föll 1,7 procent i förhandeln efter tre handelsdagar med en sammanlagd uppgång på omkring 5 procent. Även andra AI- och halvledarrelaterade aktier handlades lägre.",
        "Terminsbilden innebär att gårdagens återhämtning i AI-relaterade aktier inte höll i hela vägen fram till dagens cutoff. Den ordinarie handeln avgör om svagheten består efter öppning."
      ]
    },
    {
      heading: "Salesforce väntar efter stängning",
      paragraphs: [
        "Salesforce publicerar sitt tredje kvartal för räkenskapsåret 2027 efter Wall Streets stängning onsdagen den 2 december. Bolagets webbsändning börjar klockan 17.00 ET, motsvarande 23.00 svensk tid.",
        "Omsättning, marginaler, kassaflöde och guidning blir centrala datapunkter när rapporten finns. Inget rapportutfall eller någon efterhandelsreaktion föregrips i denna artikel.",
        "Dagens investerare får därför väga verifierade svar från Marvell och JOLTS mot en svagare tekniktermin, samtidigt som nästa stora bolagskatalysator ligger efter artikelns redaktionella cutoff."
      ]
    }
  ],
  sources: [
    {
      text: "Marvell Investor Relations: officiell Q3 FY2027-rapport med omsättning, marginaler, resultat, kassaflöde, guidning och transaktionsuppdatering",
      href: "https://investor.marvell.com/_assets/_f8f97fd21c26b38792bb59ba5eabada4/marvell/news/2026-12-01_Marvell_Technology_Inc_Reports_Third_Quarter_of_1045.pdf"
    },
    {
      text: "U.S. Bureau of Labor Statistics: officiell JOLTS-rapport för oktober 2026 med lediga jobb, nyanställningar och separationer",
      href: "https://www.bls.gov/news.release/jolts.htm"
    },
    {
      text: "Salesforce Investor Relations: officiellt besked om Q3 FY2027-rapport efter stängning den 2 december och webbsändning klockan 17.00 ET",
      href: "https://investor.salesforce.com/news/news-details/2026/Salesforce-Announces-Date-of-Third-Quarter-Fiscal-2027-Earnings-Release-and-Webcast/"
    },
    {
      text: "Reuters: färska USA-terminer och förhandelsreaktioner i Marvell, Lumentum, Nvidia och AI-relaterade aktier den 2 december 2026",
      href: "https://www.reuters.com/business/nasdaq-futures-slip-ai-rebound-loses-momentum-2026-12-02/"
    }
  ]
};
