/* =========================================================
   Catálogo de perfumes — interacciones
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const estado = { genero: "todos", familia: null, marca: null, origen: null, momento: null, texto: "", orden: "destacados", soloFav: false };
  // El navegador puede bloquear el guardado (modo privado, visores embebidos): la página funciona igual sin él
  const leer = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
  const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const borrar = (k) => { try { localStorage.removeItem(k); } catch {} };
  const ponerHash = (h) => { try { history.replaceState(null, "", h); } catch {} };
  const favs = new Set(leer("perfumes-favs"));
  const guardarFavs = () => escribir("perfumes-favs", [...favs]);

  const fam = (k) => FAMILIAS[k] || { nombre: "", luz: "#E4DCCF", tinta: "#6B5B45", frase: "" };
  const tienePrecio = (p) => p.precio != null && p.precio !== "";
  const precioTxt = (p) => (tienePrecio(p) ? `${TIENDA.moneda}${Number(p.precio).toLocaleString("es")}` : "Precio por WhatsApp");
  const sinAcentos = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const generoTxt = { mujer: "para ella", hombre: "para él", unisex: "unisex" };
  const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const momentoTxt = { dia: "De día", noche: "De noche", ambos: "De día y de noche" };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Colecciones por origen de la marca ---------- */
  const ORIGENES = {
    arabe: { nombre: "Árabes", marcas: ["Lattafa", "Armaf", "Rasasi", "Afnan", "Rayhaan", "French Avenue", "Al Haramain", "Fragrance World", "Khadlaj", "Asdaaf", "Orientica"] },
    disenador: { nombre: "De diseñador", marcas: ["Carolina Herrera", "Ariana Grande", "Valentino", "Jean Paul Gaultier", "Mugler", "Billie Eilish", "Tommy Hilfiger", "Rabanne", "Prada", "Marc Jacobs", "Katy Perry", "Hugo Boss", "Givenchy", "Dolce&Gabbana", "Dior", "Diesel", "Davidoff", "Azzaro", "Halloween"] },
    nicho: { nombre: "Nicho", marcas: [] }, // todo lo demás
  };
  const origenDe = (p) => ORIGENES.arabe.marcas.includes(p.marca) ? "arabe" : ORIGENES.disenador.marcas.includes(p.marca) ? "disenador" : "nicho";

  /* ---------- Color propio de cada perfume (sacado de su frasco) ---------- */
  function hexHsl(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  }
  const hsl = (h, s, l) => `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)`;
  const claveImg = (p) => (p.imagen || "").split("/").pop().replace(/\.\w+$/, "");
  const cacheTono = new Map();
  function tono(p) {
    if (cacheTono.has(p.id)) return cacheTono.get(p.id);
    const base = (typeof TONOS !== "undefined" && TONOS[claveImg(p)]) || fam(p.familia).tinta;
    const [h, s] = hexHsl(base);
    const t = {
      fondo: hsl(h, Math.min(s, 0.5), 0.2),      // portada y ficha
      gigante: hsl(h, Math.min(s, 0.45), 0.28),  // nombre gigante sobre el fondo
      celda: hsl(h, Math.min(s, 0.3), 0.9),      // tarjeta
      "celda-h": hsl(h, Math.min(s, 0.4), 0.85),
      acento: hsl(h, Math.min(Math.max(s, 0.25), 0.6), 0.4),
    };
    cacheTono.set(p.id, t);
    return t;
  }
  const varsTono = (p) => Object.entries(tono(p)).map(([k, v]) => `--${k}:${v}`).join(";");
  const aplicarTono = (el, p) => Object.entries(tono(p)).forEach(([k, v]) => el.style.setProperty(`--${k}`, v));

  /* ---------- WhatsApp ---------- */
  const numeroWa = TIENDA.whatsapp.trim().replace(/[\s()-]/g, "").replace(/^\+/, "");
  const numeroWaValido = /^[1-9]\d{6,14}$/.test(numeroWa);
  const waLink = (texto) => numeroWaValido ? `https://wa.me/${numeroWa}?text=${encodeURIComponent(texto)}` : null;
  const waPerfume = (p) => waLink(`Hola ${TIENDA.nombre}, me interesa el perfume ${p.nombre} de ${p.marca}. ¿Me confirman el precio y la disponibilidad?`);
  function ponerWa(el, href) {
    if (!el) return;
    if (href) el.href = href; else el.removeAttribute("href");
    el.hidden = !href;
  }
  const waGeneral = waLink(`Hola ${TIENDA.nombre}, quiero información sobre sus perfumes.`);
  ["#wa-top", "#wa-pie", "#wa-movil"].forEach((s) => ponerWa($(s), waGeneral));

  /* ---------- Textos de la tienda ---------- */
  $$("[data-tienda-nombre]").forEach((el) => (el.textContent = TIENDA.nombre));
  $$("[data-tienda-eslogan]").forEach((el) => (el.textContent = TIENDA.eslogan));
  document.title = `${TIENDA.nombre} · Catálogo de perfumes`;

  /* ---------- Imagen y descriptor ---------- */
  const imagen = (p, lazy = true) =>
    p.imagen
      ? `<img src="${esc(p.imagen)}" alt="${esc(p.nombre)} de ${esc(p.marca)}" ${lazy ? 'loading="lazy"' : ""} decoding="async" />`
      : `<svg viewBox="0 0 160 224" aria-hidden="true"><rect x="30" y="70" width="100" height="144" rx="14" fill="${fam(p.familia).luz}"/><rect x="58" y="30" width="44" height="40" rx="6" fill="#bbb"/></svg>`;
  // "Vainilla, ámbar y almizcle": una nota de cada piso
  const acorde = (p) => {
    const n = [p.notas?.fondo?.[0], p.notas?.corazon?.[0], p.notas?.salida?.[0]]
      .filter((x) => x && !/^acorde/i.test(x)).map((x) => x.toLowerCase());
    if (!n.length) return fam(p.familia).frase;
    const t = n.length > 1 ? `${n.slice(0, -1).join(", ")} y ${n.at(-1)}` : n[0];
    return t[0].toUpperCase() + t.slice(1);
  };
  const enGenero = (p, g) => g === "todos" || p.genero === g || (p.genero === "unisex" && (g === "mujer" || g === "hombre"));

  /* =========================================================
     PORTADA: cada destacado pinta la portada con su color
     ========================================================= */
  const destacados = (TIENDA.destacados || []).map((id) => PERFUMES.find((p) => p.id === id)).filter(Boolean);
  if (destacados.length < 3) PERFUMES.filter((p) => p.imagen && !destacados.includes(p)).slice(0, 8 - destacados.length).forEach((p) => destacados.push(p));

  const mundo = $("#mundo");
  let mIdx = 0, mPausa = false, mVisible = true;
  const DURACION = 7000;

  $("#mundo-minis").innerHTML = destacados
    .map((p, i) => `<button class="mini" role="tab" aria-selected="false" aria-label="${esc(p.nombre)}" data-i="${i}" style="${varsTono(p)}">${imagen(p)}</button>`)
    .join("");

  function mostrarMundo(i, primera = false) {
    mIdx = (i + destacados.length) % destacados.length;
    const p = destacados[mIdx];
    aplicarTono(mundo, p);
    $$(".mini").forEach((m, n) => m.setAttribute("aria-selected", n === mIdx));
    const minis = $("#mundo-minis"), mini = $(`.mini[data-i="${mIdx}"]`);
    if (mini) minis.scrollTo({ left: mini.offsetLeft - minis.clientWidth / 2 + mini.clientWidth / 2, behavior: primera || reduceMotion ? "auto" : "smooth" });
    $("#mundo-contador").textContent = `${mIdx + 1} de ${destacados.length}`;
    const pintar = () => {
      $("#mundo-frasco").innerHTML = imagen(p, false);
      const g = $("#mundo-gigante");
      g.textContent = p.nombre;
      g.style.setProperty("--largo", Math.max(p.nombre.length, 5));
      $("#mundo-marca").textContent = p.marca;
      $("#mundo-titulo").textContent = p.nombre;
      $("#mundo-desc").textContent = acorde(p);
      ponerWa($("#mundo-wa"), waPerfume(p));
      mundo.classList.remove("saliendo");
    };
    if (primera || reduceMotion) return pintar();
    mundo.classList.add("saliendo");
    setTimeout(pintar, 420);
  }
  // La barra de progreso marca el tiempo: al llenarse pasa al siguiente perfume
  const barra = $("#mundo-barra");
  barra.style.animationDuration = `${DURACION}ms`;
  function programar() {
    if (reduceMotion || destacados.length < 2) return;
    barra.classList.remove("corre"); void barra.offsetWidth; barra.classList.add("corre");
  }
  barra.addEventListener("animationend", () => { mostrarMundo(mIdx + 1); programar(); });
  const pausar = () => mundo.classList.toggle("pausa", mPausa || !mVisible || document.hidden);
  document.addEventListener("visibilitychange", pausar);
  new IntersectionObserver(([e]) => { mVisible = e.isIntersecting; pausar(); }, { threshold: 0.3 }).observe(mundo);
  $("#mundo-prev").addEventListener("click", () => { mostrarMundo(mIdx - 1); programar(); });
  $("#mundo-next").addEventListener("click", () => { mostrarMundo(mIdx + 1); programar(); });
  $("#mundo-minis").addEventListener("click", (e) => { const b = e.target.closest(".mini"); if (b) { mostrarMundo(+b.dataset.i); programar(); } });
  $("#mundo-ver").addEventListener("click", () => abrirFicha(destacados[mIdx].id, destacados));
  mundo.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { mPausa = true; pausar(); } });
  mundo.addEventListener("pointerleave", () => { mPausa = false; pausar(); });
  mundo.addEventListener("focusin", () => { mPausa = true; pausar(); });
  mundo.addEventListener("focusout", () => { mPausa = false; pausar(); });
  let x0 = null;
  mundo.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  mundo.addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50 && !e.target.closest(".mundo-minis")) { mostrarMundo(mIdx + (dx < 0 ? 1 : -1)); programar(); }
    x0 = null;
  });
  if (destacados.length) { mostrarMundo(0, true); programar(); } else mundo.hidden = true;

  /* ---------- Para quién ---------- */
  $$("[data-puerta]").forEach((el) => {
    const g = el.dataset.puerta;
    const lista = PERFUMES.filter((p) => p.genero === g && p.imagen && TONOS[claveImg(p)]);
    const elegidos = [lista[1], lista[0], lista[2]].filter(Boolean);
    el.innerHTML = elegidos.map((p) => `<img src="${esc(p.imagen)}" alt="" loading="lazy" />`).join("");
    if (lista[0]) el.closest(".puerta").setAttribute("style", varsTono(lista[0]));
  });
  $$("[data-cuenta]").forEach((el) => {
    const g = el.dataset.cuenta;
    const n = PERFUMES.filter((p) => (g === "unisex" ? p.genero === "unisex" : enGenero(p, g))).length;
    el.textContent = `${n} perfumes`;
  });

  /* ---------- Tarjeta ---------- */
  const corazon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.2-4.4-9.2-8.9C1.4 8.3 3.4 4.8 6.8 4.8c2 0 3.4 1.1 4.2 2.5.8-1.4 2.2-2.5 4.2-2.5 3.4 0 5.4 3.5 4 6.8-2 4.5-9.2 8.9-9.2 8.9z"/></svg>`;
  const iconoMomento = {
    dia: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>`,
    noche: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>`,
    ambos: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>`,
  };
  const waIco = `<svg viewBox="0 0 24 24" aria-hidden="true" class="wa-ico"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>`;
  const familiaCorta = (k) => fam(k).nombre.split(" · ")[0];
  function tarjeta(p) {
    const fav = favs.has(p.id), f = fam(p.familia), wa = waPerfume(p);
    const momento = p.momento
      ? `<span class="card-momento" role="img" aria-label="${momentoTxt[p.momento]}" title="${momentoTxt[p.momento]}">${iconoMomento[p.momento]}</span>` : "";
    const intensidad = p.intensidad
      ? `<span class="card-intensidad" role="img" aria-label="Intensidad ${p.intensidad} de 5" title="Intensidad ${p.intensidad} de 5">${[1, 2, 3, 4, 5].map((n) => `<i${n <= p.intensidad ? ' class="on"' : ""}></i>`).join("")}</span>` : "";
    return `<article class="card" data-id="${p.id}" style="${varsTono(p)}">
      <div class="card-celda">
        <span class="card-sellos">
          ${p.etiqueta ? `<span class="etiqueta">${esc(p.etiqueta)}</span>` : ""}
          <span class="card-familia" style="--c:${f.luz}"><span class="gota"></span>${esc(familiaCorta(p.familia))}</span>
        </span>
        <button class="card-fav" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${fav ? "Quitar de" : "Guardar en"} favoritos">${corazon}</button>
        ${imagen(p)}
        <span class="card-acciones">
          <span class="card-ver" aria-hidden="true">Ver detalles</span>
          ${wa ? `<a class="card-wa" href="${esc(wa)}" target="_blank" rel="noopener" aria-label="Pedir ${esc(p.nombre)} por WhatsApp">${waIco}Pedir</a>` : ""}
        </span>
      </div>
      <div class="card-info">
        <p class="card-marca">${esc(p.marca)}</p>
        <h3 class="card-nombre"><button class="card-abrir" data-abrir="${p.id}">${esc(p.nombre)}</button></h3>
        <p class="card-acorde">${esc(acorde(p))}</p>
        <div class="card-pie">
          <p class="card-precio ${tienePrecio(p) ? "" : "consultar"}">${precioTxt(p)}</p>
          <span class="card-datos">${momento}${intensidad}</span>
        </div>
      </div>
    </article>`;
  }
  function alClicTarjeta(e) {
    if (e.target.closest("a[href]")) return; // el enlace de WhatsApp abre su propia pestaña
    const fav = e.target.closest("[data-fav]");
    if (fav) return alternarFav(fav.dataset.fav, fav);
    const card = e.target.closest(".card");
    if (!card) return;
    const lista = $$(".card", e.currentTarget).map((c) => PERFUMES.find((p) => p.id === c.dataset.id)).filter(Boolean);
    abrirFicha(card.dataset.id, lista);
  }

  /* ---------- Colecciones (riel con pestañas) ---------- */
  const pestanas = [
    { k: "destacados", t: "Los más pedidos", lista: () => destacados },
    ...Object.entries(ORIGENES).map(([k, o]) => ({ k, t: o.nombre, lista: () => PERFUMES.filter((p) => origenDe(p) === k) })),
  ];
  let pestanaActual = "destacados";
  $("#pestanas").innerHTML = pestanas.map((p) => `<button role="tab" data-pestana="${p.k}" aria-selected="${p.k === pestanaActual}">${p.t}</button>`).join("");
  function pintarRiel() {
    const p = pestanas.find((x) => x.k === pestanaActual);
    const lista = p.lista();
    $("#riel").innerHTML = lista.slice(0, 12).map(tarjeta).join("");
    $("#riel").scrollLeft = 0;
    $$("[data-pestana]").forEach((b) => b.setAttribute("aria-selected", b.dataset.pestana === pestanaActual));
    $("#riel-todos").textContent = pestanaActual === "destacados" ? "Ver todo el catálogo" : `Ver los ${lista.length} perfumes ${p.k === "nicho" ? "de nicho" : p.t.toLowerCase()}`;
  }
  $("#pestanas").addEventListener("click", (e) => { const b = e.target.closest("[data-pestana]"); if (b) { pestanaActual = b.dataset.pestana; pintarRiel(); } });
  $("#riel").addEventListener("click", alClicTarjeta);
  $("#riel-todos").addEventListener("click", () => {
    Object.assign(estado, { genero: "todos", familia: null, marca: null, soloFav: false, momento: null, origen: pestanaActual === "destacados" ? null : pestanaActual });
    aplicar(); irAlCatalogo();
  });
  pintarRiel();

  /* ---------- Explora por aroma: lista de familias + panel de color ---------- */
  const familias = Object.keys(FAMILIAS).filter((k) => PERFUMES.some((p) => p.familia === k));
  const deFamilia = (k) => PERFUMES.filter((p) => p.familia === k);
  // Las notas que más se repiten en una familia (dato real del catálogo)
  function notasFrecuentes(k, n = 6) {
    const conteo = new Map();
    deFamilia(k).forEach((p) => new Set(Object.values(p.notas || {}).flat()).forEach((nota) => {
      if (/^acorde/i.test(nota)) return;
      const clave = sinAcentos(nota);
      const actual = conteo.get(clave) || { nota, veces: 0 };
      actual.veces++; conteo.set(clave, actual);
    }));
    return [...conteo.values()].sort((a, b) => b.veces - a.veces).slice(0, n).map((x) => x.nota);
  }
  const muestraFamilia = (k, n) => {
    const lista = deFamilia(k).filter((p) => p.imagen);
    return [...lista.filter((p) => TONOS[claveImg(p)]), ...lista.filter((p) => !TONOS[claveImg(p)])].slice(0, n);
  };
  $("#aromas-lista").innerHTML = familias.map((k) => `<button role="tab" class="aroma-tab" id="tab-${k}" data-aroma="${k}" aria-selected="false" aria-controls="aromas-panel" style="--c:${FAMILIAS[k].luz}">
      <span class="gota"></span><span class="aroma-tab-nombre">${esc(FAMILIAS[k].nombre)}</span><span class="aroma-tab-n">${deFamilia(k).length}</span>
    </button>`).join("");
  let aromaActual = null;
  function mostrarAroma(k) {
    if (k === aromaActual) return;
    aromaActual = k;
    const f = FAMILIAS[k], panel = $("#aromas-panel"), total = deFamilia(k).length;
    $$(".aroma-tab").forEach((b) => b.setAttribute("aria-selected", b.dataset.aroma === k));
    const tab = $(`#tab-${k}`), caja = $("#aromas-lista");
    if (caja.scrollWidth > caja.clientWidth) caja.scrollTo({ left: tab.offsetLeft - caja.clientWidth / 2 + tab.clientWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
    panel.setAttribute("aria-labelledby", `tab-${k}`);
    panel.style.setProperty("--c", f.luz);
    panel.style.setProperty("--t", f.tinta);
    panel.innerHTML = `
      <div class="aroma-texto">
        <h3 class="aroma-nombre">${esc(f.nombre)}</h3>
        <p class="aroma-frase">${esc(f.frase)}</p>
        <p class="aroma-notas-titulo">Las notas que más se repiten</p>
        <p class="aroma-notas">${notasFrecuentes(k).map((n) => `<span>${esc(n)}</span>`).join("")}</p>
        <button class="btn" data-ver-aroma="${k}">Ver los ${total} ${total === 1 ? "perfume" : "perfumes"}</button>
      </div>
      <div class="aroma-frascos">${muestraFamilia(k, 5).map((p, i) => `<button class="aroma-frasco" data-perfume="${p.id}" style="--i:${i}" aria-label="Ver ${esc(p.nombre)} de ${esc(p.marca)}">
          <span class="aroma-frasco-img">${imagen(p)}</span><span class="aroma-frasco-nombre">${esc(p.nombre)}</span></button>`).join("")}</div>`;
  }
  const listaAromas = $("#aromas-lista");
  listaAromas.addEventListener("click", (e) => { const b = e.target.closest("[data-aroma]"); if (b) mostrarAroma(b.dataset.aroma); });
  listaAromas.addEventListener("pointerover", (e) => { if (e.pointerType !== "mouse") return; const b = e.target.closest("[data-aroma]"); if (b) mostrarAroma(b.dataset.aroma); });
  listaAromas.addEventListener("keydown", (e) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const i = familias.indexOf(aromaActual) + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1);
    const k = familias[(i + familias.length) % familias.length];
    mostrarAroma(k); $(`#tab-${k}`).focus();
  });
  $("#aromas-panel").addEventListener("click", (e) => {
    const frasco = e.target.closest("[data-perfume]");
    if (frasco) return abrirFicha(frasco.dataset.perfume, deFamilia(aromaActual));
    const ver = e.target.closest("[data-ver-aroma]");
    if (!ver) return;
    Object.assign(estado, { genero: "todos", familia: ver.dataset.verAroma, marca: null, origen: null, momento: null, soloFav: false });
    aplicar(); irAlCatalogo();
  });
  mostrarAroma(familias.includes("gourmand") ? "gourmand" : familias[0]);

  /* ---------- Invitación al test: la primera pregunta ya está en la página ---------- */
  const elegirPara = (g) => {
    const enDestacados = destacados.find((p) => p.genero === g && p.imagen);
    return enDestacados || PERFUMES.find((p) => p.genero === g && p.imagen && TONOS[claveImg(p)]);
  };
  const cartas = [["mujer", "Para ella"], ["unisex", "Unisex"], ["hombre", "Para él"]]
    .map(([g, t]) => ({ g, t, p: elegirPara(g) })).filter((c) => c.p);
  $("#invitacion-cartas").innerHTML = cartas.map((c) => `<div class="carta" data-g="${c.g}" style="${varsTono(c.p)}">
      <span class="carta-celda">${imagen(c.p)}</span>
      <span class="carta-para">${c.t}</span>
      <span class="carta-nombre">${esc(c.p.nombre)}</span>
    </div>`).join("");
  const cartaDe = { mujer: "mujer", hombre: "hombre", todos: "unisex" };
  $$("[data-quiz-genero]").forEach((b) => {
    const resaltar = () => ($("#invitacion-cartas").dataset.activo = cartaDe[b.dataset.quizGenero]);
    b.addEventListener("pointerenter", resaltar);
    b.addEventListener("focus", resaltar);
    b.addEventListener("pointerleave", () => delete $("#invitacion-cartas").dataset.activo);
    b.addEventListener("blur", () => delete $("#invitacion-cartas").dataset.activo);
    b.addEventListener("click", () => { respuestas = { genero: b.dataset.quizGenero }; paso = 1; quiz.showModal(); pintarQuiz(); });
  });

  /* ---------- Vistos hace poco ---------- */
  let vistos = leer("perfumes-vistos").filter((id) => PERFUMES.some((p) => p.id === id));
  function pintarVistos() {
    const lista = vistos.map((id) => PERFUMES.find((p) => p.id === id)).filter(Boolean);
    $("#vistos-bloque").hidden = lista.length < 2;
    $("#vistos").innerHTML = lista.map(tarjeta).join("");
  }
  function anotarVisto(id) {
    vistos = [id, ...vistos.filter((x) => x !== id)].slice(0, 10);
    escribir("perfumes-vistos", vistos);
    pintarVistos();
  }
  $("#vistos").addEventListener("click", alClicTarjeta);
  $("#vistos-borrar").addEventListener("click", () => { vistos = []; borrar("perfumes-vistos"); pintarVistos(); });
  pintarVistos();

  /* =========================================================
     CATÁLOGO
     ========================================================= */
  /* ---------- Panel de filtros ---------- */
  const MOMENTOS = { dia: "De día", noche: "De noche" };
  const ORDENES = { destacados: "Destacados", nombre: "Nombre A–Z", marca: "Marca", "precio-asc": "Precio: menor a mayor", "precio-desc": "Precio: mayor a menor" };
  const chip = (attr, valor, activo, contenido, estilo = "") => `<button class="chip" ${attr}="${esc(valor)}" aria-pressed="${activo}" ${estilo}>${contenido}</button>`;
  // cuántos perfumes quedarían si cambias SOLO este filtro
  const cuantosCon = (cambio) => { const antes = { ...estado }; Object.assign(estado, cambio); const n = filtrados().length; Object.assign(estado, antes); return n; };
  function pintarChips() {
    $("#chips-origen").innerHTML = Object.entries(ORIGENES)
      .map(([k, o]) => chip("data-origen", k, estado.origen === k, `${o.nombre} <span class="n">${cuantosCon({ origen: k, marca: null })}</span>`)).join("");
    $("#chips-familia").innerHTML = Object.keys(FAMILIAS)
      .map((k) => [k, cuantosCon({ familia: k })]).filter(([k, n]) => n || estado.familia === k)
      .map(([k, n]) => chip("data-fam", k, estado.familia === k, `<span class="gota"></span>${esc(FAMILIAS[k].nombre)} <span class="n">${n}</span>`, `style="--c:${FAMILIAS[k].luz}"`)).join("");
    $("#chips-momento").innerHTML = Object.entries(MOMENTOS)
      .map(([k, t]) => chip("data-momento", k, estado.momento === k, `${t} <span class="n">${cuantosCon({ momento: k })}</span>`)).join("");
    const marcas = {};
    PERFUMES.filter((p) => enGenero(p, estado.genero) && (!estado.origen || origenDe(p) === estado.origen)).forEach((p) => (marcas[p.marca] = (marcas[p.marca] || 0) + 1));
    $("#chips-marca").innerHTML = Object.entries(marcas).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([m, n]) => chip("data-marca", m, estado.marca === m, `${esc(m)} <span class="n">${n}</span>`)).join("");
    $("#chips-orden").innerHTML = Object.entries(ORDENES).map(([k, t]) => chip("data-orden", k, estado.orden === k, t)).join("");
    const n = filtrados().length;
    $("#pf-ver").textContent = n ? `Ver ${n} ${n === 1 ? "perfume" : "perfumes"}` : "Ningún perfume con estos filtros";
  }
  // tocar un filtro activo lo apaga; tocar otro lo cambia
  const alternar = (clave, valor) => { estado[clave] = estado[clave] === valor ? null : valor; };
  $("#chips-origen").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { alternar("origen", b.dataset.origen); estado.marca = null; aplicar(); } });
  $("#chips-familia").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { alternar("familia", b.dataset.fam); aplicar(); } });
  $("#chips-momento").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { alternar("momento", b.dataset.momento); aplicar(); } });
  $("#chips-marca").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { alternar("marca", b.dataset.marca); aplicar(); } });
  $("#chips-orden").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { estado.orden = b.dataset.orden; $("#ordenar").value = estado.orden; aplicar(); } });
  const panelFiltros = $("#panel-filtros");
  $("#abrir-filtros").addEventListener("click", () => { pintarChips(); panelFiltros.showModal(); });
  $("#pf-ver").addEventListener("click", () => { panelFiltros.close(); irAlCatalogo(); });
  $("#pf-limpiar").addEventListener("click", () => { Object.assign(estado, { familia: null, marca: null, origen: null, momento: null }); aplicar(); });

  // Filtros activos debajo de la barra
  function pintarActivos() {
    const activos = [];
    if (estado.soloFav) activos.push(["soloFav", "Tus favoritos"]);
    if (estado.texto.trim()) activos.push(["texto", `«${estado.texto.trim()}»`]);
    if (estado.origen) activos.push(["origen", ORIGENES[estado.origen].nombre]);
    if (estado.familia) activos.push(["familia", fam(estado.familia).nombre]);
    if (estado.momento) activos.push(["momento", MOMENTOS[estado.momento]]);
    if (estado.marca) activos.push(["marca", estado.marca]);
    $("#activos").hidden = !activos.length;
    $("#activos").innerHTML = activos.map(([k, t]) => `<button class="activo" data-quitar="${k}" aria-label="Quitar filtro ${esc(t)}">${esc(t)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>`).join("")
      + (activos.length > 1 ? `<button class="enlace" data-quitar="todo">Quitar todo</button>` : "");
    const n = ["origen", "familia", "momento", "marca"].filter((k) => estado[k]).length;
    $("#filtros-n").hidden = !n;
    $("#filtros-n").textContent = n;
  }
  $("#activos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-quitar]"); if (!b) return;
    const k = b.dataset.quitar;
    if (k === "todo") { Object.assign(estado, { familia: null, marca: null, origen: null, momento: null, texto: "", soloFav: false }); $("#buscar").value = ""; }
    else if (k === "texto") { estado.texto = ""; $("#buscar").value = ""; }
    else if (k === "soloFav") estado.soloFav = false;
    else estado[k] = null;
    aplicar();
  });

  function filtrados() {
    const q = sinAcentos(estado.texto.trim());
    const lista = PERFUMES.filter((p) => {
      if (!enGenero(p, estado.genero)) return false;
      if (estado.familia && p.familia !== estado.familia) return false;
      if (estado.marca && p.marca !== estado.marca) return false;
      if (estado.origen && origenDe(p) !== estado.origen) return false;
      if (estado.momento && p.momento !== estado.momento && p.momento !== "ambos") return false;
      if (estado.soloFav && !favs.has(p.id)) return false;
      if (q) {
        const notas = Object.values(p.notas || {}).flat().join(" ");
        if (!sinAcentos(`${p.nombre} ${p.marca} ${notas} ${fam(p.familia).nombre}`).includes(q)) return false;
      }
      return true;
    });
    const orden = {
      nombre: (a, b) => a.nombre.localeCompare(b.nombre, "es"),
      marca: (a, b) => a.marca.localeCompare(b.marca, "es") || a.nombre.localeCompare(b.nombre, "es"),
      "precio-asc": (a, b) => (tienePrecio(a) ? a.precio : Infinity) - (tienePrecio(b) ? b.precio : Infinity),
      "precio-desc": (a, b) => (tienePrecio(b) ? b.precio : -1) - (tienePrecio(a) ? a.precio : -1),
    }[estado.orden];
    return orden ? [...lista].sort(orden) : lista;
  }

  const titulos = { todos: "Todo el catálogo", mujer: "Para ella", hombre: "Para él", unisex: "Unisex" };
  function aplicar() {
    const lista = filtrados();
    $("#grid").innerHTML = lista.map(tarjeta).join("");
    document.dispatchEvent(new CustomEvent("catalogo:pintado"));
    $("#vacio").hidden = lista.length > 0;
    let titulo = estado.soloFav ? "Tus favoritos"
      : estado.marca || (estado.familia ? fam(estado.familia).nombre : estado.origen ? (estado.origen === "nicho" ? "Perfumes de nicho" : `Perfumes ${ORIGENES[estado.origen].nombre.toLowerCase()}`) : titulos[estado.genero]);
    if (!estado.soloFav && estado.genero !== "todos" && (estado.marca || estado.familia || estado.origen)) titulo += ` ${generoTxt[estado.genero]}`;
    $("#cat-titulo").textContent = titulo;
    $("#cat-cuenta").textContent = `${lista.length} ${lista.length === 1 ? "perfume" : "perfumes"}`;
    $$(".seg [data-genero]").forEach((b) => b.setAttribute("aria-checked", b.dataset.genero === estado.genero));
    if (panelFiltros.open) pintarChips();
    pintarActivos();
    $$("[data-fav-count]").forEach((el) => (el.textContent = favs.size));
    $$("[data-ver-favoritos]").forEach((b) => b.setAttribute("aria-pressed", estado.soloFav));
  }

  $$(".seg [data-genero]").forEach((b) => b.addEventListener("click", () => { estado.genero = b.dataset.genero; estado.marca = null; aplicar(); }));
  let tBuscar;
  $("#buscar").addEventListener("input", (e) => { clearTimeout(tBuscar); tBuscar = setTimeout(() => { estado.texto = e.target.value; aplicar(); }, 120); });
  $("#ordenar").addEventListener("change", (e) => { estado.orden = e.target.value; aplicar(); });
  $$("#limpiar").forEach((b) => b.addEventListener("click", () => {
    Object.assign(estado, { genero: "todos", familia: null, marca: null, origen: null, texto: "", soloFav: false });
    $("#buscar").value = ""; aplicar();
  }));
  const irAlCatalogo = () => $("#catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  $$("[data-ver-favoritos]").forEach((b) => b.addEventListener("click", () => { estado.soloFav = !estado.soloFav; aplicar(); irAlCatalogo(); }));
  $$("[data-goto]").forEach((b) => b.addEventListener("click", () => {
    Object.assign(estado, { genero: b.dataset.goto, soloFav: false, marca: null, familia: null, origen: null, momento: null });
    aplicar(); irAlCatalogo();
  }));
  $$("[data-ir-catalogo]").forEach((b) => b.addEventListener("click", irAlCatalogo));
  $("#top-buscar").addEventListener("click", () => { irAlCatalogo(); setTimeout(() => $("#buscar").focus({ preventScroll: true }), reduceMotion ? 0 : 600); });
  $("#grid").addEventListener("click", alClicTarjeta);

  /* ---------- Favoritos ---------- */
  function alternarFav(id, boton) {
    favs.has(id) ? favs.delete(id) : favs.add(id);
    guardarFavs();
    $$("[data-fav-count]").forEach((el) => (el.textContent = favs.size));
    const on = favs.has(id);
    $$(`.card-fav[data-fav="${id}"]`).forEach((b) => {
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", `${on ? "Quitar de" : "Guardar en"} favoritos`);
    });
    if (boton?.classList.contains("card-fav") && !reduceMotion) boton.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 360, easing: "ease-out" });
    if (estado.soloFav) aplicar();
    pintarPedir();
  }

  /* ---------- Cabecera: clara sobre la portada de color ---------- */
  const top = $("#top");
  new IntersectionObserver(([e]) => top.classList.toggle("sobre-mundo", e.isIntersecting), { rootMargin: "-30px 0px -94% 0px" }).observe(mundo);

  /* =========================================================
     FICHA
     ========================================================= */
  const ficha = $("#ficha");
  let fichaActual = null, contexto = [];

  function similares(p) {
    const misNotas = new Set(Object.values(p.notas || {}).flat().map(sinAcentos));
    return PERFUMES.filter((x) => x.id !== p.id && x.imagen && enGenero(x, p.genero === "unisex" ? "todos" : p.genero))
      .map((x) => ({ x, puntos: Object.values(x.notas || {}).flat().filter((n) => misNotas.has(sinAcentos(n))).length + (x.familia === p.familia ? 3 : 0) }))
      .sort((a, b) => b.puntos - a.puntos).slice(0, 4).map((r) => r.x);
  }

  function abrirFicha(id, lista) {
    const p = PERFUMES.find((x) => x.id === id);
    if (!p) return;
    fichaActual = p;
    if (lista) contexto = lista.some((x) => x.id === id) ? lista : [p];
    const pos = contexto.findIndex((x) => x.id === id);
    $(".ficha-pasar").hidden = contexto.length < 2;
    $("#ficha-posicion").textContent = `${pos + 1} de ${contexto.length}`;
    ponerHash(`#p-${id}`);
    anotarVisto(id);
    $("#ficha-compartir").classList.remove("hecho");
    $("#ficha-compartir").setAttribute("aria-label", "Compartir este perfume");
    const f = fam(p.familia);
    aplicarTono(ficha, p);
    $("#ficha-img").innerHTML = imagen(p, false);
    const g = $("#ficha-gigante");
    g.textContent = p.nombre;
    g.style.setProperty("--largo", Math.max(p.nombre.length, 5));
    $("#ficha-marca").textContent = p.marca;
    $("#ficha-nombre").textContent = p.nombre;
    $("#ficha-meta").innerHTML = [
      `<span class="pildora" style="--c:${f.luz}"><span class="gota"></span>${esc(f.nombre)}</span>`,
      `<span class="pildora">${esc(mayus(generoTxt[p.genero] || ""))}</span>`,
      p.presentacion ? `<span class="pildora">${esc(p.presentacion.replace(" · ", ", "))}</span>` : "",
    ].join("");
    $("#ficha-desc").textContent = p.descripcion || "";

    const pisos = [
      ["Salida", "Los primeros minutos", p.notas?.salida],
      ["Corazón", "Las primeras horas", p.notas?.corazon],
      ["Fondo", "Lo que queda en tu piel", p.notas?.fondo],
    ].filter(([, , n]) => n && n.length);
    $("#notas").innerHTML = pisos.map(([nom, cuando, n], i) => `<li class="piso" style="--i:${i}">
        <p class="piso-cabeza"><strong>${nom}</strong><span>${cuando}</span></p>
        <p class="piso-notas">${n.map((x) => `<span class="nota">${esc(x)}</span>`).join("")}</p>
      </li>`).join("");

    // Perfil rápido: una palabra clara + 5 puntos (casi todos están entre 3 y 4, la palabra ayuda a diferenciarlos)
    const rasgos = [
      ["Intensidad", p.intensidad, ["Muy suave", "Suave", "Moderada", "Fuerte", "Muy fuerte"]],
      ["Duración", p.duracion, ["Muy corta", "Corta", "Media", "Larga", "Muy larga"]],
      ["Estela", p.estela, ["Muy íntima", "Cerca de la piel", "Moderada", "Se nota al pasar", "Llena el lugar"]],
    ].filter(([, v]) => v);
    $("#perfil").innerHTML =
      rasgos.map(([nom, v, palabras]) => `<div class="rasgo"><dt>${nom}</dt><dd><span class="rasgo-valor">${palabras[v - 1]}</span>
        <span class="puntos" role="img" aria-label="${v} de 5">${[1, 2, 3, 4, 5].map((n) => `<i${n <= v ? ' class="on"' : ""}></i>`).join("")}</span></dd></div>`).join("") +
      (p.momento ? `<div class="rasgo"><dt>Cuándo usarlo</dt><dd><span class="rasgo-valor">${momentoTxt[p.momento]}</span><span class="rasgo-ico">${iconoMomento[p.momento]}</span></dd></div>` : "");

    const sim = similares(p);
    $("#similares-caja").hidden = !sim.length;
    $("#similares").innerHTML = sim.map((x) => `<button class="similar" data-similar="${x.id}" style="${varsTono(x)}"><span class="similar-celda">${imagen(x)}</span><span class="similar-nombre">${esc(x.nombre)}</span><span class="similar-marca">${esc(x.marca)}</span></button>`).join("");

    const precio = $("#ficha-precio");
    precio.textContent = precioTxt(p);
    precio.classList.toggle("consultar", !tienePrecio(p));
    ponerWa($("#ficha-whatsapp"), waPerfume(p));
    $("#ficha-whatsapp-aviso").hidden = numeroWaValido;
    const fb = $("#ficha-fav");
    fb.setAttribute("aria-pressed", favs.has(p.id));
    fb.setAttribute("aria-label", favs.has(p.id) ? "Quitar de favoritos" : "Guardar en favoritos");

    if (!ficha.open) ficha.showModal();
    ficha.scrollTop = 0;
    $(".ficha-info", ficha).scrollTop = 0;
    ficha.classList.remove("abriendo"); void ficha.offsetWidth; ficha.classList.add("abriendo");
  }
  $("#similares").addEventListener("click", (e) => {
    const b = e.target.closest("[data-similar]"); if (!b) return;
    abrirFicha(b.dataset.similar, $$("[data-similar]").map((x) => PERFUMES.find((p) => p.id === x.dataset.similar)));
  });
  const pasarFicha = (paso) => {
    if (contexto.length < 2 || !fichaActual) return;
    const i = contexto.findIndex((x) => x.id === fichaActual.id);
    abrirFicha(contexto[(i + paso + contexto.length) % contexto.length].id);
  };
  $("#ficha-prev").addEventListener("click", () => pasarFicha(-1));
  $("#ficha-next").addEventListener("click", () => pasarFicha(1));
  ficha.addEventListener("keydown", (e) => {
    if (e.target.matches("input, select, textarea")) return;
    if (e.key === "ArrowRight") pasarFicha(1);
    if (e.key === "ArrowLeft") pasarFicha(-1);
  });
  let fx0 = null;
  $("#ficha-mundo").addEventListener("touchstart", (e) => (fx0 = e.touches[0].clientX), { passive: true });
  $("#ficha-mundo").addEventListener("touchend", (e) => {
    if (fx0 == null) return;
    const dx = e.changedTouches[0].clientX - fx0;
    if (Math.abs(dx) > 50) pasarFicha(dx < 0 ? 1 : -1);
    fx0 = null;
  });
  ficha.addEventListener("close", () => { if (location.hash.startsWith("#p-")) ponerHash(location.pathname + location.search); });

  // Compartir: cada perfume tiene su propio enlace (ideal para TikTok e Instagram)
  $("#ficha-compartir").addEventListener("click", async (e) => {
    if (!fichaActual) return;
    const b = e.currentTarget, p = fichaActual;
    const url = `${location.origin}${location.pathname}#p-${p.id}`;
    if (navigator.share) {
      try { await navigator.share({ title: `${p.nombre} de ${p.marca}`, text: `Mira este perfume: ${p.nombre} de ${p.marca}`, url }); } catch {}
      return;
    }
    try { await navigator.clipboard.writeText(url); b.classList.add("hecho"); b.setAttribute("aria-label", "Enlace copiado"); }
    catch { prompt("Copia este enlace:", url); return; }
    setTimeout(() => { b.classList.remove("hecho"); b.setAttribute("aria-label", "Compartir este perfume"); }, 2200);
  });

  // Si alguien llega con el enlace de un perfume, se abre su ficha
  const abrirDesdeEnlace = () => {
    const id = decodeURIComponent(location.hash.replace(/^#p-/, ""));
    if (location.hash.startsWith("#p-") && PERFUMES.some((p) => p.id === id)) abrirFicha(id, PERFUMES);
  };
  addEventListener("hashchange", abrirDesdeEnlace);
  $("#ficha-fav").addEventListener("click", (e) => {
    if (!fichaActual) return;
    alternarFav(fichaActual.id, e.currentTarget);
    const on = favs.has(fichaActual.id);
    e.currentTarget.setAttribute("aria-pressed", on);
    e.currentTarget.setAttribute("aria-label", on ? "Quitar de favoritos" : "Guardar en favoritos");
  });

  $$("dialog").forEach((d) => d.addEventListener("click", (e) => {
    if (e.target.closest("[data-cerrar]")) return d.close();
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    }
  }));

  /* =========================================================
     QUIZ: Encuentra tu aroma
     ========================================================= */
  const quiz = $("#quiz");
  const cuerpoQuiz = $("#quiz-cuerpo");
  const frascoDe = (g) => elegirPara(g);
  const preguntas = [
    { titulo: "¿Para quién es el perfume?", clave: "genero", tipo: "frasco", opciones: [
      { v: "mujer", t: "Para ella", d: "Perfumes de mujer y unisex", p: frascoDe("mujer") },
      { v: "hombre", t: "Para él", d: "Perfumes de hombre y unisex", p: frascoDe("hombre") },
      { v: "todos", t: "Me da igual", d: "Todo el catálogo", p: frascoDe("unisex") } ] },
    { titulo: "¿Qué te gusta oler?", ayuda: "Elige lo que más te atrae, aunque no conozcas el nombre.", clave: "familia", tipo: "aroma", opciones: [
      { v: "gourmand", t: "Algo dulce", d: "Vainilla, caramelo, café" },
      { v: "floral", t: "Flores", d: "Rosa, jazmín, peonía" },
      { v: "frutal", t: "Frutas", d: "Manzana, piña, frutos rojos" },
      { v: "oriental", t: "Ámbar y especias", d: "Oud, azafrán, canela" },
      { v: "amaderado", t: "Maderas", d: "Cedro, sándalo, vetiver" },
      { v: "aromatico", t: "Hierbas", d: "Lavanda, menta, salvia" },
      { v: "citrico", t: "Cítricos", d: "Limón, bergamota, naranja" },
      { v: "acuatico", t: "Frescura", d: "Brisa marina, aire limpio" } ] },
    { titulo: "¿Cuándo lo vas a usar más?", clave: "momento", tipo: "icono", opciones: [
      { v: "dia", t: "De día", d: "Oficina, estudio, salidas al sol" },
      { v: "noche", t: "De noche", d: "Cenas, fiestas, citas" },
      { v: "ambos", t: "Todo el tiempo", d: "Un aroma para todo" } ] },
    { titulo: "¿Qué tan fuerte lo quieres?", clave: "fuerza", tipo: "fuerza", opciones: [
      { v: "2", t: "Suave", d: "Que solo lo sienta quien se acerque" },
      { v: "4", t: "Que se note", d: "Que dejes rastro al pasar" },
      { v: "5", t: "Que deje huella", d: "Que te recuerden cuando te vas" } ] },
  ];
  let respuestas = {}, paso = 0;

  // Familias parecidas: si no es la tuya exacta, también puede gustarte
  const vecinas = { floral: ["frutal"], frutal: ["floral", "gourmand"], gourmand: ["oriental", "frutal"], oriental: ["gourmand", "amaderado"],
    amaderado: ["oriental", "aromatico"], aromatico: ["amaderado", "citrico"], citrico: ["acuatico", "aromatico"], acuatico: ["citrico", "aromatico"] };
  const tituloAroma = { gourmand: "Dulce", floral: "Floral", frutal: "Frutal", oriental: "Ámbar y especias", amaderado: "Amaderado", aromatico: "Herbal", citrico: "Cítrico", acuatico: "Fresco" };
  const tituloMomento = { dia: "para el día", noche: "para la noche", ambos: "para todo momento" };
  const razonFuerza = { 2: "Suave y cercano", 4: "Se nota al pasar", 5: "Deja huella" };

  function puntuar(p, r) {
    let pts = 0;
    const porque = [];
    if (p.familia === r.familia) { pts += 6; porque.push(fam(p.familia).nombre.split(" · ")[0]); }
    else if (vecinas[r.familia]?.includes(p.familia)) pts += 2.5;
    if (r.momento === "ambos") pts += p.momento === "ambos" ? 2 : 1;
    else if (p.momento === r.momento) { pts += 2; porque.push(momentoTxt[p.momento]); }
    else if (p.momento === "ambos") { pts += 1.5; porque.push(momentoTxt.ambos); }
    const meta = Number(r.fuerza), dif = Math.abs((p.intensidad || 3) - meta);
    pts += Math.max(0, 2 - dif);
    if (dif <= 0.5) porque.push(razonFuerza[meta]);
    if (destacados.includes(p)) pts += 0.4;
    return { p, pts, porque };
  }

  function pintarProgreso(fin) {
    $("#quiz-progreso").innerHTML = preguntas.map((_, i) => `<span class="${fin || i < paso ? "lleno" : i === paso ? "actual" : ""}"></span>`).join("");
  }
  const animarCuerpo = () => { cuerpoQuiz.classList.remove("cambia"); void cuerpoQuiz.offsetWidth; cuerpoQuiz.classList.add("cambia"); };

  function opcionHtml(q, o, i) {
    const elegida = respuestas[q.clave] === o.v ? ' aria-pressed="true"' : "";
    let visual = "";
    if (q.tipo === "frasco" && o.p) visual = `<span class="qo-frasco" style="${varsTono(o.p)}">${imagen(o.p)}</span>`;
    if (q.tipo === "aroma") { const f = FAMILIAS[o.v]; visual = `<span class="qo-mancha" style="--c:${f.luz};--t:${f.tinta}"></span>`; }
    if (q.tipo === "icono") visual = `<span class="qo-icono">${iconoMomento[o.v]}</span>`;
    if (q.tipo === "fuerza") visual = `<span class="qo-fuerza" style="--n:${{ 2: 1, 4: 2, 5: 3 }[o.v]}"><i></i><i></i><i></i></span>`;
    return `<button class="quiz-op" data-v="${o.v}"${elegida}>${visual}<span class="qo-txt"><strong>${o.t}</strong><span>${o.d}</span></span><kbd class="qo-tecla" aria-hidden="true">${i + 1}</kbd></button>`;
  }

  function pintarQuiz() {
    const q = preguntas[paso];
    pintarProgreso(false);
    cuerpoQuiz.innerHTML = `
      <p class="quiz-paso">Pregunta ${paso + 1} de ${preguntas.length}</p>
      <h2 class="quiz-titulo" id="quiz-titulo">${q.titulo}</h2>
      ${q.ayuda ? `<p class="quiz-ayuda">${q.ayuda}</p>` : ""}
      <div class="quiz-opciones qo-grupo-${q.tipo}">${q.opciones.map((o, i) => opcionHtml(q, o, i)).join("")}</div>
      ${paso > 0 ? `<button class="enlace quiz-volver" data-quiz-volver>Volver a la pregunta anterior</button>` : ""}`;
    animarCuerpo();
    ($(".quiz-op[aria-pressed]", cuerpoQuiz) || $(".quiz-op", cuerpoQuiz))?.focus();
  }

  let recomendados = [];
  function pintarResultado() {
    const r = respuestas;
    let f = r.familia;
    const enG = PERFUMES.filter((p) => enGenero(p, r.genero) && p.imagen);
    if (!enG.some((p) => p.familia === f)) f = vecinas[f]?.find((k) => enG.some((p) => p.familia === k)) || f;
    const rr = { ...r, familia: f };
    const ranking = enG.map((p) => puntuar(p, rr)).sort((a, b) => b.pts - a.pts);
    recomendados = ranking.slice(0, 3);
    // Lo que se verá en el catálogo con "Ver todos"
    const m = r.momento === "ambos" ? null : r.momento;
    Object.assign(estado, { genero: r.genero, familia: f, momento: m, marca: null, origen: null, texto: "", soloFav: false });
    if (!filtrados().length) estado.momento = null;
    const total = filtrados().length;
    const fa = fam(f);

    pintarProgreso(true);
    cuerpoQuiz.innerHTML = `
      <div class="quiz-resultado" style="--c:${fa.luz};--t:${fa.tinta}">
        <p class="quiz-paso">Tu aroma ideal</p>
        <h2 class="quiz-titulo" id="quiz-titulo">${tituloAroma[f] || fa.nombre} ${tituloMomento[r.momento]}</h2>
        <p class="res-frase">${esc(fa.frase)}. Estos son los que mejor encajan contigo:</p>
        <ol class="res-lista">${recomendados.map(({ p, porque }, i) => `
          <li><button class="res-item" data-res="${p.id}" style="${varsTono(p)};--i:${i}">
            <span class="res-celda">${i === 0 ? `<span class="res-top">El más afín</span>` : ""}${imagen(p)}</span>
            <span class="res-txt">
              <span class="res-marca">${esc(p.marca)}</span>
              <span class="res-nombre">${esc(p.nombre)}</span>
              <span class="res-porque">${porque.map((x) => `<span>${esc(x)}</span>`).join("")}</span>
            </span>
          </button></li>`).join("")}
        </ol>
        <div class="res-acciones">
          <button class="btn" data-res-ver>Ver los ${total} que encajan</button>
          <button class="enlace" data-res-repetir>Repetir el test</button>
        </div>
      </div>`;
    animarCuerpo();
    $(".res-item", cuerpoQuiz)?.focus();
  }

  const elegirOpcion = (b) => {
    respuestas[preguntas[paso].clave] = b.dataset.v;
    $$(".quiz-op", cuerpoQuiz).forEach((x) => x.removeAttribute("aria-pressed"));
    b.setAttribute("aria-pressed", "true");
    setTimeout(() => (++paso < preguntas.length ? pintarQuiz() : pintarResultado()), reduceMotion ? 0 : 220);
  };
  cuerpoQuiz.addEventListener("click", (e) => {
    const op = e.target.closest(".quiz-op");
    if (op) return elegirOpcion(op);
    if (e.target.closest("[data-quiz-volver]")) { if (paso > 0) { paso--; pintarQuiz(); } return; }
    const item = e.target.closest("[data-res]");
    if (item) return abrirFicha(item.dataset.res, recomendados.map((x) => x.p));
    if (e.target.closest("[data-res-ver]")) { quiz.close(); $("#buscar").value = ""; aplicar(); irAlCatalogo(); return; }
    if (e.target.closest("[data-res-repetir]")) { respuestas = {}; paso = 0; pintarQuiz(); }
  });
  // Atajos: 1, 2, 3… eligen una opción
  quiz.addEventListener("keydown", (e) => {
    if (!/^[1-9]$/.test(e.key) || paso >= preguntas.length || !$(".quiz-op", cuerpoQuiz)) return;
    const b = $$(".quiz-op", cuerpoQuiz)[Number(e.key) - 1];
    if (b) elegirOpcion(b);
  });
  $$("[data-abrir-quiz]").forEach((b) => b.addEventListener("click", () => { respuestas = {}; paso = 0; quiz.showModal(); pintarQuiz(); }));

  /* =========================================================
     CÓMO PEDIR
     ========================================================= */
  $$("[data-tienda-inicial]").forEach((el) => (el.textContent = TIENDA.nombre.trim().charAt(0).toUpperCase()));
  function pintarPedir() {
    const lista = [...favs].map((id) => PERFUMES.find((p) => p.id === id)).filter(Boolean);
    const ejemplo = lista[0] || destacados[0] || PERFUMES[0];
    // vista previa del chat con un perfume real (tu primer favorito, o uno destacado)
    $("#chat-producto").innerHTML = `<span class="chat-foto" style="${varsTono(ejemplo)}">${imagen(ejemplo)}</span><span><strong>${lista.length > 1 ? `${esc(ejemplo.nombre)} y ${lista.length - 1} más` : esc(ejemplo.nombre)}</strong><span>${lista.length > 1 ? "Tus favoritos" : esc(ejemplo.marca)}</span></span>`;
    $("#chat-mensaje").textContent = lista.length > 1
      ? `Hola ${TIENDA.nombre}, me interesan estos perfumes: ${lista.map((p) => p.nombre).join(", ")}. ¿Me confirman precios y disponibilidad?`
      : `Hola ${TIENDA.nombre}, me interesa el perfume ${ejemplo.nombre} de ${ejemplo.marca}. ¿Me confirman el precio y la disponibilidad?`;

    const caja = $("#pedir-favs");
    if (!lista.length) {
      caja.innerHTML = `<p class="pedir-favs-txt">¿Te gustan varios? Guárdalos con el ${corazon} y pídelos todos juntos en un solo mensaje.</p>
        <div class="pedir-botones"><button class="btn" data-ir-catalogo>Buscar mi perfume</button><button class="enlace" data-abrir-quiz>Hacer el test de aroma</button></div>`;
    } else {
      const n = lista.length;
      const wa = waLink(`Hola ${TIENDA.nombre}, me interesan estos perfumes:\n${lista.map((p) => `• ${p.nombre} de ${p.marca}`).join("\n")}\n¿Me confirman precios y disponibilidad?`);
      caja.innerHTML = `<p class="pedir-favs-txt"><strong>Tienes ${n} ${n === 1 ? "favorito guardado" : "favoritos guardados"}.</strong> ${n === 1 ? "Pídelo" : "Pídelos todos juntos"} en un solo mensaje.</p>
        <div class="pedir-minis">${lista.slice(0, 6).map((p) => `<button class="pedir-mini" data-perfume="${p.id}" style="${varsTono(p)}" title="${esc(p.nombre)}" aria-label="Ver ${esc(p.nombre)}">${imagen(p)}</button>`).join("")}${n > 6 ? `<span class="pedir-mas">+${n - 6}</span>` : ""}</div>
        <div class="pedir-botones">
          ${wa ? `<a class="btn btn-pedir" href="${esc(wa)}" target="_blank" rel="noopener">${n === 1 ? "Pedir mi favorito" : `Pedir mis ${n} favoritos`} por WhatsApp</a>`
               : `<button class="btn" data-ver-favoritos-pedir>Ver mis favoritos</button>`}
        </div>
        ${wa ? "" : `<p class="pedir-nota">Pronto podrás enviarlos directo por WhatsApp desde aquí.</p>`}`;
    }
  }
  $("#pedir-favs").addEventListener("click", (e) => {
    const mini = e.target.closest("[data-perfume]");
    if (mini) return abrirFicha(mini.dataset.perfume, [...favs].map((id) => PERFUMES.find((p) => p.id === id)).filter(Boolean));
    if (e.target.closest("[data-ir-catalogo]")) return irAlCatalogo();
    if (e.target.closest("[data-abrir-quiz]")) { respuestas = {}; paso = 0; quiz.showModal(); pintarQuiz(); return; }
    if (e.target.closest("[data-ver-favoritos-pedir]")) { estado.soloFav = true; aplicar(); irAlCatalogo(); }
  });
  // Al pasar por un paso se resalta su parte en el chat
  const chat = $("#chat");
  $$(".pedir-paso").forEach((li) => {
    const on = () => { chat.dataset.paso = li.dataset.paso; $$(".pedir-paso").forEach((x) => x.classList.toggle("encendido", x === li)); };
    const off = () => { delete chat.dataset.paso; li.classList.remove("encendido"); };
    li.addEventListener("pointerenter", on); li.addEventListener("focus", on);
    li.addEventListener("pointerleave", off); li.addEventListener("blur", off);
  });
  // La conversación se "escribe" una sola vez, cuando la ves
  if (!reduceMotion && "IntersectionObserver" in window) {
    chat.classList.add("anima");
    const io = new IntersectionObserver((ents) => {
      if (ents.some((x) => x.isIntersecting)) { chat.classList.add("visto"); io.disconnect(); }
    }, { threshold: 0.45 });
    io.observe(chat);
  }
  $("#ayuda-lista").innerHTML = (TIENDA.ayuda || []).map(([q, r]) => `<details class="ayuda"><summary>${esc(q)}<span class="ayuda-signo" aria-hidden="true"></span></summary><p>${esc(r)}</p></details>`).join("");
  $(".pedir-ayuda").hidden = !(TIENDA.ayuda || []).length;
  pintarPedir();

  /* ---------- Inicio ---------- */
  aplicar();
  abrirDesdeEnlace();
})();
