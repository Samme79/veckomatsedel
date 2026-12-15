const DAGAR = ["Måndag", "Tisdag", "Onsdag", "Torsdag"];
const KEY = "veckomatsedel.v1";

let state = ladda();
state.egna ||= [];

function alla() { return RECEPT.concat(state.egna); }


function ladda() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.meny) return s;
  } catch (e) {}
  return { portioner: 4, meny: slumpaVecka(), avdelningar: [...STANDARD_AVDELNINGAR], extra: [], bockade: [] };
}
function spara() { localStorage.setItem(KEY, JSON.stringify(state)); }

function slumpaVecka() {
  const idx = alla().map((_, i) => i).sort(() => Math.random() - 0.5);
  return idx.slice(0, DAGAR.length);
}

function nyttRecept(dag) {
  const anvanda = new Set(state.meny);
  const kandidater = alla().map((_, i) => i).filter(i => !anvanda.has(i));
  state.meny[dag] = kandidater[Math.floor(Math.random() * kandidater.length)];
  state.bockade = [];
  spara(); rita();
}

function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function fmt(n) {
  const r = Math.round(n * 10) / 10;
  return String(r).replace(".", ",");
}

function byggLista() {
  const summa = new Map();
  for (const i of state.meny) {
    for (const [namn, mangd, enhet, avd] of alla()[i].ing) {
      const k = namn + "|" + enhet;
      const o = summa.get(k) || { namn, enhet, avd, mangd: 0 };
      o.mangd += mangd * state.portioner;
      summa.set(k, o);
    }
  }
  const rader = [...summa.values()].map(o => ({
    id: o.namn + "|" + o.enhet, namn: o.namn, avd: o.avd,
    text: `${fmt(Math.ceil(o.mangd * 10) / 10)} ${o.enhet}`
  }));
  for (const e of state.extra) rader.push({ id: "extra|" + e, namn: e, avd: "Övrigt", text: "", extra: true });
  return rader;
}

function ritaMeny() {
  const el = document.getElementById("dagar");
  el.innerHTML = "";
  DAGAR.forEach((dag, d) => {
    const r = alla()[state.meny[d]];
    const kort = document.createElement("div");
    kort.className = "kort";
    const lank = r.url || "https://www.ica.se/recept/?q=" + encodeURIComponent(r.namn);
    kort.innerHTML = `<div class="dag">${dag}</div><div class="ratt">${esc(r.namn)}</div>
      <a class="lank" href="${esc(lank)}" target="_blank" rel="noopener">${r.url ? "Öppna recept ↗" : "Sök recept på ICA ↗"}</a>
      <details><summary>Ingredienser (${state.portioner} port.)</summary><ul>${
        r.ing.map(([n, m, e]) => `<li>${esc(n)} – ${fmt(m * state.portioner)} ${e}</li>`).join("")}</ul></details>`;
    const b = document.createElement("button");
    b.className = "sekundar"; b.textContent = "🔄 Byt rätt";
    b.onclick = () => nyttRecept(d);
    kort.appendChild(b);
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
    li.innerHTML = `<span>${a}</span>`;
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
  for (const r of RECEPT) for (const [rn, , , avd] of r.ing) if (rn.toLowerCase() === n) return avd;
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
    d.innerHTML = `<div class="ratt">${esc(r.namn)}</div>${r.url ? `<a class="lank" href="${esc(r.url)}" target="_blank" rel="noopener">Öppna recept ↗</a>` : ""}`;
    const b = document.createElement("button");
    b.className = "sekundar"; b.textContent = "🗑️ Ta bort";
    b.onclick = () => taBortRecept(k);
    d.appendChild(b);
    el.appendChild(d);
  });
}

function taBortRecept(k) {
  const id = RECEPT.length + k;
  state.egna.splice(k, 1);
  state.meny = state.meny.map(i => (i > id ? i - 1 : i));
  state.meny.forEach((i, d) => { if (i === id) nyttReceptUtanRita(d); });
  state.bockade = [];
  spara(); rita();
}

function nyttReceptUtanRita(dag) {
  const anvanda = new Set(state.meny);
  const kand = alla().map((_, i) => i).filter(i => !anvanda.has(i));
  state.meny[dag] = kand[Math.floor(Math.random() * kand.length)];
}

function rita() { ritaMeny(); ritaLista(); ritaButik(); ritaRecept(); }

// Händelser
const sel = document.getElementById("portioner");
for (let i = 1; i <= 8; i++) sel.add(new Option(i, i, false, i === state.portioner));
sel.onchange = () => { state.portioner = +sel.value; spara(); rita(); };
document.getElementById("nyVecka").onclick = () => {
  state.meny = slumpaVecka(); state.bockade = []; spara(); rita();
};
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
  const ing = document.getElementById("rIng").value.split("\n").map(x => x.trim()).filter(Boolean)
    .map(x => tolkaRad(x, port));
  if (!namn) return alert("Ange ett namn.");
  if (!ing.length || ing.includes(null)) return alert("Skriv varje ingrediens som t.ex. '200 g Köttfärs'.");
  if (url && !/^https?:\/\//i.test(url)) url = "https://" + url;
  state.egna.push({ namn, url, ing });
  ["rNamn", "rUrl", "rIng"].forEach(i => document.getElementById(i).value = "");
  spara(); rita();
};

rita();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
