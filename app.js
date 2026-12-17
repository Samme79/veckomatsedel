const DAGAR = ["Måndag", "Tisdag", "Onsdag", "Torsdag"];
const KEY = "veckomatsedel.v2";

let state = ladda();

function ladda() {
  const grund = {
    personer: 1, mal: { p: 187, f: 87, c: 249 }, andel: 30, plan: null,
    avdelningar: [...STANDARD_AVDELNINGAR], extra: [], bockade: [], egna: []
  };
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.plan) return { ...grund, ...s };
    // Behåll egna recept och butiksordning från första versionen
    const gammal = JSON.parse(localStorage.getItem("veckomatsedel.v1"));
    if (gammal) {
      grund.egna = (gammal.egna || []).map(r => ({ typ: "middag", ...r }));
      grund.avdelningar = gammal.avdelningar || grund.avdelningar;
      grund.extra = gammal.extra || [];
    }
  } catch (e) {}
  return grund;
}
function spara() { localStorage.setItem(KEY, JSON.stringify(state)); }

function receptLista() { return RECEPT.concat(MALTIDER, state.egna); }
function hitta(namn) { return receptLista().find(r => r.namn === namn); }

function planeraVecka() {
  const recept = receptLista();
  const uteslut = new Set();
  state.plan = [];
  state.matlada = true;
  state.fastMellanmal = true;
  DAGAR.forEach((_, d) => {
    // Lunchen är matlåda från gårdagens middag (måndag väljs fritt)
    const fasta = d > 0 ? { lunch: hitta(state.plan[d - 1].middag.n) } : {};
    const r = planeraDag(recept, state.mal, state.andel / 100, uteslut, fasta);
    uteslut.add(r.val.lunch.namn); uteslut.add(r.val.middag.namn);
    state.plan.push(tillPlan(r));
  });
  state.bockade = [];
  spara(); rita();
}

function tillPlan(r) {
  const dag = {};
  TYPER.forEach(t => dag[t] = { n: r.val[t].namn, m: r.mult[t] });
  return dag;
}

function dagVal(d) {
  const val = {};
  TYPER.forEach(t => val[t] = hitta(state.plan[d][t].n));
  return val;
}

function anvanda(utomDag) {
  const s = new Set();
  state.plan.forEach((dag, i) => { if (i !== utomDag) { s.add(dag.lunch.n); s.add(dag.middag.n); } });
  return s;
}

// Dagens lunch är gårdagens middag; justerar portionerna för dagen efter när middagen ändrats
function synkaLunch(d) {
  if (d + 1 >= state.plan.length) return;
  const nasta = state.plan[d + 1];
  nasta.lunch = { n: state.plan[d].middag.n, m: nasta.lunch.m };
  const val = dagVal(d + 1);
  if (TYPER.some(t => !val[t])) return;
  const r = justera(val, state.mal, state.andel / 100, { frukost: nasta.frukost.m, lunch: nasta.lunch.m, middag: nasta.middag.m, mellanmal: nasta.mellanmal.m });
  state.plan[d + 1] = tillPlan({ val, ...r });
}

function nyDag(d) {
  const fasta = d > 0 ? { lunch: hitta(state.plan[d - 1].middag.n) } : {};
  const r = planeraDag(receptLista(), state.mal, state.andel / 100, anvanda(d), fasta);
  state.plan[d] = tillPlan(r);
  synkaLunch(d);
  state.bockade = [];
  spara(); rita();
}

// Byter en enskild måltid och justerar portionerna för resten av dagen
function bytMaltid(d, typ) {
  if ((typ === "lunch" && d > 0) || typ === "mellanmal") return;
  const val = dagVal(d);
  const fasta = { ...val }; delete fasta[typ];
  const nuvarande = val[typ];
  const andra = kandidater(receptLista(), typ).filter(r => r !== nuvarande);
  if (!andra.length) return;
  const r = planeraDag(receptLista(), state.mal, state.andel / 100, anvanda(d), { ...fasta, [typ]: slumpa(andra) }, 60);
  state.plan[d] = tillPlan(r);
  synkaLunch(d);
  state.bockade = [];
  spara(); rita();
}

function omjusteraAlla() {
  state.plan = state.plan.map((_, d) => {
    const val = dagVal(d);
    const r = justera(val, state.mal, state.andel / 100, null);
    return tillPlan({ val, ...r });
  });
  spara(); rita();
}

function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmt(n) {
  return String(Math.round(n * 10) / 10).replace(".", ",");
}
const heltal = n => Math.round(n);

const STYCKEENHETER = ["st", "skiva", "burk", "kruka", "påse", "tärning", "klyfta", "bit"];

// Mängd i gram (med ungefärligt antal i klammer för stycksaker)
function visaMangd(namn, mangd, enhet, avrunda) {
  const g = gramAv(namn, mangd, enhet);
  if (g == null) return `${fmt(avrunda ? Math.ceil(mangd * 10) / 10 : mangd)} ${enhet}`;
  const gTxt = avrunda ? Math.ceil(g) : (g < 10 ? fmt(g) : heltal(g));
  const stycken = STYCKEENHETER.includes(enhet) ? ` (≈ ${avrunda ? Math.ceil(mangd - 0.05) : fmt(mangd)} ${enhet})` : "";
  return `${gTxt} g${stycken}`;
}

function byggLista() {
  const summa = new Map();
  state.plan.forEach((dag, d) => {
    TYPER.forEach(t => {
      const r = hitta(dag[t].n);
      if (!r) return;
      for (const [namn, mangd, enhet, avd] of r.ing) {
        const k = namn + "|" + enhet;
        const o = summa.get(k) || { namn, enhet, avd, mangd: 0 };
        o.mangd += mangd * dag[t].m * state.personer;
        summa.set(k, o);
      }
    });
  });
  const rader = [...summa.values()].map(o => ({
    id: o.namn + "|" + o.enhet, namn: o.namn, avd: o.avd,
    text: visaMangd(o.namn, o.mangd, o.enhet, true)
  }));
  for (const e of state.extra) rader.push({ id: "extra|" + e, namn: e, avd: "Övrigt", text: "" });
  return rader;
}

function makroText(t, mal) {
  const rad = (namn, v, m) => {
    const diff = v - m;
    const klass = Math.abs(diff) / m <= 0.05 ? "ok" : "av";
    return `<span class="${klass}">${namn} ${heltal(v)}/${m} g</span>`;
  };
  return `${rad("Protein", t.p, mal.p)} · ${rad("Fett", t.f, mal.f)} · ${rad("Kolh.", t.c, mal.c)} · ${heltal(t.k)} kcal`;
}

function ritaMeny() {
  document.getElementById("pers").value = state.personer;
  document.getElementById("mP").value = state.mal.p;
  document.getElementById("mF").value = state.mal.f;
  document.getElementById("mC").value = state.mal.c;
  document.getElementById("mA").value = state.andel;
  const el = document.getElementById("dagar");
  el.innerHTML = "";
  DAGAR.forEach((dagNamn, d) => {
    const dag = state.plan[d];
    const val = dagVal(d);
    if (TYPER.some(t => !val[t])) { nyDag(d); return; }
    const mult = {}; TYPER.forEach(t => mult[t] = dag[t].m);
    const tot = summera(val, mult);
    const kort = document.createElement("div");
    kort.className = "kort";
    let html = `<div class="dag">${dagNamn}</div><div class="summa">${makroText(tot, state.mal)}</div>`;
    TYPER.forEach(t => {
      const r = val[t], m = makron(r), x = dag[t].m;
      const lank = r.url || "https://www.ica.se/recept/?q=" + encodeURIComponent(r.namn);
      html += `<div class="maltid" data-typ="${t}">
        <div class="maltidrad"><span class="typ">${t === "lunch" && d > 0 ? "Lunch (matlåda)" : TYP_NAMN[t]}</span>
          <span class="ratt">${esc(r.namn)}</span>
          ${(t === "lunch" && d > 0) || r.fast ? "" : '<button class="byt" title="Byt">🔄</button>'}</div>
        <div class="smal">${fmt(x * state.personer)} port. · ${heltal(m.k * x)} kcal · P ${heltal(m.p * x)} · F ${heltal(m.f * x)} · K ${heltal(m.c * x)} ·
          <a class="lank" href="${esc(lank)}" target="_blank" rel="noopener">${r.url ? "recept ↗" : "sök på ICA ↗"}</a></div>
        <details><summary>Ingredienser</summary><ul>${
          r.ing.map(([n, a, e]) => `<li>${esc(n)} – ${esc(visaMangd(n, a * x * state.personer, e, false))}</li>`).join("")}</ul></details>
      </div>`;
    });
    html += `<button class="sekundar nyDag">🎲 Ny dag</button>`;
    kort.innerHTML = html;
    kort.querySelectorAll(".byt").forEach(b => b.onclick = () => bytMaltid(d, b.closest(".maltid").dataset.typ));
    kort.querySelector(".nyDag").onclick = () => nyDag(d);
    el.appendChild(kort);
  });
}

function ritaLista() {
  const el = document.getElementById("listaInnehall");
  el.innerHTML = "";
  const rader = byggLista();
  const ordning = state.avdelningar;
  const grupper = {};
  rader.forEach(r => (grupper[ordning.includes(r.avd) ? r.avd : "Övrigt"] ||= []).push(r));
  [...ordning, "Övrigt"].filter((a, i, arr) => arr.indexOf(a) === i).forEach(avd => {
    if (!grupper[avd]) return;
    const h = document.createElement("h3");
    h.textContent = avd;
    el.appendChild(h);
    grupper[avd].sort((a, b) => a.namn.localeCompare(b.namn, "sv")).forEach(r => {
      const l = document.createElement("label");
      l.className = "vara";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = state.bockade.includes(r.id);
      cb.onchange = () => {
        state.bockade = cb.checked ? [...state.bockade, r.id] : state.bockade.filter(x => x !== r.id);
        spara(); l.classList.toggle("klar", cb.checked);
      };
      l.classList.toggle("klar", cb.checked);
      const t = document.createElement("span");
      t.textContent = r.namn;
      const m = document.createElement("span");
      m.className = "mangd"; m.textContent = r.text;
      l.append(cb, t, m);
      el.appendChild(l);
    });
  });
  if (!rader.length) el.textContent = "Listan är tom.";
}

function ritaButik() {
  const ol = document.getElementById("avdLista");
  ol.innerHTML = "";
  state.avdelningar.forEach((a, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${esc(a)}</span>`;
    const flytta = (delta) => {
      const j = i + delta;
      if (j < 0 || j >= state.avdelningar.length) return;
      [state.avdelningar[i], state.avdelningar[j]] = [state.avdelningar[j], state.avdelningar[i]];
      spara(); ritaButik(); ritaLista();
    };
    const up = document.createElement("button"); up.textContent = "↑"; up.onclick = () => flytta(-1);
    const ner = document.createElement("button"); ner.textContent = "↓"; ner.onclick = () => flytta(1);
    li.append(up, ner);
    ol.appendChild(li);
  });
}

function gissaAvd(namn) {
  const n = namn.toLowerCase();
  for (const r of RECEPT.concat(MALTIDER)) for (const [rn, , , avd] of r.ing) if (rn.toLowerCase() === n) return avd;
  return "Övrigt";
}

// Rad: "200 g Köttfärs" eller "200 g Köttfärs | Kött & fågel"
function tolkaRad(rad, portioner) {
  const [vänster, avdText] = rad.split("|").map(x => x.trim());
  let m = vänster.match(/^([\d.,]+)\s*(\S+)\s+(.+)$/);
  if (!m) {
    const k = vänster.match(/^([\d.,]+)\s+(.+)$/);
    m = k && [k[0], k[1], "st", k[2]];
  }
  if (!m) return null;
  const mangd = parseFloat(m[1].replace(",", ".")) / portioner;
  const namn = m[3].trim();
  const avd = state.avdelningar.find(a => a.toLowerCase() === (avdText || "").toLowerCase()) || gissaAvd(namn);
  return [namn, mangd, m[2], avd];
}

function ritaRecept() {
  const el = document.getElementById("egnaLista");
  el.innerHTML = "";
  if (!state.egna.length) el.textContent = "Inga egna recept ännu.";
  state.egna.forEach((r, k) => {
    const d = document.createElement("div");
    d.className = "kort";
    const saknas = makron(r).saknas;
    d.innerHTML = `<div class="dag">${TYP_NAMN[r.typ || "middag"]}</div><div class="ratt">${esc(r.namn)}</div>${
      r.url ? `<a class="lank" href="${esc(r.url)}" target="_blank" rel="noopener">Öppna recept ↗</a>` : ""}${
      saknas.length ? `<div class="varning">Saknar näringsdata för: ${esc(saknas.join(", "))}. Receptet används därför inte i planeringen.</div>` : ""}`;
    const b = document.createElement("button");
    b.className = "sekundar"; b.textContent = "🗑️ Ta bort";
    b.onclick = () => taBortRecept(k);
    d.appendChild(b);
    el.appendChild(d);
  });
}

function taBortRecept(k) {
  const namn = state.egna[k].namn;
  state.egna.splice(k, 1);
  state.plan.forEach((dag, d) => {
    const berord = TYPER.some(t => dag[t].n === namn && !(t === "lunch" && d > 0));
    if (berord) nyDag(d);
  });
  spara(); rita();
}

function rita() { ritaMeny(); ritaLista(); ritaButik(); ritaRecept(); }

// Händelser
function lasMal() {
  const n = id => Math.max(1, parseFloat(document.getElementById(id).value) || 1);
  state.mal = { p: n("mP"), f: n("mF"), c: n("mC") };
  state.andel = Math.min(80, Math.max(10, n("mA")));
  state.personer = Math.max(1, Math.round(n("pers")));
}
document.getElementById("tillampaMal").onclick = () => { lasMal(); omjusteraAlla(); };
document.getElementById("nyVecka").onclick = () => { lasMal(); planeraVecka(); };
function laggTill() {
  const inp = document.getElementById("egenVara");
  const v = inp.value.trim();
  if (!v) return;
  state.extra.push(v); inp.value = ""; spara(); ritaLista();
}
document.getElementById("laggTill").onclick = laggTill;
document.getElementById("egenVara").onkeydown = e => { if (e.key === "Enter") laggTill(); };
document.getElementById("rensaBockade").onclick = () => {
  state.extra = state.extra.filter(e => !state.bockade.includes("extra|" + e));
  state.bockade = []; spara(); ritaLista();
};
document.getElementById("aterstallAvd").onclick = () => {
  state.avdelningar = [...STANDARD_AVDELNINGAR]; spara(); ritaButik(); ritaLista();
};
document.querySelectorAll("nav button").forEach(b => b.onclick = () => {
  document.querySelectorAll("nav button").forEach(x => x.classList.toggle("active", x === b));
  document.querySelectorAll("main section").forEach(s => s.hidden = s.id !== b.dataset.tab);
});
document.getElementById("sparaRecept").onclick = () => {
  const namn = document.getElementById("rNamn").value.trim();
  let url = document.getElementById("rUrl").value.trim();
  const port = Math.max(1, parseInt(document.getElementById("rPort").value) || 4);
  const typ = document.getElementById("rTyp").value;
  const ing = document.getElementById("rIng").value.split("\n").map(x => x.trim()).filter(Boolean)
    .map(x => tolkaRad(x, port));
  if (!namn) return alert("Ange ett namn.");
  if (!ing.length || ing.includes(null)) return alert("Skriv varje ingrediens som t.ex. '200 g Köttfärs'.");
  if (url && !/^https?:\/\//i.test(url)) url = "https://" + url;
  state.egna.push({ typ, namn, url, ing });
  ["rNamn", "rUrl", "rIng"].forEach(i => document.getElementById(i).value = "");
  spara(); rita();
};

// Julteman (kan stängas av)
(function () {
  const snow = document.getElementById("snow");
  for (let i = 0; i < 28; i++) {
    const f = document.createElement("span");
    f.textContent = "❄";
    f.style.left = Math.random() * 100 + "%";
    f.style.fontSize = 8 + Math.random() * 12 + "px";
    f.style.animationDuration = 8 + Math.random() * 10 + "s";
    f.style.animationDelay = -Math.random() * 15 + "s";
    snow.appendChild(f);
  }
  const pa = localStorage.getItem("veckomatsedel.jul") !== "av";
  document.body.classList.toggle("jul", pa);
  document.getElementById("julKnapp").onclick = () => {
    const nu = document.body.classList.toggle("jul");
    localStorage.setItem("veckomatsedel.jul", nu ? "pa" : "av");
  };
})();

if (!state.plan) planeraVecka();
else {
  const fast = receptLista().find(r => r.fast);
  if (fast && !state.fastMellanmal) {
    state.fastMellanmal = true;
    state.plan.forEach(dag => dag.mellanmal = { n: fast.namn, m: 1 });
    omjusteraAlla();
  }
  if (!state.matlada) {
    state.matlada = true;
    for (let d = 0; d + 1 < state.plan.length; d++) synkaLunch(d);
    spara();
  }
  rita();
}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
