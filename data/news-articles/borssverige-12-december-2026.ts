import type { NewsArticle } from "@/types/news";

/**
 * BörsSverige — Veckan som gått — 12 december 2026.
 * Editorial research cutoff: 2026-12-12T08:17:30+01:00
 * P0_FACT_GATE=PASS
 * P0_SOURCE[primary]: https://group.systemair.com/news/press-releases/2026/systemair-ab-interim-report-q2-202627-aug-oct/
 * P0_SOURCE[primary]: https://investors.boliden.com/en/press/boliden-guidance-2027-2503386
 * P0_SOURCE[primary]: https://svolder.se/releases/svolders-delarsrapport-i-2026-2027/
 * P0_SOURCE[primary]: https://www.scb.se/hitta-statistik/statistik-efter-amne/nationalrakenskaper/ovrigt/nationalrakenskaper-ovrigt/pong/statistiknyhet/nationalrakenskaper-ovrigt-bnp-indikator-manad-oktober-2026/
 */
export const BORSSVERIGE_12_DECEMBER_2026_ARTICLE: NewsArticle = {
  id: "borssverige-12-december-2026",
  slug: "borssverige-12-december-2026",
  title: "Veckan som gått: Systemair växte men tappade marginal – Boliden guidar för 2027",
  summary:
    "Systemairs försäljning ökade 7 procent men den justerade rörelsemarginalen sjönk. Boliden guidar för 15,5 miljarder kronor i investeringar 2027, medan Svolder slog småbolagsindex och svensk BNP backade i oktober.",
  category: "market",
  source: "DivLab Redaktion",
  publishedAt: "2026-12-12T08:17:31+01:00",
  url: "/news/borssverige-12-december-2026",
  featured: true,
  imageUrl: "/news/generated/borssverige-2026-12-12.png",
  thumbnailImageUrl: "/news/generated/borssverige-2026-12-12.png",
  imageAlt: "BörsSverige 2026-12-12 – DivLabs morgonöversikt över svenska börsnyheter.",
  readingMinutes: 5,
  seoTitle: "Systemair tappar marginal – Boliden guidar för 2027",
  seoDescription:
    "Veckan på Stockholmsbörsen: Systemair växte men tappade marginal, Boliden guidar för 15,5 miljarder i investeringar och Svolder slog småbolagsindex.",
  seoKeywords: [
    "Systemair rapport Q2 2026",
    "Boliden guidance 2027",
    "Svolder delårsrapport",
    "svensk BNP oktober 2026",
    "Stockholmsbörsen veckan",
    "Veckan som gått"
  ],
  internalLinking: {
    topics: [
      "BörsSverige",
      "Veckan som gått",
      "bolagsrapporter",
      "rörelsemarginal",
      "gruvinvesteringar",
      "småbolag",
      "svensk BNP"
    ],
    companies: ["Systemair", "Boliden", "Svolder"],
    tickers: ["SYSR", "BOL", "SVOL B"],
    relatedNewsSlugs: [
      "borssverige-7-december-2026",
      "borssverige-6-december-2026",
      "norden-i-centrum-12-december-2026"
    ]
  },
  showDisclaimer: true,
  intro: [
    "Veckans svenska bokslut ger nu svar på flera frågor som söndagens kalender pekade ut. Systemair fortsatte att växa i samtliga regioner, men lönsamheten försvagades mot fjolårets rekordkvartal. Svolder överträffade samtidigt sitt jämförelseindex under sitt första kvartal.",
    "Utanför rapportflödet satte Boliden siffror på 2027: investeringarna beräknas till 15,5 miljarder kronor och planerade smältverksstopp väntas belasta rörelseresultatet med 800 miljoner kronor. SCB:s BNP-indikator visade dessutom att svensk aktivitet minskade i oktober.",
    "Dagens Norden i centrum behandlar redan inflation och Rustas rapport. BörsSverige fördjupar därför de andra stora svenska beskeden från veckan och anger inga kursrörelser eftersom marknaden är stängd."
  ],
  sections: [
    {
      heading: "Systemair växte 7 procent – marginalen föll till 11,0 procent",
      paragraphs: [
        "Systemairs nettoomsättning steg med 7 procent till 3 505 MSEK under andra kvartalet, augusti–oktober, från 3 271 MSEK ett år tidigare. Den organiska tillväxten var 4 procent, jämfört med 8 procent i jämförelsekvartalet.",
        "Det justerade rörelseresultatet blev 384 MSEK mot 390 MSEK. Därmed sjönk den justerade rörelsemarginalen till 11,0 procent från 11,9 procent. Rapporterat rörelseresultat föll till 268 MSEK från 390 MSEK och den rapporterade marginalen till 7,6 procent från 11,9 procent.",
        "Kassaflödet från den löpande verksamheten ökade samtidigt till 347 MSEK från 328 MSEK. Den samlade bilden är alltså högre försäljning och bättre operativt kassaflöde, men lägre lönsamhet.",
        "Bolaget uppger att tillväxten var positiv i samtliga regioner. Under kvartalet inleddes också avvecklingen av produktionsanläggningen i Waalwijk i Nederländerna, som en del av översynen av produktionsstrukturen i Europa."
      ]
    },
    {
      heading: "Rapporten besvarade veckans öppna fråga",
      paragraphs: [
        "Söndagens BörsSverige pekade ut försäljning, rörelseresultat, marginal och regional efterfrågan som de viktigaste kontrollpunkterna inför Systemairs rapport. Utfallet gav ett tydligt svar: efterfrågan räckte till tillväxt i alla regioner, men inte till att försvara fjolårets rekordhöga marginal.",
        "För det första halvåret steg försäljningen 7 procent till 6 786 MSEK och justerat rörelseresultat ökade till 708 MSEK från 678 MSEK. Den justerade marginalen minskade ändå till 10,4 procent från 10,7 procent.",
        "Nästa fråga blir om produktionsöversynen kan stärka kapacitetsutnyttjande och lönsamhet utan att bromsa tillväxten. Det går inte att slå fast från ett enskilt kvartal, men marginalutvecklingen har nu blivit den tydligaste punkten att följa."
      ]
    },
    {
      heading: "Boliden räknar med investeringar på 15,5 miljarder kronor",
      paragraphs: [
        "Boliden bedömer att koncernens investeringar 2027 blir 15,5 miljarder kronor. Av detta avser 7,5 miljarder gruvornas upprätthållande investeringar, bland annat gråbergsbrytning, processanläggningar och löpande dammhöjningar.",
        "Bolaget guidar samtidigt för något högre basmetallhalter och större malmvolymer. Aitik väntas processa 43 miljoner ton, medan Garpenberg väntas nå 2,3 miljoner ton. Kopparhalten i Aitik anges till 0,16 procent och den tidigare väntade haltökningen skjuts till 2028.",
        "På smältverkssidan väntas planerat underhåll belasta rörelseresultatet med 800 MSEK, varav 675 MSEK under andra kvartalet och 125 MSEK under tredje kvartalet. Samtidigt räknar Boliden med ökad produktion av zink och ädelmetaller i Odda och att det nya tankhuset i Rönnskär är i drift.",
        "För fjärde kvartalet 2026 väntar Boliden dessutom att avsättningen för den villkorade köpeskillingen efter förvärven av Somincor och Zinkgruvan ökar med cirka 350 MSEK, vilket belastar rörelseresultatet. Bolaget beskriver ändå den totala nettoeffekten som positiv jämfört med förvärvsvärderingen."
      ]
    },
    {
      heading: "Svolder slog småbolagsindex – Systemair var ett negativt bidrag",
      paragraphs: [
        "Svolder redovisade ett resultat på 390 MSEK för perioden september–november, jämfört med minus 37 MSEK ett år tidigare. Resultatet motsvarade 3,80 kronor per aktie, mot minus 0,40 kronor.",
        "Substansvärdet inklusive återinvesterad utdelning ökade 6,4 procent till 62,70 kronor per aktie. Carnegie Small Cap Return Index steg 2,8 procent under samma period. B-aktiens totalavkastning var 16,5 procent och slutkursen 66,45 kronor.",
        "Arjo, FM Mattsson och Scandic Hotels gav störst positiva bidrag till substansvärdet. Ependion, XANO och Systemair belastade mest. Svolder ökade innehaven i VBG, Troax och ITAB samt minskade i Scandic Hotels, New Wave och FM Mattsson.",
        "Rapporten ger därmed svaret på kalenderns andra öppna fråga: Svolder hade en stark start på verksamhetsåret och överträffade sitt jämförelseindex, men utvecklingen var koncentrerad till vissa portföljbolag."
      ]
    },
    {
      heading: "Svensk BNP föll 0,4 procent i oktober",
      paragraphs: [
        "SCB:s preliminära BNP-indikator visar att Sveriges BNP minskade 0,4 procent i oktober jämfört med september, säsongrensat. Jämfört med oktober 2025 var kalenderkorrigerad BNP 1,2 procent högre.",
        "SCB pekar på lägre produktion bland näringslivets varuproducenter och offentliga myndigheter. Indikatorn bygger på ett mer begränsat och preliminärt underlag än de ordinarie kvartalsräkenskaperna och ska därför läsas som en tidig signal, inte som ett slutligt BNP-utfall.",
        "För börsen innebär kombinationen en tudelad veckobild: flera bolag växer eller investerar offensivt, medan den senaste månadsindikatorn visar svagare svensk aktivitet. Nästa BNP-indikator, för november, publiceras den 8 januari 2027."
      ]
    },
    {
      heading: "Vad följer vi härnäst?",
      paragraphs: [
        "För Systemair är den viktigaste kontrollpunkten om marginalen stabiliseras när arbetet med den europeiska produktionsstrukturen fortsätter. För Boliden står genomförandet av investeringsplanen, de planerade underhållsstoppen och produktionsökningen i Odda och Rönnskär i centrum.",
        "För Svolder blir det avgörande om överavkastningen håller i sig när portföljförändringarna får genomslag. Bolagets nästa delårsrapport är planerad till den 12 mars 2027.",
        "Makromässigt följer vi novemberutfallet i BNP-indikatorn den 8 januari och den ordinarie beräkningen för fjärde kvartalet den 26 februari. De publiceringarna kan visa om oktobernedgången var tillfällig eller början på en svagare period."
      ]
    }
  ],
  sources: [
    {
      text: "Systemairs officiella Q2-rapport med försäljning, resultat, marginaler, kassaflöde och regional kommentar för augusti–oktober 2026",
      href: "https://group.systemair.com/news/press-releases/2026/systemair-ab-interim-report-q2-202627-aug-oct/"
    },
    {
      text: "Bolidens officiella guidning för 2027 med investeringar, gruvvolymer, metallhalter, planerat underhåll och kompletterande Q4-besked",
      href: "https://investors.boliden.com/en/press/boliden-guidance-2027-2503386"
    },
    {
      text: "Svolders officiella delårsrapport för september–november 2026 med substansvärde, resultat, totalavkastning och portföljförändringar",
      href: "https://svolder.se/releases/svolders-delarsrapport-i-2026-2027/"
    },
    {
      text: "SCB:s officiella BNP-indikator för oktober 2026 med månads- och årsförändring samt nästa publiceringsdatum",
      href: "https://www.scb.se/hitta-statistik/statistik-efter-amne/nationalrakenskaper/ovrigt/nationalrakenskaper-ovrigt/pong/statistiknyhet/nationalrakenskaper-ovrigt-bnp-indikator-manad-oktober-2026/"
    }
  ]
};
