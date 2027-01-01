import type { NewsArticle } from "@/types/news";

/**
 * USA i fokus — 1 januari 2027.
 * Editorial research cutoff: 2027-01-01T14:03:35+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.nyse.com/trade/hours-calendars
 * P0_SOURCE[primary]: https://www.dol.gov/ui/data.pdf
 * P0_SOURCE[primary]: https://content.govdelivery.com/accounts/USDHSCBP/bulletins/43829e7
 * P0_SOURCE[primary]: https://www.bls.gov/schedule/2027/01_sched_list.htm
 * P0_SOURCE[secondary]: https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-thursday-12312026-139288967
 * P0_SOURCE[secondary]: https://www.reuters.com/world/us/us-weekly-jobless-claims-edged-up-last-week-2026-12-31/
 */
export const USA_I_FOKUS_1_JANUARI_2027_ARTICLE: NewsArticle = {
  id: "usa-i-fokus-1-januari-2027",
  slug: "usa-i-fokus-1-januari-2027-wall-street-arsfacit-jobb-koppar",
  title: "Wall Street stängt på nyårsdagen – S&P 500 slutade 2026 på plus",
  summary: "S&P 500 föll under årets sista börspass men steg 6,1 procent under 2026. De nya arbetslöshetsansökningarna ökade till 188 000, och USA:s tilläggstull på vissa kopparprodukter har börjat gälla.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2027-01-01T14:04:34+01:00",
  url: "/news/usa-i-fokus-1-januari-2027-wall-street-arsfacit-jobb-koppar",
  featured: true,
  imageUrl: "/news/generated/usa-i-fokus-2027-01-01.png",
  thumbnailImageUrl: "/news/generated/usa-i-fokus-2027-01-01.png",
  imageAlt: "USA i fokus 2027-01-01 – DivLabs översikt över den amerikanska börsmarknaden inför Wall Streets öppning.",
  readingMinutes: 3,
  seoTitle: "USA-börsen 1 januari 2027: Stängt på nyårsdagen – så gick 2026",
  seoDescription: "Wall Street håller stängt på nyårsdagen. Se börsårets slutresultat, utfallet för USA:s arbetslöshetsansökningar och vad som gäller för den nya koppartullen.",
  seoKeywords: [
    "USA-börsen 1 januari 2027",
    "Wall Street nyårsdagen",
    "S&P 500 avkastning 2026",
    "USA arbetslöshetsansökningar",
    "USA koppartull"
  ],
  internalLinking: {
    topics: [
      "USA i fokus",
      "Wall Street",
      "S&P 500",
      "amerikansk arbetsmarknad",
      "koppar"
    ],
    relatedNewsSlugs: [
      "usa-i-fokus-31-december-2026-fedprotokoll-koppartull",
      "usa-i-fokus-29-december-2026-tioarsranta-varuunderskott"
    ]
  },
  showDisclaimer: true,
  intro: [
    "USA:s aktiebörser håller stängt på nyårsdagen. Det senaste facit är därför torsdagens stängning: S&P 500 föll 0,9 procent under årets sista handelspass men steg 6,1 procent under 2026.",
    "Två av gårdagens bevakningspunkter har nu fått svar. De nya arbetslöshetsansökningarna ökade till 188 000, och USA:s tullmyndighet har specificerat vilka raffinerade kopparprodukter och legeringar som omfattas av tilläggstullen som började gälla i morse."
  ],
  sections: [
    {
      heading: "Svag sista handelsdag men plus för helåret",
      paragraphs: [
        "På nyårsafton föll både S&P 500 och Dow Jones Industrial Average med 0,9 procent. Nasdaq Composite backade 1,0 procent, enligt Associated Press. För helåret steg Dow med 3,0 procent och Nasdaq Composite med 5,4 procent. Årsförändringarna avser indexnivåerna, utan återinvesterade utdelningar.",
        "S&P 500 låg på plus 7,1 procent för året vid onsdagens stängning. Torsdagens nedgång tog alltså ned årets uppgång till 6,1 procent. Det är nu det slutliga börsårsfacitet, inte en notering från dagens förmarknad."
      ]
    },
    {
      heading: "Fler ansökningar om arbetslöshetsersättning",
      paragraphs: [
        "USA:s arbetsmarknadsdepartement rapporterade att de nya ansökningarna ökade med 6 000 till säsongsrensade 188 000 under veckan som slutade den 26 december, från reviderade 182 000 veckan före. Fyraveckorssnittet steg till 186 250.",
        "Siffrorna bör läsas med viss försiktighet. Reuters rapporterar att tekniska störningar efter cyberangrepp har påverkat hanteringen i flera delstater och att vissa delstatssiffror bygger på uppskattningar. Veckotalet mäter dessutom ersättningsansökningar, inte hur många jobb som skapats eller försvunnit."
      ]
    },
    {
      heading: "Koppartullen gäller från och med i dag",
      paragraphs: [
        "Den amerikanska tullmyndigheten publicerade sina anvisningar efter torsdagens börsstängning. Tilläggstullen på 15 procent började gälla klockan 06.01 svensk tid den 1 januari för angivna kategorier av raffinerad koppar och kopparlegeringar. Det är varukoderna i anvisningen som avgör vilka produkter som träffas, inte om slutprodukten i största allmänhet innehåller koppar.",
        "Myndigheten anger också att funktionen för att rapportera i vilka länder kopparn smälts respektive gjutits ska bli tillgänglig i tullsystemet den 1 februari. Det är ett separat datum från själva tullstarten."
      ]
    },
    {
      heading: "Nästa handelspass på måndag",
      paragraphs: [
        "NYSE:s nästa ordinarie handelspass är måndagen den 4 januari, med öppning klockan 15.30 svensk tid. Bureau of Labor Statistics har planerat statistiken över lediga jobb för november till tisdagen den 5 januari klockan 16.00. Den bredare jobbrapporten för december kommer enligt kalendern fredagen den 8 januari klockan 14.30."
      ]
    }
  ],
  sources: [
    {
      text: "NYSE – handelskalender och ordinarie öppettider för 2027",
      href: "https://www.nyse.com/trade/hours-calendars"
    },
    {
      text: "USA:s arbetsmarknadsdepartement – veckorapporten om arbetslöshetsansökningar den 31 december",
      href: "https://www.dol.gov/ui/data.pdf"
    },
    {
      text: "U.S. Customs and Border Protection – tullsatser, varukoder och rapportering för raffinerad koppar",
      href: "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/43829e7"
    },
    {
      text: "Bureau of Labor Statistics – publiceringskalender för januari 2027",
      href: "https://www.bls.gov/schedule/2027/01_sched_list.htm"
    },
    {
      text: "Associated Press via ABC News – indexens stängning den 31 december och avkastningen 2026",
      href: "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-thursday-12312026-139288967"
    },
    {
      text: "Reuters – torsdagens arbetslöshetsansökningar och störningar i delstaternas rapportering",
      href: "https://www.reuters.com/world/us/us-weekly-jobless-claims-edged-up-last-week-2026-12-31/"
    }
  ]
};
