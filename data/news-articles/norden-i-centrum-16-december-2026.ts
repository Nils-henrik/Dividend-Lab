import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — 16 december 2026.
 * Editorial research cutoff: 2026-12-16T07:58:45+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://www.storaenso.com/en/newsroom/regulatory-and-investor-releases/2026/12/resolutions-of-stora-enso-oyjs-extraordinary-general-meeting
 * P0_SOURCE[primary]: https://www.storaenso.com/en/newsroom/regulatory-and-investor-releases/2026/10/stora-ensos-board-of-directors-approves-demerger-plan-to-separate-bergslagets-skogar-into-a-new-listed-company-announcing-strategic-targets-and-dividend-policy
 * P0_SOURCE[primary]: https://www.tgs.com/press-releases/tgs-awarded-4d-streamer-acquisition-contract-in-the-north-sea
 * P0_SOURCE[primary]: https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2026
 */
export const NORDEN_I_CENTRUM_16_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-16-december-2026",
  slug: "norden-i-centrum-16-december-2026",
  title: "Stora Enso får klartecken för Bergslagets Skogar – TGS säkrar 4D-kontrakt",
  summary:
    "Stora Ensos extra bolagsstämma har godkänt delningen som ska föra de svenska skogstillgångarna till Bergslagets Skogar. Norska TGS har samtidigt fått sitt första 4D-streamerkontrakt för sommarsäsongen 2027.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-16T07:58:46+01:00",
  url: "/news/norden-i-centrum-16-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-16.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-16.png",
  imageAlt: "Norden i centrum 2026-12-16 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 5,
  seoTitle: "Stora Enso får ja till Bergslagets Skogar – TGS får kontrakt",
  seoDescription:
    "Norden i centrum: Stora Ensos stämma godkänner delningen av Bergslagets Skogar. TGS får ett 35 dagar långt 4D-kontrakt med start i maj 2027.",
  seoKeywords: [
    "Stora Enso Bergslagets Skogar",
    "Stora Enso delning",
    "TGS 4D kontrakt",
    "Riksbanken räntebesked",
    "nordiska börsnyheter",
    "Norden i centrum"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "bolagsdelningar",
      "skogstillgångar",
      "seismik",
      "kontraktsorder",
      "penningpolitik"
    ],
    companies: ["Stora Enso", "Bergslagets Skogar", "TGS"],
    tickers: ["STE R", "TGS"],
    relatedNewsSlugs: [
      "norden-i-centrum-15-december-2026",
      "norden-i-centrum-14-december-2026",
      "norden-i-centrum-13-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Stora Enso har passerat ett avgörande formellt steg i separationen av sina svenska skogstillgångar. Den extra bolagsstämman godkände på tisdagen den gränsöverskridande partiella delningen och den villkorade bildningen av Bergslagets Skogar AB.",
    "I Norge har TGS fått sitt första 4D-streamerkontrakt för sommarsäsongen 2027. Datainsamlingen i Nordsjön ska starta i maj och pågå i omkring 35 dagar.",
    "På makrosidan ligger dagens svenska huvudpunkt fortfarande framför marknaden vid redaktionens cutoff: Riksbanken publicerar räntebeslut och penningpolitisk rapport klockan 09.30. Något utfall kan därför inte tas med i denna morgonartikel."
  ],
  sections: [
    {
      heading: "Stora Ensos ägare godkänner delningen",
      paragraphs: [
        "Stora Ensos extra bolagsstämma i Helsingfors den 15 december godkände den gränsöverskridande partiella delningen enligt den plan som styrelsen antog i oktober. Beslutet omfattar också den villkorade bildningen av Bergslagets Skogar AB, utgivningen av delningsvederlag och en minskning av Stora Ensos överkursfond.",
        "Det nya jämfört med gårdagens öppna nordiska bolagsfrågor är att ägarbeslutet nu finns på plats. Därmed har projektet lämnat förslagsstadiet och gått vidare mot genomförande, även om flera praktiska och regulatoriska moment återstår.",
        "Bergslagets Skogar får en styrelse med sex ledamöter, men valen gäller bara om delningen fullföljs. Stora Ensos styrelse kan fortfarande avstå från att genomföra transaktionen om det finns materiella skäl."
      ]
    },
    {
      heading: "Svenska skogstillgångar flyttas till ett separat bolag",
      paragraphs: [
        "Delningsplanen innebär att Stora Ensos svenska skogstillgångsverksamhet förs över till Bergslagets Skogar. Den omfattar skogsägande och skogsförvaltning, skogsbruk, produktion av färg och pigment samt projekt inom förnybar energi.",
        "Planerad genomförandedag är den 31 mars 2027. Därefter är avsikten att aktierna i Bergslagets Skogar ska tas upp till handel på Nasdaq Stockholm och Nasdaq Helsinki så snart som möjligt.",
        "Stora Ensos aktieägare ska få delningsvederlag i det nya bolaget i förhållande till sina befintliga innehav och behöver enligt planen inte vidta någon separat åtgärd. För investerare blir den centrala förändringen att exponeringen mot de svenska skogstillgångarna separeras från Stora Ensos kvarvarande verksamhet."
      ]
    },
    {
      heading: "TGS får 35 dagar i Nordsjön",
      paragraphs: [
        "TGS har tilldelats ett kontrakt för 4D-streamerinsamling i Nordsjön. Arbetet ska börja i maj 2027 och beräknas pågå i cirka 35 dagar.",
        "Bolaget beskriver uppdraget som det första 4D-streamerkontraktet för sommarsäsongen 2027. Insamlingen ska utföras med TGS GeoStreamer-teknik och ett Ramform-fartyg i norra Europa.",
        "Kund och kontraktsvärde har inte offentliggjorts. Kontraktet ger därför viss synlighet för fartygsaktiviteten, men underlaget räcker inte för att kvantifiera intäkts- eller resultateffekten."
      ]
    },
    {
      heading: "Två olika signaler för nordiska investerare",
      paragraphs: [
        "Stora Enso-beskedet handlar om struktur och värdesynliggörande. Ett separat noterat skogsbolag kan göra tillgångarnas kassaflöden, kapitalbehov och värdering tydligare, men utfallet beror fortfarande på genomförandet och de slutliga noteringsvillkoren.",
        "TGS-beskedet handlar i stället om kapacitetsutnyttjande. En bokning på omkring 35 dagar är konkret, men utan offentliggjort kontraktsvärde bör den inte översättas till en exakt resultatprognos.",
        "Tillsammans visar beskeden hur dagens nordiska nyhetsläge spänner från en stor ägar- och bolagsstruktur i Sverige och Finland till en operativ order i norsk energiservice."
      ]
    },
    {
      heading: "Det följer vi härnäst",
      paragraphs: [
        "För Stora Enso är kontrollpunkterna genomförandet av delningen den 31 mars 2027, prospektet och den efterföljande handeln i Bergslagets Skogar på börserna i Stockholm och Helsingfors.",
        "För TGS följer vi om fler fartygskontrakt tillkommer inför sommarsäsongen 2027 och om bolaget senare lämnar information som gör den ekonomiska effekten mer bedömbar.",
        "Riksbanken publicerar dagens räntebeslut och penningpolitiska rapport klockan 09.30. Räntan enligt beslutet ska börja gälla den 23 december och presskonferensen hålls klockan 11.00. Det blir dagens viktigaste nordiska makrokontrollpunkt efter denna artikels cutoff."
      ]
    }
  ],
  sources: [
    {
      text: "Stora Ensos officiella stämmokommuniké den 15 december 2026 om godkännandet av den gränsöverskridande delningen och de villkorade besluten för Bergslagets Skogar",
      href: "https://www.storaenso.com/en/newsroom/regulatory-and-investor-releases/2026/12/resolutions-of-stora-enso-oyjs-extraordinary-general-meeting"
    },
    {
      text: "Stora Ensos officiella delningsplan med verksamheter som överförs, planerad genomförandedag, delningsvederlag och avsedd notering av Bergslagets Skogar",
      href: "https://www.storaenso.com/en/newsroom/regulatory-and-investor-releases/2026/10/stora-ensos-board-of-directors-approves-demerger-plan-to-separate-bergslagets-skogar-into-a-new-listed-company-announcing-strategic-targets-and-dividend-policy"
    },
    {
      text: "TGS officiella pressmeddelande den 16 december 2026 om 4D-streamerkontraktet i Nordsjön, starten i maj och den beräknade varaktigheten på cirka 35 dagar",
      href: "https://www.tgs.com/press-releases/tgs-awarded-4d-streamer-acquisition-contract-in-the-north-sea"
    },
    {
      text: "Riksbankens officiella kalender för räntebeslutet, den penningpolitiska rapporten, ikraftträdandet och presskonferensen den 16 december 2026",
      href: "https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2026"
    }
  ]
};
