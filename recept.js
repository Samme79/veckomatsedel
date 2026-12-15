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
    ["Lingonsylt", 1, "msk", "Konserver & såser"]] }
];
