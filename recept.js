// Standardordning genom butiken (kan ändras i appen)
const STANDARD_AVDELNINGAR = [
  "Frukt & grönt", "Bröd", "Skafferi & torrvaror", "Konserver & såser",
  "Kryddor", "Fryst", "Kött & fågel", "Fisk & skaldjur", "Chark",
  "Mejeri & ägg", "Ost", "Övrigt"
];

// Ingredienser: [namn, mängd per portion, enhet, avdelning]
const RECEPT = [
  { namn: "Köttbullar med potatis och gräddsås", ing: [
    ["Köttbullar", 150, "g", "Fryst"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Matlagningsgrädde", 0.5, "dl", "Mejeri & ägg"], ["Lingonsylt", 0.5, "msk", "Konserver & såser"],
    ["Gurka", 0.1, "st", "Frukt & grönt"]] },
  { namn: "Spaghetti med köttfärssås", ing: [
    ["Spaghetti", 90, "g", "Skafferi & torrvaror"], ["Köttfärs", 120, "g", "Kött & fågel"],
    ["Krossade tomater", 100, "g", "Konserver & såser"], ["Gul lök", 0.3, "st", "Frukt & grönt"],
    ["Vitlök", 0.5, "klyfta", "Frukt & grönt"], ["Riven ost", 0.3, "dl", "Ost"]] },
  { namn: "Kyckling med ris och wokgrönsaker", ing: [
    ["Kycklingfilé", 150, "g", "Kött & fågel"], ["Jasminris", 70, "g", "Skafferi & torrvaror"],
    ["Wokgrönsaker", 150, "g", "Fryst"], ["Soja", 1, "msk", "Konserver & såser"]] },
  { namn: "Lax med potatis och dillsås", ing: [
    ["Laxfilé", 130, "g", "Fisk & skaldjur"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Crème fraiche", 0.5, "dl", "Mejeri & ägg"], ["Dill", 0.1, "kruka", "Frukt & grönt"],
    ["Citron", 0.15, "st", "Frukt & grönt"]] },
  { namn: "Tacos", ing: [
    ["Köttfärs", 120, "g", "Kött & fågel"], ["Tacoskal/tortillas", 3, "st", "Skafferi & torrvaror"],
    ["Tacokrydda", 0.3, "påse", "Kryddor"], ["Tomat", 0.5, "st", "Frukt & grönt"],
    ["Isbergssallad", 0.15, "st", "Frukt & grönt"], ["Riven ost", 0.5, "dl", "Ost"],
    ["Gräddfil", 0.5, "dl", "Mejeri & ägg"], ["Tacosås", 1, "msk", "Konserver & såser"]] },
  { namn: "Pannkakor med sylt", ing: [
    ["Vetemjöl", 0.5, "dl", "Skafferi & torrvaror"], ["Mjölk", 1.5, "dl", "Mejeri & ägg"],
    ["Ägg", 0.7, "st", "Mejeri & ägg"], ["Sylt", 1, "msk", "Konserver & såser"],
    ["Grädde", 0.5, "dl", "Mejeri & ägg"]] },
  { namn: "Fiskpinnar med potatismos", ing: [
    ["Fiskpinnar", 4, "st", "Fryst"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Mjölk", 0.5, "dl", "Mejeri & ägg"], ["Ärtor", 50, "g", "Fryst"],
    ["Remouladsås", 1, "msk", "Konserver & såser"]] },
  { namn: "Korv stroganoff med ris", ing: [
    ["Falukorv", 150, "g", "Chark"], ["Ris", 70, "g", "Skafferi & torrvaror"],
    ["Krossade tomater", 80, "g", "Konserver & såser"], ["Gul lök", 0.3, "st", "Frukt & grönt"],
    ["Matlagningsgrädde", 0.5, "dl", "Mejeri & ägg"]] },
  { namn: "Pasta carbonara", ing: [
    ["Pasta", 90, "g", "Skafferi & torrvaror"], ["Bacon", 50, "g", "Chark"],
    ["Ägg", 0.5, "st", "Mejeri & ägg"], ["Grädde", 0.5, "dl", "Mejeri & ägg"],
    ["Parmesan", 0.3, "dl", "Ost"]] },
  { namn: "Kycklinggryta med curry", ing: [
    ["Kycklingfilé", 150, "g", "Kött & fågel"], ["Currypasta", 0.5, "msk", "Konserver & såser"],
    ["Kokosmjölk", 1, "dl", "Konserver & såser"], ["Paprika", 0.3, "st", "Frukt & grönt"],
    ["Basmatiris", 70, "g", "Skafferi & torrvaror"]] },
  { namn: "Ugnsbakad torsk med grönsaker", ing: [
    ["Torskfilé", 140, "g", "Fisk & skaldjur"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Broccoli", 100, "g", "Frukt & grönt"], ["Smör", 10, "g", "Mejeri & ägg"],
    ["Citron", 0.15, "st", "Frukt & grönt"]] },
  { namn: "Hamburgare med pommes", ing: [
    ["Hamburgare", 1, "st", "Kött & fågel"], ["Hamburgerbröd", 1, "st", "Bröd"],
    ["Pommes frites", 150, "g", "Fryst"], ["Tomat", 0.3, "st", "Frukt & grönt"],
    ["Isbergssallad", 0.1, "st", "Frukt & grönt"], ["Dressing", 1, "msk", "Konserver & såser"]] },
  { namn: "Lasagne", ing: [
    ["Lasagneplattor", 60, "g", "Skafferi & torrvaror"], ["Köttfärs", 120, "g", "Kött & fågel"],
    ["Krossade tomater", 100, "g", "Konserver & såser"], ["Mjölk", 1, "dl", "Mejeri & ägg"],
    ["Riven ost", 0.7, "dl", "Ost"], ["Gul lök", 0.3, "st", "Frukt & grönt"]] },
  { namn: "Vegetarisk linssoppa", ing: [
    ["Röda linser", 0.8, "dl", "Skafferi & torrvaror"], ["Krossade tomater", 100, "g", "Konserver & såser"],
    ["Morot", 1, "st", "Frukt & grönt"], ["Gul lök", 0.3, "st", "Frukt & grönt"],
    ["Grönsaksbuljong", 0.25, "tärning", "Kryddor"], ["Bröd", 1, "skiva", "Bröd"]] },
  { namn: "Fläskfilé med klyftpotatis", ing: [
    ["Fläskfilé", 150, "g", "Kött & fågel"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Gräddsås/skysås", 1, "dl", "Konserver & såser"], ["Haricots verts", 80, "g", "Fryst"]] },
  { namn: "Pytt i panna", ing: [
    ["Pytt i panna (fryst)", 250, "g", "Fryst"], ["Ägg", 1, "st", "Mejeri & ägg"],
    ["Rödbetor", 1, "skiva", "Konserver & såser"]] },
  { namn: "Halloumigryta med couscous", ing: [
    ["Halloumi", 80, "g", "Ost"], ["Couscous", 60, "g", "Skafferi & torrvaror"],
    ["Paprika", 0.4, "st", "Frukt & grönt"], ["Zucchini", 0.3, "st", "Frukt & grönt"],
    ["Krossade tomater", 80, "g", "Konserver & såser"]] },
  { namn: "Biff Stroganoff", ing: [
    ["Oxfilé/strimlad biff", 130, "g", "Kött & fågel"], ["Champinjoner", 70, "g", "Frukt & grönt"],
    ["Matlagningsgrädde", 0.7, "dl", "Mejeri & ägg"], ["Ris", 70, "g", "Skafferi & torrvaror"],
    ["Gurka (inlagd)", 3, "skiva", "Konserver & såser"]] },
  { namn: "Räkpasta", ing: [
    ["Pasta", 90, "g", "Skafferi & torrvaror"], ["Räkor", 80, "g", "Fisk & skaldjur"],
    ["Matlagningsgrädde", 0.7, "dl", "Mejeri & ägg"], ["Vitlök", 0.5, "klyfta", "Frukt & grönt"],
    ["Citron", 0.15, "st", "Frukt & grönt"]] },
  { namn: "Ugnspannkaka med fläsk", ing: [
    ["Fläsk/bacon", 60, "g", "Chark"], ["Vetemjöl", 0.7, "dl", "Skafferi & torrvaror"],
    ["Mjölk", 2, "dl", "Mejeri & ägg"], ["Ägg", 1, "st", "Mejeri & ägg"],
    ["Lingonsylt", 1, "msk", "Konserver & såser"]] },
  { namn: "Kycklingnuggets med pommes", ing: [
    ["Kycklingnuggets", 150, "g", "Fryst"], ["Pommes frites", 150, "g", "Fryst"],
    ["Ketchup", 1, "msk", "Konserver & såser"], ["Gurka", 0.1, "st", "Frukt & grönt"]] },
  { namn: "Pizza med skinka", ing: [
    ["Pizzadeg", 0.5, "st", "Bröd"], ["Tomatsås", 0.5, "dl", "Konserver & såser"],
    ["Skinka", 40, "g", "Chark"], ["Riven ost", 1, "dl", "Ost"], ["Champinjoner", 30, "g", "Frukt & grönt"]] },
  { namn: "Chili con carne", ing: [
    ["Köttfärs", 120, "g", "Kött & fågel"], ["Kidneybönor", 60, "g", "Konserver & såser"],
    ["Krossade tomater", 100, "g", "Konserver & såser"], ["Majs", 30, "g", "Konserver & såser"],
    ["Chilikrydda", 0.3, "påse", "Kryddor"], ["Ris", 70, "g", "Skafferi & torrvaror"], ["Gul lök", 0.3, "st", "Frukt & grönt"]] },
  { namn: "Kassler med stuvad spenat", ing: [
    ["Kassler", 130, "g", "Chark"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Stuvad spenat (fryst)", 150, "g", "Fryst"], ["Ägg", 0.5, "st", "Mejeri & ägg"]] },
  { namn: "Wallenbergare med potatismos", ing: [
    ["Wallenbergare", 1, "st", "Fryst"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Ärtor", 50, "g", "Fryst"], ["Lingonsylt", 1, "msk", "Konserver & såser"], ["Smör", 10, "g", "Mejeri & ägg"]] },
  { namn: "Fisksoppa", ing: [
    ["Fiskfilé (blandad)", 120, "g", "Fisk & skaldjur"], ["Räkor", 40, "g", "Fisk & skaldjur"],
    ["Potatis", 150, "g", "Frukt & grönt"], ["Morot", 1, "st", "Frukt & grönt"],
    ["Grädde", 0.7, "dl", "Mejeri & ägg"], ["Fiskbuljong", 0.25, "tärning", "Kryddor"], ["Bröd", 1, "skiva", "Bröd"]] },
  { namn: "Fajitas med kyckling", ing: [
    ["Kycklingfilé", 130, "g", "Kött & fågel"], ["Tortillabröd", 2, "st", "Bröd"],
    ["Fajitakrydda", 0.3, "påse", "Kryddor"], ["Paprika", 0.5, "st", "Frukt & grönt"],
    ["Gul lök", 0.3, "st", "Frukt & grönt"], ["Gräddfil", 0.5, "dl", "Mejeri & ägg"], ["Riven ost", 0.5, "dl", "Ost"]] },
  { namn: "Svamprisotto", ing: [
    ["Arborioris", 70, "g", "Skafferi & torrvaror"], ["Champinjoner", 100, "g", "Frukt & grönt"],
    ["Grönsaksbuljong", 0.5, "tärning", "Kryddor"], ["Parmesan", 0.5, "dl", "Ost"], ["Gul lök", 0.3, "st", "Frukt & grönt"]] },
  { namn: "Pasta med pesto och kyckling", ing: [
    ["Pasta", 90, "g", "Skafferi & torrvaror"], ["Kycklingfilé", 120, "g", "Kött & fågel"],
    ["Pesto", 1, "msk", "Konserver & såser"], ["Körsbärstomater", 50, "g", "Frukt & grönt"], ["Parmesan", 0.3, "dl", "Ost"]] },
  { namn: "Ugnsbakad korv med rotsaker", ing: [
    ["Korv", 150, "g", "Chark"], ["Potatis", 150, "g", "Frukt & grönt"], ["Morot", 1, "st", "Frukt & grönt"],
    ["Rödlök", 0.3, "st", "Frukt & grönt"], ["Senap", 1, "tsk", "Konserver & såser"]] },
  { namn: "Stekt strömming med potatismos", ing: [
    ["Strömmingsfilé", 150, "g", "Fisk & skaldjur"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Smör", 15, "g", "Mejeri & ägg"], ["Lingonsylt", 1, "msk", "Konserver & såser"], ["Vetemjöl", 0.3, "dl", "Skafferi & torrvaror"]] },
  { namn: "Raggmunk med fläsk", ing: [
    ["Potatis", 200, "g", "Frukt & grönt"], ["Ägg", 0.5, "st", "Mejeri & ägg"], ["Mjölk", 0.7, "dl", "Mejeri & ägg"],
    ["Vetemjöl", 0.5, "dl", "Skafferi & torrvaror"], ["Stekt fläsk", 60, "g", "Chark"], ["Lingonsylt", 1, "msk", "Konserver & såser"]] },
  { namn: "Kycklingsallad", ing: [
    ["Kycklingfilé", 130, "g", "Kött & fågel"], ["Salladsmix", 80, "g", "Frukt & grönt"], ["Tomat", 0.5, "st", "Frukt & grönt"],
    ["Gurka", 0.2, "st", "Frukt & grönt"], ["Fetaost", 30, "g", "Ost"], ["Dressing", 1, "msk", "Konserver & såser"], ["Bröd", 1, "skiva", "Bröd"]] },
  { namn: "Tonfisksallad med pasta", ing: [
    ["Pasta", 70, "g", "Skafferi & torrvaror"], ["Tonfisk", 0.5, "burk", "Konserver & såser"],
    ["Majs", 30, "g", "Konserver & såser"], ["Tomat", 0.5, "st", "Frukt & grönt"], ["Crème fraiche", 0.5, "dl", "Mejeri & ägg"]] },
  { namn: "Mexikansk kycklinggryta", ing: [
    ["Kycklingfilé", 130, "g", "Kött & fågel"], ["Svarta bönor", 60, "g", "Konserver & såser"],
    ["Krossade tomater", 100, "g", "Konserver & såser"], ["Majs", 30, "g", "Konserver & såser"],
    ["Tacokrydda", 0.3, "påse", "Kryddor"], ["Ris", 70, "g", "Skafferi & torrvaror"]] },
  { namn: "Vegetarisk pasta med tomatsås", ing: [
    ["Pasta", 90, "g", "Skafferi & torrvaror"], ["Krossade tomater", 120, "g", "Konserver & såser"],
    ["Zucchini", 0.3, "st", "Frukt & grönt"], ["Paprika", 0.3, "st", "Frukt & grönt"],
    ["Vitlök", 0.5, "klyfta", "Frukt & grönt"], ["Parmesan", 0.3, "dl", "Ost"]] },
  { namn: "Falafel med tzatziki", ing: [
    ["Falafel", 5, "st", "Fryst"], ["Tunnbröd", 1, "st", "Bröd"], ["Tzatziki", 1, "dl", "Mejeri & ägg"],
    ["Tomat", 0.5, "st", "Frukt & grönt"], ["Gurka", 0.2, "st", "Frukt & grönt"], ["Salladsmix", 40, "g", "Frukt & grönt"]] },
  { namn: "Grillad kyckling med klyftpotatis", ing: [
    ["Kycklinglår", 200, "g", "Kött & fågel"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Grillkrydda", 0.5, "tsk", "Kryddor"], ["Majskolv", 0.5, "st", "Frukt & grönt"], ["Aioli", 1, "msk", "Konserver & såser"]] },
  { namn: "Köttfärssås med mos", ing: [
    ["Köttfärs", 130, "g", "Kött & fågel"], ["Potatis", 250, "g", "Frukt & grönt"], ["Mjölk", 0.5, "dl", "Mejeri & ägg"],
    ["Krossade tomater", 80, "g", "Konserver & såser"], ["Gul lök", 0.3, "st", "Frukt & grönt"], ["Ärtor", 50, "g", "Fryst"]] },
  { namn: "Laxpasta", ing: [
    ["Pasta", 90, "g", "Skafferi & torrvaror"], ["Laxfilé", 100, "g", "Fisk & skaldjur"],
    ["Matlagningsgrädde", 0.7, "dl", "Mejeri & ägg"], ["Spenat", 40, "g", "Frukt & grönt"], ["Citron", 0.15, "st", "Frukt & grönt"]] },
  { namn: "Thaicurry med grönsaker", ing: [
    ["Currypasta", 0.5, "msk", "Konserver & såser"], ["Kokosmjölk", 1, "dl", "Konserver & såser"],
    ["Wokgrönsaker", 150, "g", "Fryst"], ["Jasminris", 70, "g", "Skafferi & torrvaror"], ["Kycklingfilé", 100, "g", "Kött & fågel"]] },
  { namn: "Ugnsomelett med skinka", ing: [
    ["Ägg", 2, "st", "Mejeri & ägg"], ["Mjölk", 0.7, "dl", "Mejeri & ägg"], ["Skinka", 40, "g", "Chark"],
    ["Riven ost", 0.5, "dl", "Ost"], ["Bröd", 2, "skiva", "Bröd"]] },
  { namn: "Pannbiff med lök och potatis", ing: [
    ["Pannbiffar", 1, "st", "Fryst"], ["Potatis", 250, "g", "Frukt & grönt"], ["Gul lök", 0.3, "st", "Frukt & grönt"],
    ["Gräddsås/skysås", 1, "dl", "Konserver & såser"], ["Inlagd gurka", 3, "skiva", "Konserver & såser"]] },
  { namn: "Bruna bönor med fläsk", ing: [
    ["Bruna bönor", 1.5, "dl", "Konserver & såser"], ["Stekt fläsk", 80, "g", "Chark"], ["Potatis", 200, "g", "Frukt & grönt"],
    ["Rödbetor", 1, "skiva", "Konserver & såser"]] },
  { namn: "Nudlar med wok och nötkött", ing: [
    ["Nudlar", 70, "g", "Skafferi & torrvaror"], ["Strimlad nötkött", 120, "g", "Kött & fågel"],
    ["Wokgrönsaker", 150, "g", "Fryst"], ["Soja", 1, "msk", "Konserver & såser"], ["Ingefära", 0.1, "bit", "Frukt & grönt"]] },
  { namn: "Mac and cheese med korv", ing: [
    ["Makaroner", 80, "g", "Skafferi & torrvaror"], ["Riven ost", 1, "dl", "Ost"], ["Mjölk", 1.5, "dl", "Mejeri & ägg"],
    ["Smör", 10, "g", "Mejeri & ägg"], ["Vetemjöl", 0.3, "dl", "Skafferi & torrvaror"], ["Korv", 80, "g", "Chark"]] },
  { namn: "Ugnsbakad blomkål med halloumi", ing: [
    ["Blomkål", 0.25, "st", "Frukt & grönt"], ["Halloumi", 70, "g", "Ost"], ["Potatis", 200, "g", "Frukt & grönt"],
    ["Tzatziki", 1, "dl", "Mejeri & ägg"]] },
  { namn: "Kalkonschnitzel med potatis", ing: [
    ["Kalkonschnitzel", 130, "g", "Kött & fågel"], ["Potatis", 250, "g", "Frukt & grönt"], ["Ägg", 0.3, "st", "Mejeri & ägg"],
    ["Ströbröd", 0.5, "dl", "Skafferi & torrvaror"], ["Citron", 0.15, "st", "Frukt & grönt"], ["Haricots verts", 80, "g", "Fryst"]] },
  { namn: "Gnocchi med tomat och mozzarella", ing: [
    ["Gnocchi", 150, "g", "Skafferi & torrvaror"], ["Krossade tomater", 100, "g", "Konserver & såser"],
    ["Mozzarella", 40, "g", "Ost"], ["Basilika", 0.1, "kruka", "Frukt & grönt"], ["Vitlök", 0.5, "klyfta", "Frukt & grönt"]] },
  { namn: "Fiskgratäng", ing: [
    ["Fiskfilé (torsk/sej)", 130, "g", "Fisk & skaldjur"], ["Potatis", 200, "g", "Frukt & grönt"],
    ["Grädde", 0.7, "dl", "Mejeri & ägg"], ["Riven ost", 0.5, "dl", "Ost"], ["Broccoli", 80, "g", "Frukt & grönt"]] },
  { namn: "Hot dogs", ing: [
    ["Grillkorv", 2, "st", "Chark"], ["Korvbröd", 2, "st", "Bröd"], ["Rostad lök", 1, "msk", "Konserver & såser"],
    ["Ketchup", 1, "msk", "Konserver & såser"], ["Senap", 1, "tsk", "Konserver & såser"], ["Potatismos (pulver)", 0.5, "dl", "Skafferi & torrvaror"]] },
  { namn: "Kikärtscurry", ing: [
    ["Kikärtor", 100, "g", "Konserver & såser"], ["Krossade tomater", 100, "g", "Konserver & såser"],
    ["Kokosmjölk", 0.7, "dl", "Konserver & såser"], ["Currypasta", 0.5, "msk", "Konserver & såser"],
    ["Spenat", 40, "g", "Frukt & grönt"], ["Basmatiris", 70, "g", "Skafferi & torrvaror"]] },
  { namn: "Stekt ägg och bacon med potatis", ing: [
    ["Ägg", 2, "st", "Mejeri & ägg"], ["Bacon", 50, "g", "Chark"], ["Potatis", 250, "g", "Frukt & grönt"],
    ["Tomat", 0.5, "st", "Frukt & grönt"]] },
  { namn: "Italiensk kycklingpasta", ing: [
    ["Pasta", 90, "g", "Skafferi & torrvaror"], ["Kycklingfilé", 120, "g", "Kött & fågel"], ["Soltorkade tomater", 2, "msk", "Konserver & såser"],
    ["Matlagningsgrädde", 0.7, "dl", "Mejeri & ägg"], ["Spenat", 30, "g", "Frukt & grönt"]] },
  { namn: "Fläskkotlett med bearnaisesås", ing: [
    ["Fläskkotlett", 150, "g", "Kött & fågel"], ["Potatis", 250, "g", "Frukt & grönt"], ["Bearnaisesås", 1, "dl", "Konserver & såser"],
    ["Haricots verts", 80, "g", "Fryst"]] },
  { namn: "Wraps med kyckling och avokado", ing: [
    ["Kycklingfilé", 120, "g", "Kött & fågel"], ["Tortillabröd", 2, "st", "Bröd"], ["Avokado", 0.5, "st", "Frukt & grönt"],
    ["Isbergssallad", 0.15, "st", "Frukt & grönt"], ["Tomat", 0.5, "st", "Frukt & grönt"], ["Crème fraiche", 0.5, "dl", "Mejeri & ägg"]] },
  { namn: "Tomatsoppa med ostmacka", ing: [
    ["Krossade tomater", 200, "g", "Konserver & såser"], ["Grönsaksbuljong", 0.5, "tärning", "Kryddor"],
    ["Grädde", 0.5, "dl", "Mejeri & ägg"], ["Bröd", 2, "skiva", "Bröd"], ["Ost", 40, "g", "Ost"], ["Gul lök", 0.3, "st", "Frukt & grönt"]] },
  { namn: "Köttbullar med pasta och tomatsås", ing: [
    ["Köttbullar", 150, "g", "Fryst"], ["Pasta", 90, "g", "Skafferi & torrvaror"], ["Krossade tomater", 100, "g", "Konserver & såser"],
    ["Parmesan", 0.3, "dl", "Ost"]] },
  { namn: "Sushiskål med lax", ing: [
    ["Laxfilé", 100, "g", "Fisk & skaldjur"], ["Sushiris", 70, "g", "Skafferi & torrvaror"], ["Avokado", 0.5, "st", "Frukt & grönt"],
    ["Gurka", 0.2, "st", "Frukt & grönt"], ["Soja", 1, "msk", "Konserver & såser"], ["Edamamebönor", 40, "g", "Fryst"]] },
  { namn: "Ugnsrostad kyckling med rotfrukter", ing: [
    ["Kycklinglår", 200, "g", "Kött & fågel"], ["Potatis", 150, "g", "Frukt & grönt"], ["Morot", 1, "st", "Frukt & grönt"],
    ["Palsternacka", 0.5, "st", "Frukt & grönt"], ["Olivolja", 1, "msk", "Skafferi & torrvaror"]] }
];
