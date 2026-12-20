import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — Veckan som kommer — 20 december 2026.
 * Editorial research cutoff: 2026-12-20T08:19:34+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2026/2026-12-22/
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/publiceringskalendern/?dateFrom=2026-01-01&dateTo=2026-12-31&period=Custom
 * P0_SOURCE[primary]: https://via.tt.se/announcement/4632913?publisherId=2899986
 * P0_SOURCE[primary]: https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm
 */
export const BORSSVERIGE_20_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-20-december-2026",
  slug: "borssverige-20-december-2026",
  title: "Veckan som kommer: Riksbanksprotokoll, konsumtionsdata och Qliros budstart",
  summary:
    "Qliros acceptperiod börjar på måndag. På tisdag väntar svensk konsumtions- och konjunkturdata samt Riksbankens protokoll, innan producentpriserna avslutar en kort börsvecka.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-20T08:19:35+01:00",
  url: "/news/borssverige-20-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-20.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-20.png",
  imageAlt: "BörsSverige 2026-12-20 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 4,
  seoTitle: "Börsveckan: Riksbanksprotokoll, konsumtion och Qliro",
  seoDescription:
    "Veckan som kommer på Stockholmsbörsen: Qliros budstart, svensk konsumtions- och konjunkturdata, Riksbankens protokoll och producentpriser.",
  seoKeywords: [
    "Stockholmsbörsen veckan",
    "Riksbanken protokoll december 2026",
    "svensk hushållskonsumtion november 2026",
    "Konjunkturbarometern december 2026",
    "producentpriser Sverige november 2026",
    "Qliro bud Svea Bank",
    "Veckan som kommer"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "Veckan som kommer",
      "penningpolitik",
      "hushållskonsumtion",
      "konjunktur",
      "producentpriser",
      "uppköpserbjudanden"
    ],
    companies: ["Qliro", "Svea Bank"],
    tickers: ["QLIRO"],
    relatedNewsSlugs: [
      "borssverige-19-december-2026",
      "borssverige-18-december-2026",
      "borssverige-17-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Nästa svenska börsvecka komprimeras till tre handelsdagar. Nasdaq Stockholm är öppet måndag till onsdag men stängt på julafton och juldagen, medan helgen följer direkt därefter.",
    "Tisdag blir veckans tyngsta informationsdag. Konjunkturbarometern och novemberutfallet för hushållens konsumtion publiceras klockan 08.00, följt av Riksbankens protokoll klockan 09.30. På onsdag kommer novemberutfallet för producent- och importpriser.",
    "På bolagssidan börjar acceptperioden i Svea Banks kontanterbjudande till Qliros aktieägare på måndag. Söndagens artikel föregriper inga statistikutfall, ledamotsbedömningar eller marknadsreaktioner som ännu inte har publicerats."
  ],
  sections: [
    {
      heading: "Qliros aktieägare kan ta ställning från måndag",
      paragraphs: [
        "Acceptperioden i Svea Banks kontanterbjudande till Qliros aktieägare börjar måndagen den 21 december. Erbjudandet är 23,50 kronor kontant per aktie.",
        "Svea Bank ägde 3,48 procent av Qliro när erbjudandet offentliggjordes och hade avtal om att köpa ytterligare 38,82 procent. Erbjudandet är fullt finansierat med tillgängliga likvida medel och har inget finansieringsvillkor.",
        "För Qliros aktieägare är nästa kontrollpunkt hur stor anslutningen blir. Om Svea Bank passerar 90 procent av aktierna avser banken att inleda tvångsinlösen och verka för avnotering, men något sådant utfall kan inte tas för givet i förväg."
      ]
    },
    {
      heading: "Konsumtion och konjunktur ger besked på tisdag morgon",
      paragraphs: [
        "SCB:s publiceringskalender samlar flera marknadsrelevanta svenska datapunkter tisdagen den 22 december. Konjunkturbarometern för december och hushållens konsumtion för november publiceras klockan 08.00.",
        "Det nya konsumtionsutfallet blir viktigt efter att oktoberindikatorn visade en säsongsrensad volymökning på 0,4 procent från september och 2,2 procent från oktober 2025. Novemberdata visar om hushållens efterfrågan fortsatte att stärkas inför julhandeln.",
        "Konjunkturbarometern ger samtidigt en färsk bild av hur svenska företag och hushåll ser på ekonomin. För börsen är förändringen i stämningsläget viktigare än att på förhand anta om utfallet blir starkt eller svagt."
      ]
    },
    {
      heading: "Riksbanksprotokollet visar resonemanget bakom 2 procent",
      paragraphs: [
        "Riksbanken publicerar protokollet från direktionens penningpolitiska möte tisdagen den 22 december klockan 09.30. Mötet hölls den 15 december och ledde till att styrräntan lämnades oförändrad på 2 procent.",
        "Själva räntenivån är redan känd och börjar gälla den 23 december. Det nya i protokollet blir hur ledamöterna resonerade om inflation, krona, tillväxt och tidpunkten för en möjlig framtida höjning.",
        "Det gör protokollet relevant för banker, fastighetsbolag och andra räntekänsliga aktier. Artikeln förutsätter inte att protokollet ändrar marknadens prissättning; en sådan slutsats kräver det faktiska dokumentet och verifierad marknadsdata efter publiceringen."
      ]
    },
    {
      heading: "Producent- och importpriser avslutar statistikveckan",
      paragraphs: [
        "Onsdagen den 23 december publicerar SCB producent- och importprisindex för november. Oktoberutfallet visade att producentpriserna steg 0,9 procent från september och 11,8 procent jämfört med ett år tidigare.",
        "Importpriserna steg 1,6 procent i oktober och låg 17,6 procent över nivån ett år tidigare. Novemberutfallet blir därför en konkret kontrollpunkt för hur krona, energi och internationella kostnader slår mot svenska företags prisbild.",
        "För investerare är frågan inte bara den samlade indexförändringen. Skillnaden mellan hemma-, export- och importmarknad kan ge ledtrådar om var kostnadstrycket är störst, men bolagsspecifika marginaleffekter måste fortfarande verifieras i respektive företags rapportering."
      ]
    },
    {
      heading: "Tre handelsdagar – sedan julstängt",
      paragraphs: [
        "Nasdaqs officiella handelskalender anger att aktiehandeln i Stockholm är stängd torsdag den 24 december och fredag den 25 december. Med helgen direkt därefter blir måndag–onsdag veckans enda ordinarie handelsdagar.",
        "Den korta veckan koncentrerar de verifierade hållpunkterna till tisdag och onsdag. Den innebär inte i sig att en viss kursrörelse eller handelsvolym kan förutsägas.",
        "Gårdagens Saab- och Volvo Cars-besked upprepas inte här. Veckans nya kontrollpunkter är Qliros budprocess, hushållens efterfrågan, företagens och konsumenternas konjunktursyn, Riksbankens interna resonemang samt novemberutfallet för producent- och importpriser."
      ]
    },
    {
      heading: "Veckan dag för dag",
      paragraphs: [
        "Måndag 21 december börjar acceptperioden i Svea Banks erbjudande till Qliros aktieägare.",
        "Tisdag 22 december publiceras Konjunkturbarometern och hushållens konsumtion klockan 08.00. Riksbankens penningpolitiska protokoll följer klockan 09.30.",
        "Onsdag 23 december publiceras producent- och importprisindex för november. Torsdag och fredag är Nasdaq Stockholm stängt."
      ]
    }
  ],
  sources: [
    {
      text: "Riksbankens officiella kalenderpost för publiceringen av protokollet från det penningpolitiska mötet den 15 december 2026",
      href: "https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2026/2026-12-22/"
    },
    {
      text: "SCB:s officiella publiceringskalender med Konjunkturbarometern, hushållens konsumtion och producent- och importprisindex den 22–23 december 2026",
      href: "https://www.scb.se/hitta-statistik/publiceringskalendern/?dateFrom=2026-01-01&dateTo=2026-12-31&period=Custom"
    },
    {
      text: "Svea Banks officiella erbjudandekommuniké med kontantvederlaget, ägarandelarna, finansieringen och villkoren för budet på Qliro",
      href: "https://via.tt.se/announcement/4632913?publisherId=2899986"
    },
    {
      text: "Nasdaqs officiella handelskalender för Stockholm med stängningsdagarna den 24 och 25 december 2026",
      href: "https://www.nasdaq.com/european-market-activity/trading-hours?market=stockholm"
    }
  ]
};
