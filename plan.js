// Beräkning av näringsvärden och dagsplanering (ingen DOM här)
const TYPER = ["frukost", "lunch", "middag", "mellanmal"];
const TYP_NAMN = { frukost: "Frukost", lunch: "Lunch", middag: "Middag", mellanmal: "Mellanmål" };
const SPANN = { frukost: [0.5, 2], lunch: [0.5, 2], middag: [0.75, 2], mellanmal: [0.5, 3] };
const STEG = 0.25;

const NARING_LC = Object.fromEntries(Object.entries(NARING).map(([k, v]) => [k.toLowerCase(), v]));
const GENERELLT = { g: 1, kg: 1000, ml: 1, dl: 100, msk: 15, tsk: 5 };

function gramAv(namn, mangd, enhet) {
  const e = NARING_LC[namn.toLowerCase()];
  if (!e) return null;
  if (e[5] && enhet === e[5]) return mangd * e[4];
  if (GENERELLT[enhet]) return mangd * GENERELLT[enhet];
  return null;
}

const makroCache = new Map();
// Näringsvärden för en portion av receptet
function makron(r) {
  if (makroCache.has(r)) return makroCache.get(r);
  if (r.makro) {
    const f = { ...r.makro, saknas: [] };
    makroCache.set(r, f);
    return f;
  }
  const t = { k: 0, p: 0, f: 0, c: 0, saknas: [] };
  for (const [namn, mangd, enhet] of r.ing) {
    const e = NARING_LC[namn.toLowerCase()];
    const g = gramAv(namn, mangd, enhet);
    if (!e || g == null) { t.saknas.push(namn); continue; }
    t.k += e[0] * g / 100; t.p += e[1] * g / 100; t.f += e[2] * g / 100; t.c += e[3] * g / 100;
  }
  makroCache.set(r, t);
  return t;
}

function summera(val, mult) {
  const t = { k: 0, p: 0, f: 0, c: 0 };
  let mid = 0;
  for (const typ of TYPER) {
    const m = makron(val[typ]);
    t.k += m.k * mult[typ]; t.p += m.p * mult[typ]; t.f += m.f * mult[typ]; t.c += m.c * mult[typ];
    if (typ === "middag") mid = m.k * mult[typ];
  }
  t.midAndel = t.k ? mid / t.k : 0;
  return t;
}

function fel(t, mal, andel, mult) {
  const rel = (a, b) => ((a - b) / b) ** 2;
  let straff = 0;
  for (const typ of TYPER) straff += 0.001 * (mult[typ] - 1) ** 2;
  return rel(t.p, mal.p) + rel(t.f, mal.f) + rel(t.c, mal.c) + 5 * (t.midAndel - andel) ** 2 + straff;
}

// Justerar portionsstorlekar (steg om 0,25) så att dagen når målet
function justera(val, mal, andel, start) {
  const mult = {};
  TYPER.forEach(t => mult[t] = start && start[t] ? start[t] : 1);
  for (let pass = 0; pass < 20; pass++) {
    let andrad = false;
    for (const typ of TYPER) {
      let basta = mult[typ], bastaFel = fel(summera(val, mult), mal, andel, mult);
      const spann = val[typ].fast ? [1, 1] : SPANN[typ];
      for (let m = spann[0]; m <= spann[1] + 1e-9; m += STEG) {
        const test = { ...mult, [typ]: m };
        const f = fel(summera(val, test), mal, andel, test);
        if (f < bastaFel - 1e-12) { bastaFel = f; basta = m; }
      }
      if (basta !== mult[typ]) { mult[typ] = basta; andrad = true; }
    }
    if (!andrad) break;
  }
  const tot = summera(val, mult);
  return { mult, tot, fel: fel(tot, mal, andel, mult) };
}

function kandidater(recept, typ) {
  return recept.filter(r => {
    const rt = r.typ || "middag";
    return makron(r).saknas.length === 0 && (rt === typ || (typ === "lunch" && rt === "middag"));
  });
}

function slumpa(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

// Väljer recept för en dag. fasta = { typ: recept } som inte ska bytas, uteslut = receptnamn som redan används andra dagar
function planeraDag(recept, mal, andel, uteslut = new Set(), fasta = {}, forsok = 300) {
  const fast = recept.find(r => r.fast);
  if (fast && !fasta.mellanmal) fasta = { ...fasta, mellanmal: fast };
  const lista = {};
  TYPER.forEach(t => {
    let k = kandidater(recept, t);
    if (t === "lunch" || t === "middag") {
      const fri = k.filter(r => !uteslut.has(r.namn));
      if (fri.length) k = fri;
    }
    lista[t] = k;
  });
  let basta = null;
  for (let i = 0; i < forsok; i++) {
    const val = {};
    TYPER.forEach(t => val[t] = fasta[t] || slumpa(lista[t]));
    if (val.lunch === val.middag) continue;
    const res = justera(val, mal, andel);
    if (!basta || res.fel < basta.fel) basta = { val, ...res };
  }
  return basta;
}
