const DAGAR = ["Måndag", "Tisdag", "Onsdag", "Torsdag"];
const KEY = "veckomatsedel.v1";

let state = ladda();

function ladda() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.meny) return s;
  } catch (e) {}
  return { portioner: 4, meny: slumpaVecka(), avdelningar: [...STANDARD_AVDELNINGAR], extra: [], bockade: [] };
}
function spara() { localStorage.setItem(KEY, JSON.stringify(state)); }

function slumpaVecka() {
  const idx = RECEPT.map((_, i) => i).sort(() => Math.random() - 0.5);
  return idx.slice(0, DAGAR.length);
}

function nyttRecept(dag) {
  const anvanda = new Set(state.meny);
  const kandidater = RECEPT.map((_, i) => i).filter(i => !anvanda.has(i));
  state.meny[dag] = kandidater[Math.floor(Math.random() * kandidater.length)];
  state.bockade = [];
  spara(); rita();
}

function fmt(n) {
  const r = Math.round(n * 10) / 10;
  return String(r).replace(".", ",");
}

function byggLista() {
  const summa = new Map();
  for (const i of state.meny) {
    for (const [namn, mangd, enhet, avd] of RECEPT[i].ing) {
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
    const r = RECEPT[state.meny[d]];
    const kort = document.createElement("div");
    kort.className = "kort";
    kort.innerHTML = `<div class="dag">${dag}</div><div class="ratt">${r.namn}</div>
      <details><summary>Ingredienser (${state.portioner} port.)</summary><ul>${
        r.ing.map(([n, m, e]) => `<li>${n} – ${fmt(m * state.portioner)} ${e}</li>`).join("")}</ul></details>`;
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

function rita() { ritaMeny(); ritaLista(); ritaButik(); }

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

rita();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
