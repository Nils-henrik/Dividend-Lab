import type { NewsArticle } from "@/types/news";

/**
 * Norden i centrum — 1 december 2026.
 * Editorial research cutoff: 2026-12-01T07:58:20+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://news.cision.com/norse-atlantic-airways-as/r/norse-atlantic-asa--filing-for-bankruptcy%2Cc4431267
 * P0_SOURCE[primary]: https://hydrogenpro.com/mfn_news/hydrogenpro-asa-board-resolves-to-file-for-bankruptcy/
 * P0_SOURCE[primary]: https://www.sivers-semiconductors.com/press/sivers-semiconductors-reports-q3-2026-results-and-reaffirms-q4-2026-revenue-inflection/
 * P0_SOURCE[primary]: https://www.sivers-semiconductors.com/wp-content/uploads/2026/11/Sivers-Interim-report-Q326-261130.pdf
 */
export const NORDEN_I_CENTRUM_1_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "norden-i-centrum-1-december-2026",
  slug: "norden-i-centrum-1-december-2026",
  title: "Två norska konkursansökningar – Sivers intäkter faller 67 procent",
  summary:
    "Norse Atlantic och HydrogenPro har beslutat att lämna in konkursansökningar efter misslyckad finansiering. Samtidigt redovisar Sivers 67 procent lägre Q3-intäkter och ett kraftigt negativt kassaflöde.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-01T07:58:21+01:00",
  url: "/news/norden-i-centrum-1-december-2026",
  featured: true,
  imageUrl: "/news/generated/norden-i-centrum-2026-12-01.png",
  thumbnailImageUrl: "/news/generated/norden-i-centrum-2026-12-01.png",
  imageAlt: "Norden i centrum 2026-12-01 – DivLabs morgonöversikt över nordiska börsnyheter.",
  readingMinutes: 5,
  seoTitle: "Norse och HydrogenPro söker konkurs – Sivers tappar 67 procent",
  seoDescription:
    "Norse Atlantic och HydrogenPro beslutar om konkursansökningar. Sivers Q3-intäkter faller 67 procent och justerad EBITDA försämras.",
  seoKeywords: [
    "Norse Atlantic konkurs",
    "HydrogenPro konkurs",
    "Sivers Q3 2026",
    "norska börsen idag",
    "nordiska börsen idag",
    "Norden i centrum"
  ],
  internalLinking: {
    topics: [
      "Norden i centrum",
      "konkursansökan",
      "finansiering",
      "kvartalsrapport",
      "kassaflöde",
      "nordiska marknader"
    ],
    companies: ["Norse Atlantic Airways", "HydrogenPro", "Sivers Semiconductors"],
    tickers: ["NORSE", "HYPRO", "SIVE"],
    relatedNewsSlugs: [
      "norden-i-centrum-30-november-2026",
      "borssverige-30-november-2026",
      "norden-i-centrum-29-november-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Gårdagens största öppna Norden-fråga har fått ett definitivt styrelsesvar. Norse Atlantic ASA uppgav på måndagskvällen att inga finansierings- eller strategiska alternativ hade gett tillräcklig likviditet och beslutade därför att lämna in en konkursansökan.",
    "Senare samma kväll fattade norska HydrogenPro ett motsvarande beslut efter en lång strategisk översyn. Bolaget hade beskrivit en begränsad likviditetsbana till slutet av februari 2027 men bedömde att ingen livskraftig lösning för fortsatt drift hade säkrats.",
    "I Sverige kom samtidigt de Q3-siffror som måndagens BörsSverige väntade på. Sivers Semiconductors intäkter föll 67 procent och kassaflödet från den löpande verksamheten blev kraftigt negativt, även om bolaget hade 631,1 MSEK i kassan och inga banklån vid kvartalets slut."
  ],
  sections: [
    {
      heading: "Norse: inga livskraftiga finansieringsalternativ återstod",
      paragraphs: [
        "Norse Atlantic ASAs styrelse beslutade den 30 november att lämna in en konkursansökan till Agder tingsrätt. Bolaget uppgav att man hade prövat flera finansierings- och strategiska alternativ, inklusive lösningar för att bevara värde för fordringsägarna.",
        "Enligt bolagets besked materialiserades inget alternativ som gav tillräcklig likviditet för att möta de kortsiktiga åtagandena. En konkursförvaltare ska utses av tingsrätten och ansvara för den fortsatta processen.",
        "De kvarvarande dotterbolagen i Norse-koncernen ska enligt beskedet själva bedöma sin rättsliga möjlighet att fortsätta verksamheten utifrån respektive finansiell situation. Det går därför inte att dra samma juridiska slutsats för varje bolag i gruppen."
      ]
    },
    {
      heading: "Det här är det verifierade svaret på gårdagens fråga",
      paragraphs: [
        "Måndagens Norden-artikel beskrev att Q3-rapporten inte skulle publiceras och att Norse tidigare hade kallat den finansiella situationen kritisk. Nästa kontrollpunkt var ett verifierat besked om finansiering, strategisk lösning eller fortsatt verksamhet.",
        "Kvällens beslut besvarar den frågan: moderbolagets styrelse fann ingen tillräcklig lösning och går vidare med konkursansökan. Det är en materiellt djupare utveckling än den uteblivna rapporten på morgonen.",
        "Beskedet följer en vecka med avbruten verksamhet, uppsägningsbesked från flygplansleasegivare och konkursansökan för det norska operativa dotterbolaget. Artikeln lägger inte till några antaganden om utdelning till aktieägare eller fordringsägare."
      ]
    },
    {
      heading: "HydrogenPro fattar samma beslut efter finansieringsjakt",
      paragraphs: [
        "HydrogenPro ASAs styrelse beslutade den 30 november att lämna in en konkursansökan till Nedre Telemark tingsrätt. Domstolen ska pröva ansökan och besluta om konkursförfarande ska inledas.",
        "Bolaget inledde sin strategiska översyn i maj för att hitta finansiering, industriella alternativ, transaktioner eller kapital från befintliga och nya investerare. HydrogenPro kopplar problemen till långsammare utveckling för grön vätgas, regulatorisk osäkerhet, finansieringssvårigheter och försenade kundprojekt.",
        "Den senaste likviditetsprognosen visade enligt bolaget en begränsad kassa fram till slutet av februari 2027. Trots kostnadsåtgärder, möjliga tillgångsförsäljningar och finansieringsförsök hade ingen lösning säkrats för verksamheten därefter.",
        "Det är viktigt att skilja styrelsens beslut från domstolens nästa steg. Bolaget har beslutat att ansöka; tingsrätten avgör om konkursförfarandet öppnas och en konkursförvaltare utses."
      ]
    },
    {
      heading: "Sivers: intäkterna faller till 30,8 MSEK",
      paragraphs: [
        "Sivers Semiconductors redovisade Q3-intäkter på 30,8 MSEK, jämfört med omräknade 93,0 MSEK ett år tidigare. Nedgången var 67 procent och bolaget förklarar den främst med färre milstolpar inom kundfinansierad utveckling, så kallad NRE.",
        "Justerad EBITDA försämrades till minus 49,5 MSEK från minus 23,6 MSEK. Rörelseresultatet blev minus 82,0 MSEK, jämfört med minus 51,0 MSEK, medan resultatet efter skatt förbättrades något till minus 52,0 MSEK från minus 57,4 MSEK.",
        "Kassaflödet från den löpande verksamheten var minus 83,8 MSEK mot plus 17,5 MSEK året före. Vid kvartalets slut hade Sivers 631,1 MSEK i likvida medel och uppgav att bolaget saknade banklån."
      ]
    },
    {
      heading: "Orderpipeline vägs mot svagare resultat",
      paragraphs: [
        "Sivers lyfter fram en möjlighetsportfölj på 1,6 miljarder dollar för perioden 2027–2031. Av detta hade cirka 175 miljoner dollar gått vidare till design-win, produktionsstart eller produktion, med 16,4 miljoner dollar i offentliggjorda första order.",
        "Bolaget betonar samtidigt att pipelinen är icke-bindande och beroende av kundbeslut, tidplaner och andra osäkerheter. Det är därför inte samma sak som redovisad orderingång eller säkrade framtida intäkter.",
        "Ledningen väntar sig ett intäktslyft under Q4 och högre produktintäkter 2027, men styrelsen lämnar enligt rapporten inga framåtblickande finansiella prognoser. Nästa verifierbara svar blir därför faktiska leveranser, order och intäktsredovisning."
      ]
    },
    {
      heading: "Vad följer vi härnäst?",
      paragraphs: [
        "För Norse följer vi Agder tingsrätts hantering, den utsedda konkursförvaltarens besked och hur de kvarvarande dotterbolagen bedömer sin fortsatta verksamhet.",
        "För HydrogenPro är nästa kontrollpunkt Nedre Telemark tingsrätts beslut och information från en eventuell konkursförvaltare. Inga återvinningsvärden eller konsekvenser för aktieägare kan fastställas från dagens källor.",
        "För Sivers följer vi om de fyra kundprogram som bolaget säger går in i produktionsfas faktiskt ger leveranser och intäkter, samt om det negativa kassaflödet minskar. Eventuella kursreaktioner kräver separat färsk marknadsdata efter öppning."
      ]
    }
  ],
  sources: [
    {
      text: "Norse Atlantic ASAs officiella börsmeddelande den 30 november 2026 om styrelsens beslut att lämna in konkursansökan",
      href: "https://news.cision.com/norse-atlantic-airways-as/r/norse-atlantic-asa--filing-for-bankruptcy%2Cc4431267"
    },
    {
      text: "HydrogenPro ASAs officiella besked om konkursansökan, likviditetsprognosen och den misslyckade strategiska översynen",
      href: "https://hydrogenpro.com/mfn_news/hydrogenpro-asa-board-resolves-to-file-for-bankruptcy/"
    },
    {
      text: "Sivers Semiconductors officiella Q3-meddelande med finansiella nyckeltal och uppgifter om orderpipeline",
      href: "https://www.sivers-semiconductors.com/press/sivers-semiconductors-reports-q3-2026-results-and-reaffirms-q4-2026-revenue-inflection/"
    },
    {
      text: "Sivers Semiconductors fullständiga Q3-rapport för januari–september 2026 med resultat, kassaflöde och balansräkning",
      href: "https://www.sivers-semiconductors.com/wp-content/uploads/2026/11/Sivers-Interim-report-Q326-261130.pdf"
    }
  ]
};
