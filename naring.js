// Näringsvärden per 100 g (ungefärliga): [kcal, protein, fett, kolhydrater, gram per enhet, enhet]
// Utan de två sista värdena anges ingrediensen i gram (g/ml/dl räknas om automatiskt).
const NARING = {
  "Aioli": [600, 1, 65, 3, 15, "msk"], "Arborioris": [350, 7, 1, 78], "Avokado": [160, 2, 15, 2, 150, "st"],
  "Bacon": [400, 14, 38, 1], "Basilika": [25, 3, 0.6, 3, 30, "kruka"], "Basmatiris": [350, 8, 1, 77],
  "Bearnaisesås": [350, 1, 35, 5, 100, "dl"], "Blomkål": [25, 2, 0.3, 4, 600, "st"], "Broccoli": [34, 3, 0.4, 7],
  "Bruna bönor": [100, 5, 1, 18, 85, "dl"], "Bröd": [250, 9, 3, 45, 35, "skiva"], "Champinjoner": [22, 3, 0.3, 3],
  "Chilikrydda": [300, 12, 10, 50, 30, "påse"], "Citron": [30, 1, 0.3, 9, 100, "st"], "Couscous": [360, 13, 2, 73],
  "Crème fraiche": [190, 3, 19, 4, 100, "dl"], "Currypasta": [120, 3, 6, 12, 15, "msk"], "Dill": [40, 4, 1, 5, 20, "kruka"],
  "Dressing": [300, 1, 30, 6, 15, "msk"], "Edamamebönor": [120, 12, 5, 9], "Fajitakrydda": [300, 12, 8, 50, 30, "påse"],
  "Falafel": [330, 13, 17, 32, 25, "st"], "Falukorv": [240, 11, 20, 5], "Fetaost": [260, 14, 21, 4],
  "Fiskbuljong": [150, 8, 4, 20, 10, "tärning"], "Fiskfilé (blandad)": [85, 18, 1, 0], "Fiskfilé (torsk/sej)": [80, 18, 0.7, 0],
  "Fiskpinnar": [190, 12, 9, 15, 25, "st"], "Fläsk/bacon": [400, 14, 38, 1], "Fläskfilé": [120, 22, 3, 0],
  "Fläskkotlett": [200, 20, 13, 0], "Gnocchi": [160, 4, 0.5, 35], "Grillkrydda": [250, 10, 5, 40, 3, "tsk"],
  "Grädde": [340, 2, 36, 3, 100, "dl"], "Gräddfil": [130, 3, 12, 4, 100, "dl"], "Gräddsås/skysås": [90, 1, 6, 7, 100, "dl"],
  "Grönsaksbuljong": [200, 8, 10, 20, 10, "tärning"], "Gul lök": [40, 1, 0.1, 9, 100, "st"], "Gurka": [12, 0.6, 0.1, 2, 300, "st"],
  "Gurka (inlagd)": [30, 0.5, 0.1, 7, 5, "skiva"], "Inlagd gurka": [30, 0.5, 0.1, 7, 5, "skiva"], "Halloumi": [320, 22, 25, 2],
  "Hamburgare": [250, 17, 20, 1, 100, "st"], "Hamburgerbröd": [270, 9, 4, 50, 60, "st"], "Haricots verts": [30, 2, 0.2, 5],
  "Ingefära": [80, 2, 1, 18, 10, "bit"], "Isbergssallad": [14, 1, 0.2, 2, 400, "st"], "Jasminris": [350, 7, 1, 78],
  "Kalkonschnitzel": [110, 23, 2, 0], "Kassler": [150, 22, 6, 0], "Ketchup": [100, 1, 0.1, 25, 17, "msk"],
  "Kidneybönor": [100, 7, 0.5, 15], "Kikärtor": [120, 8, 2.5, 18], "Kokosmjölk": [180, 2, 18, 3, 100, "dl"],
  "Korv": [270, 12, 23, 5], "Grillkorv": [270, 12, 23, 5, 80, "st"], "Korvbröd": [270, 9, 4, 50, 40, "st"],
  "Krossade tomater": [30, 1.3, 0.2, 5], "Kycklingfilé": [110, 23, 1.5, 0], "Kycklinglår": [190, 18, 13, 0],
  "Kycklingnuggets": [250, 15, 15, 15], "Körsbärstomater": [20, 1, 0.2, 3], "Köttbullar": [220, 14, 14, 9],
  "Köttfärs": [180, 19, 11, 0], "Lasagneplattor": [350, 12, 1.5, 72], "Laxfilé": [200, 20, 13, 0],
  "Lingonsylt": [200, 0.3, 0.1, 50, 20, "msk"], "Majs": [80, 3, 1, 15], "Majskolv": [90, 3, 1.2, 17, 200, "st"],
  "Makaroner": [360, 13, 1.5, 72], "Matlagningsgrädde": [170, 3, 16, 4, 100, "dl"], "Mjölk": [46, 3.4, 1.5, 4.9, 100, "dl"],
  "Morot": [35, 0.7, 0.2, 8, 70, "st"], "Mozzarella": [250, 18, 19, 1], "Nudlar": [350, 12, 1.5, 72],
  "Olivolja": [880, 0, 100, 0, 14, "msk"], "Ost": [330, 27, 26, 0], "Oxfilé/strimlad biff": [125, 21, 4, 0],
  "Palsternacka": [55, 1, 0.3, 12, 100, "st"], "Pannbiffar": [220, 13, 15, 6, 90, "st"], "Paprika": [28, 1, 0.3, 5, 150, "st"],
  "Parmesan": [400, 35, 28, 0, 40, "dl"], "Pasta": [360, 13, 1.5, 71], "Pesto": [450, 5, 45, 5, 15, "msk"],
  "Pizzadeg": [270, 7, 4, 50, 250, "st"], "Pommes frites": [150, 2.5, 5, 24], "Potatis": [75, 2, 0.1, 16],
  "Potatismos (pulver)": [350, 8, 1, 75, 40, "dl"], "Pytt i panna (fryst)": [140, 6, 8, 11], "Remouladsås": [400, 1, 40, 8, 15, "msk"],
  "Ris": [350, 7, 1, 78], "Riven ost": [330, 27, 26, 0, 40, "dl"], "Rostad lök": [570, 6, 40, 45, 6, "msk"],
  "Räkor": [70, 15, 1, 0], "Röda linser": [340, 24, 1.5, 50, 80, "dl"], "Rödbetor": [40, 1, 0.1, 8, 15, "skiva"],
  "Rödlök": [40, 1, 0.1, 9, 80, "st"], "Salladsmix": [17, 1.5, 0.2, 2], "Senap": [80, 5, 4, 8, 5, "tsk"],
  "Skinka": [110, 19, 3, 1], "Smör": [740, 0.5, 82, 0.5], "Soja": [60, 7, 0, 6, 15, "msk"],
  "Soltorkade tomater": [230, 5, 14, 20, 10, "msk"], "Spaghetti": [360, 13, 1.5, 71], "Spenat": [23, 3, 0.4, 2],
  "Stekt fläsk": [450, 14, 44, 0], "Strimlad nötkött": [125, 21, 4, 0], "Ströbröd": [370, 12, 5, 70, 50, "dl"],
  "Strömmingsfilé": [150, 17, 9, 0], "Stuvad spenat (fryst)": [80, 3, 5, 6], "Sushiris": [350, 7, 1, 78],
  "Svarta bönor": [100, 7, 0.5, 15], "Sylt": [200, 0.3, 0.1, 50, 20, "msk"], "Tacokrydda": [300, 10, 6, 50, 30, "påse"],
  "Tacoskal/tortillas": [450, 7, 22, 60, 15, "st"], "Tacosås": [40, 1, 0.3, 8, 15, "msk"], "Tomat": [18, 0.9, 0.2, 3, 100, "st"],
  "Tomatsås": [50, 1.5, 1, 8, 100, "dl"], "Tonfisk": [110, 25, 1, 0, 120, "burk"], "Torskfilé": [80, 18, 0.7, 0],
  "Tortillabröd": [300, 8, 7, 50, 45, "st"], "Tunnbröd": [270, 9, 2, 53, 80, "st"], "Tzatziki": [100, 4, 7, 5, 100, "dl"],
  "Vetemjöl": [350, 10, 1.5, 72, 60, "dl"], "Vitlök": [130, 6, 0.5, 28, 4, "klyfta"], "Wallenbergare": [220, 13, 15, 7, 130, "st"],
  "Wokgrönsaker": [35, 2, 0.3, 6], "Zucchini": [17, 1.2, 0.3, 3, 250, "st"], "Ägg": [145, 12.5, 10, 0.5, 60, "st"],
  "Ärtor": [80, 5, 0.4, 12],
  // Nya ingredienser för frukost, lunch och mellanmål
  "Havregryn": [370, 13, 7, 60, 40, "dl"], "Banan": [90, 1, 0.3, 20, 120, "st"], "Jordnötssmör": [600, 25, 50, 12, 15, "msk"],
  "Filmjölk": [60, 3.5, 3, 4.5, 100, "dl"], "Müsli": [380, 10, 8, 65], "Blåbär (fryst)": [45, 0.5, 0.3, 10],
  "Proteinpulver": [390, 80, 6, 5], "Kvarg": [65, 11, 0.2, 4], "Honung": [300, 0.3, 0, 80, 20, "msk"],
  "Valnötter": [650, 15, 65, 7], "Äpple": [50, 0.3, 0.2, 12, 150, "st"], "Nötmix": [600, 20, 50, 15],
  "Naturell yoghurt": [60, 3.8, 3, 4.7, 100, "dl"], "Keso": [90, 12, 3, 3], "Knäckebröd": [330, 10, 2, 63, 12, "skiva"],
  "Cashewnötter": [570, 18, 44, 30], "Fullkornsbröd": [230, 9, 3, 40, 40, "skiva"], "Messmör": [330, 9, 7, 56, 15, "msk"]
};

// Frukost-, lunch- och mellanmålsrecept (ingredienser per portion). Rätter utan typ är middagar.
const MALTIDER = [
  { typ: "frukost", namn: "Havregrynsgröt med banan", ing: [
    ["Havregryn", 1.5, "dl", "Skafferi & torrvaror"], ["Mjölk", 3, "dl", "Mejeri & ägg"],
    ["Banan", 1, "st", "Frukt & grönt"], ["Jordnötssmör", 1, "msk", "Skafferi & torrvaror"]] },
  { typ: "frukost", namn: "Filmjölk med müsli och bär", ing: [
    ["Filmjölk", 3, "dl", "Mejeri & ägg"], ["Müsli", 50, "g", "Skafferi & torrvaror"],
    ["Blåbär (fryst)", 80, "g", "Fryst"]] },
  { typ: "frukost", namn: "Äggmackor", ing: [
    ["Fullkornsbröd", 3, "skiva", "Bröd"], ["Ägg", 3, "st", "Mejeri & ägg"], ["Ost", 30, "g", "Ost"],
    ["Smör", 10, "g", "Mejeri & ägg"], ["Tomat", 0.5, "st", "Frukt & grönt"]] },
  { typ: "frukost", namn: "Proteinsmoothie", ing: [
    ["Mjölk", 3, "dl", "Mejeri & ägg"], ["Banan", 1, "st", "Frukt & grönt"],
    ["Proteinpulver", 30, "g", "Skafferi & torrvaror"], ["Havregryn", 0.7, "dl", "Skafferi & torrvaror"]] },
  { typ: "frukost", namn: "Kvarg med nötter och äpple", ing: [
    ["Kvarg", 250, "g", "Mejeri & ägg"], ["Honung", 1, "msk", "Skafferi & torrvaror"],
    ["Valnötter", 20, "g", "Skafferi & torrvaror"], ["Äpple", 1, "st", "Frukt & grönt"],
    ["Havregryn", 0.7, "dl", "Skafferi & torrvaror"]] },
  { typ: "lunch", namn: "Skink- och ostmackor", ing: [
    ["Fullkornsbröd", 4, "skiva", "Bröd"], ["Skinka", 60, "g", "Chark"], ["Ost", 40, "g", "Ost"],
    ["Tomat", 1, "st", "Frukt & grönt"], ["Smör", 15, "g", "Mejeri & ägg"]] },
  { typ: "lunch", namn: "Kycklingbowl med ris", ing: [
    ["Kycklingfilé", 150, "g", "Kött & fågel"], ["Ris", 80, "g", "Skafferi & torrvaror"],
    ["Majs", 40, "g", "Konserver & såser"], ["Gurka", 0.2, "st", "Frukt & grönt"], ["Soja", 1, "msk", "Konserver & såser"]] },
  { typ: "lunch", namn: "Tonfiskmackor", ing: [
    ["Fullkornsbröd", 3, "skiva", "Bröd"], ["Tonfisk", 1, "burk", "Konserver & såser"],
    ["Crème fraiche", 0.5, "dl", "Mejeri & ägg"], ["Gurka", 0.2, "st", "Frukt & grönt"]] },
  { typ: "lunch", namn: "Pasta med skinka och tomatsås", ing: [
    ["Pasta", 100, "g", "Skafferi & torrvaror"], ["Skinka", 60, "g", "Chark"],
    ["Krossade tomater", 100, "g", "Konserver & såser"], ["Riven ost", 0.5, "dl", "Ost"]] },
  { typ: "lunch", namn: "Äggröra med bröd och skinka", ing: [
    ["Ägg", 3, "st", "Mejeri & ägg"], ["Mjölk", 0.5, "dl", "Mejeri & ägg"], ["Skinka", 40, "g", "Chark"],
    ["Fullkornsbröd", 3, "skiva", "Bröd"], ["Smör", 10, "g", "Mejeri & ägg"]] },
  { typ: "mellanmal", namn: "Kvarg med bär", ing: [
    ["Kvarg", 250, "g", "Mejeri & ägg"], ["Blåbär (fryst)", 80, "g", "Fryst"], ["Honung", 1, "msk", "Skafferi & torrvaror"]] },
  { typ: "mellanmal", namn: "Nötter och banan", ing: [
    ["Nötmix", 30, "g", "Skafferi & torrvaror"], ["Banan", 1, "st", "Frukt & grönt"]] },
  { typ: "mellanmal", namn: "Proteinshake", ing: [
    ["Mjölk", 3, "dl", "Mejeri & ägg"], ["Proteinpulver", 30, "g", "Skafferi & torrvaror"]] },
  { typ: "mellanmal", namn: "Keso med knäckebröd", ing: [
    ["Keso", 150, "g", "Mejeri & ägg"], ["Knäckebröd", 3, "skiva", "Skafferi & torrvaror"], ["Gurka", 0.2, "st", "Frukt & grönt"]] },
  { typ: "mellanmal", namn: "Yoghurt med müsli", ing: [
    ["Naturell yoghurt", 2.5, "dl", "Mejeri & ägg"], ["Müsli", 40, "g", "Skafferi & torrvaror"], ["Äpple", 1, "st", "Frukt & grönt"]] },
  // Fast dagligt mellanmål med egna näringsvärden (anges per portion)
  { typ: "mellanmal", fast: true, namn: "Grekisk yoghurt med proteinpulver och majskakor",
    makro: { k: 539, p: 45, f: 16, c: 53 }, ing: [
    ["Grekisk yoghurt", 235, "g", "Mejeri & ägg"], ["Proteinpulver", 25, "g", "Skafferi & torrvaror"],
    ["Honung", 10, "g", "Skafferi & torrvaror"], ["Mörk choklad 86%", 25, "g", "Skafferi & torrvaror"],
    ["Majskakor", 40, "g", "Skafferi & torrvaror"]] },
  { typ: "mellanmal", namn: "Smörgås med messmör", ing: [
    ["Fullkornsbröd", 2, "skiva", "Bröd"], ["Messmör", 2, "msk", "Mejeri & ägg"], ["Mjölk", 2, "dl", "Mejeri & ägg"]] }
];
