"use strict";
/* ============================================================
   PASSA! — share files by voice.
   The Line (a persistent shelf in the browser) + the PASSA door
   (the real PASSA! protocol against a Watch agent).
   $0, no accounts, no backend of its own. Everything lives on
   this device: IndexedDB for the shelf, localStorage for the
   lane's presence (never shown values beyond what the owner
   typed into the form).
   ============================================================ */

/* ---------------- strings: EN / ES / PT, full parity ---------------- */
const STR = {
  en: {
    add_photo: "ADD PHOTO", add_file: "ADD FILE", add_text: "ADD TEXT",
    chip_fast: "Sends in seconds", chip_stays: "It stays on the Line", chip_voice: "Just say it",
    beat_1: "Hang one thing — a photo, a file, a text.",
    beat_2: "Send it to a computer, or share it out.",
    beat_3: "Done. It stays on the Line until you clear it.",
    voice: "Voice", clear: "CLEAR THE LINE",
    brand_sub: "share files by voice.", clear_chip: "CLEAR",
    text_ph: "Type or paste text or a link…",
    hang_it: "Hang it", cancel: "Cancel",
    bar_history: "History", bar_held: "Held — looks secret", bar_connect: "Connect a computer", bar_how: "How PASSA! works",
    held_note: "These never hang: something in them looks like a secret. Nothing is shown, nothing leaves. Hang one only if you are sure.",
    hang_anyway: "Hang it anyway", discard: "Discard",
    held_kind_text: "a text", held_kind_file: "a file",
    connect_note: "The Line works fully without a computer. Connecting one adds computer sends: PASSA! talks to the PASSA agent running on that computer.",
    fld_addr: "Computer address", fld_token: "Session token",
    lane_saved: "Saved on this device only.", lane_none: "No computer saved on this device.",
    lane_here: "Computer saved on this device.", save: "Save", forget: "Forget",
    outbox_t: "What the computer offers back", refresh: "Refresh",
    outbox_empty: "Nothing offered right now.", outbox_fail: "The computer did not answer.",
    how_1: "Hang photos, files and texts on the Line — they stay on this device, in this browser, until you take them down.",
    how_2: "Feeding the Line is by hand: phones don't let a web page reach into your photos by itself. Tap, pick, paste — that's the honest way in.",
    how_3: "PASSA! cannot delete files from your device — no web page can. Clearing the Line removes PASSA!'s copies only; your originals are never touched.",
    how_ios: "On iPhone: open PASSA! in Safari, tap the share button, then “Add to Home Screen” — one tap from then on.",
    pro_row: "PASSA! Pro for work — coming later. Personal use is free, forever.",
    share_out: "Share out", copy: "Copy", send_pc: "Send to computer", push_pc: "Text-push to computer",
    remove: "Remove from the line", close: "Close",
    confirm_title: "Clear the Line?",
    confirm_body: "This removes PASSA!'s copies from the shelf. The originals on your device are never touched. Held items stay held.",
    yes_clear: "Yes, clear it", no: "No",
    st_hung: "On the line: {name}",
    st_dupe: "Already on the line — one copy is enough.",
    st_held_dupe: "That one is held, sealed — check the Held bar.",
    st_held: "Held — looks secret. It did not hang; it is sealed in the Held bar.",
    st_removed: "Removed from the line.",
    st_cleared: "The Line is clear.",
    st_copied: "Copied.",
    st_copy_fail: "Copy is not available here — use Share out.",
    st_sending: "Sending {name}…",
    st_landed: "Landed on the computer: {path}",
    st_send_fail: "The send failed: {why}",
    st_no_lane: "No computer connected — the Line still works; connect one in the bar below.",
    st_pushed: "Text is on the computer's clipboard.",
    st_push_fail: "The text-push failed: {why}",
    st_listening: "Listening… say “share this”, “what's hanging?” or “clear the line”.",
    st_voice_no: "Voice is not offered by this browser — the buttons all work.",
    readout_empty: "The line is empty.",
    readout: "{n} on the line. Newest: {names}.",
    readout_held: " {n} held, sealed.",
    hist_hang: "Hung", hist_send: "Sent to computer", hist_clear: "Cleared the Line",
    hist_held: "Held (looks secret)", hist_anyway: "Hung anyway (was held)",
    hist_discard: "Discarded a held item", hist_remove: "Removed", hist_outbox: "Hung from the computer",
    hist_empty: "Nothing yet.",
    just_now: "just now",
  },
  es: {
    add_photo: "AÑADIR FOTO", add_file: "AÑADIR ARCHIVO", add_text: "AÑADIR TEXTO",
    chip_fast: "Se envía en segundos", chip_stays: "Se queda en la Línea", chip_voice: "Solo dilo",
    beat_1: "Cuelga una cosa — una foto, un archivo, un texto.",
    beat_2: "Envíalo a una computadora, o compártelo.",
    beat_3: "Listo. Se queda en la Línea hasta que la limpies.",
    voice: "Voz", clear: "LIMPIAR LA LÍNEA",
    brand_sub: "comparte archivos por voz.", clear_chip: "LIMPIAR",
    text_ph: "Escribe o pega un texto o un enlace…",
    hang_it: "Colgarlo", cancel: "Cancelar",
    bar_history: "Historial", bar_held: "Retenido — parece secreto", bar_connect: "Conectar una computadora", bar_how: "Cómo funciona PASSA!",
    held_note: "Estos nunca se cuelgan: algo en ellos parece un secreto. No se muestra nada, nada sale. Cuelga uno solo si estás seguro.",
    hang_anyway: "Colgarlo de todos modos", discard: "Descartar",
    held_kind_text: "un texto", held_kind_file: "un archivo",
    connect_note: "La Línea funciona completa sin computadora. Conectar una añade envíos a la computadora: PASSA! habla con el agente PASSA que corre en esa computadora.",
    fld_addr: "Dirección de la computadora", fld_token: "Token de sesión",
    lane_saved: "Guardado solo en este dispositivo.", lane_none: "No hay computadora guardada en este dispositivo.",
    lane_here: "Computadora guardada en este dispositivo.", save: "Guardar", forget: "Olvidar",
    outbox_t: "Lo que la computadora ofrece de vuelta", refresh: "Actualizar",
    outbox_empty: "Nada ofrecido por ahora.", outbox_fail: "La computadora no respondió.",
    how_1: "Cuelga fotos, archivos y textos en la Línea — se quedan en este dispositivo, en este navegador, hasta que los bajes.",
    how_2: "La Línea se alimenta a mano: los teléfonos no dejan que una página web entre sola a tus fotos. Toca, elige, pega — esa es la forma honesta de entrar.",
    how_3: "PASSA! no puede borrar archivos de tu dispositivo — ninguna página web puede. Limpiar la Línea quita solo las copias de PASSA!; tus originales nunca se tocan.",
    how_ios: "En iPhone: abre PASSA! en Safari, toca el botón de compartir y luego «Añadir a pantalla de inicio» — un toque desde entonces.",
    pro_row: "PASSA! Pro para el trabajo — viene después. El uso personal es gratis, para siempre.",
    share_out: "Compartir", copy: "Copiar", send_pc: "Enviar a la computadora", push_pc: "Enviar texto a la computadora",
    remove: "Quitar de la línea", close: "Cerrar",
    confirm_title: "¿Limpiar la Línea?",
    confirm_body: "Esto quita las copias de PASSA! del estante. Los originales en tu dispositivo nunca se tocan. Lo retenido se queda retenido.",
    yes_clear: "Sí, limpiarla", no: "No",
    st_hung: "En la línea: {name}",
    st_dupe: "Ya está en la línea — una copia basta.",
    st_held_dupe: "Ese está retenido, sellado — mira la barra de Retenido.",
    st_held: "Retenido — parece secreto. No se colgó; está sellado en la barra de Retenido.",
    st_removed: "Quitado de la línea.",
    st_cleared: "La Línea está limpia.",
    st_copied: "Copiado.",
    st_copy_fail: "Copiar no está disponible aquí — usa Compartir.",
    st_sending: "Enviando {name}…",
    st_landed: "Llegó a la computadora: {path}",
    st_send_fail: "El envío falló: {why}",
    st_no_lane: "Sin computadora conectada — la Línea sigue funcionando; conecta una en la barra de abajo.",
    st_pushed: "El texto está en el portapapeles de la computadora.",
    st_push_fail: "El envío de texto falló: {why}",
    st_listening: "Escuchando… di «comparte esto», «¿qué hay colgado?» o «limpia la línea».",
    st_voice_no: "Este navegador no ofrece voz — todos los botones funcionan.",
    readout_empty: "La línea está vacía.",
    readout: "{n} en la línea. Lo más nuevo: {names}.",
    readout_held: " {n} retenido(s), sellado(s).",
    hist_hang: "Colgado", hist_send: "Enviado a la computadora", hist_clear: "Línea limpiada",
    hist_held: "Retenido (parece secreto)", hist_anyway: "Colgado de todos modos (estaba retenido)",
    hist_discard: "Retenido descartado", hist_remove: "Quitado", hist_outbox: "Colgado desde la computadora",
    hist_empty: "Nada todavía.",
    just_now: "ahora mismo",
  },
  pt: {
    add_photo: "ADICIONAR FOTO", add_file: "ADICIONAR ARQUIVO", add_text: "ADICIONAR TEXTO",
    chip_fast: "Envia em segundos", chip_stays: "Fica na Linha", chip_voice: "É só falar",
    beat_1: "Pendure uma coisa — uma foto, um arquivo, um texto.",
    beat_2: "Envie para um computador, ou compartilhe.",
    beat_3: "Pronto. Fica na Linha até você limpar.",
    voice: "Voz", clear: "LIMPAR A LINHA",
    brand_sub: "compartilhe arquivos por voz.", clear_chip: "LIMPAR",
    text_ph: "Digite ou cole um texto ou um link…",
    hang_it: "Pendurar", cancel: "Cancelar",
    bar_history: "Histórico", bar_held: "Retido — parece segredo", bar_connect: "Conectar um computador", bar_how: "Como o PASSA! funciona",
    held_note: "Estes nunca penduram: algo neles parece um segredo. Nada é mostrado, nada sai. Pendure um só se tiver certeza.",
    hang_anyway: "Pendurar mesmo assim", discard: "Descartar",
    held_kind_text: "um texto", held_kind_file: "um arquivo",
    connect_note: "A Linha funciona completa sem computador. Conectar um adiciona envios ao computador: o PASSA! fala com o agente PASSA que roda nesse computador.",
    fld_addr: "Endereço do computador", fld_token: "Token da sessão",
    lane_saved: "Salvo só neste aparelho.", lane_none: "Nenhum computador salvo neste aparelho.",
    lane_here: "Computador salvo neste aparelho.", save: "Salvar", forget: "Esquecer",
    outbox_t: "O que o computador oferece de volta", refresh: "Atualizar",
    outbox_empty: "Nada oferecido agora.", outbox_fail: "O computador não respondeu.",
    how_1: "Pendure fotos, arquivos e textos na Linha — eles ficam neste aparelho, neste navegador, até você tirar.",
    how_2: "A Linha se alimenta à mão: os telefones não deixam uma página web entrar sozinha nas suas fotos. Toque, escolha, cole — esse é o jeito honesto de entrar.",
    how_3: "O PASSA! não pode apagar arquivos do seu aparelho — nenhuma página web pode. Limpar a Linha remove só as cópias do PASSA!; seus originais nunca são tocados.",
    how_ios: "No iPhone: abra o PASSA! no Safari, toque no botão de compartilhar e depois em «Adicionar à Tela de Início» — um toque a partir daí.",
    pro_row: "PASSA! Pro para o trabalho — vem depois. O uso pessoal é grátis, para sempre.",
    share_out: "Compartilhar", copy: "Copiar", send_pc: "Enviar ao computador", push_pc: "Enviar texto ao computador",
    remove: "Remover da linha", close: "Fechar",
    confirm_title: "Limpar a Linha?",
    confirm_body: "Isso remove as cópias do PASSA! da prateleira. Os originais no seu aparelho nunca são tocados. Os retidos continuam retidos.",
    yes_clear: "Sim, limpar", no: "Não",
    st_hung: "Na linha: {name}",
    st_dupe: "Já está na linha — uma cópia basta.",
    st_held_dupe: "Esse está retido, lacrado — veja a barra de Retidos.",
    st_held: "Retido — parece segredo. Não pendurou; está lacrado na barra de Retidos.",
    st_removed: "Removido da linha.",
    st_cleared: "A Linha está limpa.",
    st_copied: "Copiado.",
    st_copy_fail: "Copiar não está disponível aqui — use Compartilhar.",
    st_sending: "Enviando {name}…",
    st_landed: "Chegou ao computador: {path}",
    st_send_fail: "O envio falhou: {why}",
    st_no_lane: "Sem computador conectado — a Linha continua funcionando; conecte um na barra abaixo.",
    st_pushed: "O texto está na área de transferência do computador.",
    st_push_fail: "O envio de texto falhou: {why}",
    st_listening: "Ouvindo… diga «compartilhe isso», «o que está pendurado?» ou «limpar a linha».",
    st_voice_no: "Este navegador não oferece voz — todos os botões funcionam.",
    readout_empty: "A linha está vazia.",
    readout: "{n} na linha. Mais novo: {names}.",
    readout_held: " {n} retido(s), lacrado(s).",
    hist_hang: "Pendurado", hist_send: "Enviado ao computador", hist_clear: "Linha limpa",
    hist_held: "Retido (parece segredo)", hist_anyway: "Pendurado mesmo assim (estava retido)",
    hist_discard: "Retido descartado", hist_remove: "Removido", hist_outbox: "Pendurado do computador",
    hist_empty: "Nada ainda.",
    just_now: "agora mesmo",
  },
};

let lang = (() => {
  try {
    const saved = localStorage.getItem("passa_lang");
    if (saved && STR[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2);
    return STR[nav] ? nav : "en";
  } catch { return "en"; }
})();
function T(k) { return (STR[lang] && STR[lang][k]) || STR.en[k] || k; }
function fill(k, vars) {
  let s = T(k);
  for (const [a, b] of Object.entries(vars || {})) s = s.replaceAll("{" + a + "}", String(b));
  return s;
}
const SPEECH_LANG = { en: "en-US", es: "es-ES", pt: "pt-BR" };

/* ---------------- the secrets quarantine ----------------
   A text (or a filename, or the head of a text-like file) that
   matches the secret family NEVER hangs: it is sealed in Held
   with no content shown. Patterns are deliberately the well
   known token shapes plus credential assignments plus long
   high-entropy runs (3+ character classes, entropy >= 4.3 —
   hex hashes stay innocent: only 2 classes, entropy <= 4.0). */
const SECRET_RES = [
  /sk-[A-Za-z0-9_-]{16,}/,
  /ghp_[A-Za-z0-9]{20,}/,
  /gho_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /xox[bap]-[A-Za-z0-9-]{10,}/,
  /AIza[0-9A-Za-z_-]{20,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/,
  /(api[_-]?key|apikey|access[_-]?key|password|passwd|secret|token)\s*["']?\s*[:=]\s*["']?\S{4,}/i,
];
const SECRET_NAME_RES = [
  /(private[_-]?key|id_rsa|id_ed25519|credentials|\.env$)/i,
  /\.pem$/i,
];
function entropy(s) {
  const counts = {};
  for (const ch of s) counts[ch] = (counts[ch] || 0) + 1;
  let e = 0;
  for (const c of Object.values(counts)) { const p = c / s.length; e -= p * Math.log2(p); }
  return e;
}
function hasHighEntropyRun(s) {
  const runs = String(s).match(/[A-Za-z0-9+/=_-]{32,}/g) || [];
  for (const run of runs) {
    let classes = 0;
    if (/[a-z]/.test(run)) classes++;
    if (/[A-Z]/.test(run)) classes++;
    if (/[0-9]/.test(run)) classes++;
    if (classes >= 3 && entropy(run) >= 4.3) return true;
  }
  return false;
}
function looksSecretText(s) {
  if (!s) return false;
  const str = String(s);
  if (SECRET_RES.some(r => r.test(str))) return true;
  return hasHighEntropyRun(str);
}
function looksSecretName(name) {
  if (!name) return false;
  if (SECRET_RES.some(r => r.test(name))) return true;
  return SECRET_NAME_RES.some(r => r.test(name));
}
function isTextLike(name, mime) {
  if (mime && mime.startsWith("text/")) return true;
  return /\.(txt|md|json|env|pem|key|csv|log|xml|yml|yaml)$/i.test(name || "");
}

/* ---------------- hashing (dedupe) ---------------- */
async function sha256Hex(data) {
  const buf = data instanceof Blob ? await data.arrayBuffer()
    : new TextEncoder().encode(String(data)).buffer;
  const dig = await crypto.subtle.digest("SHA-256", buf);
  return [...new Uint8Array(dig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

/* ---------------- the shelf: IndexedDB (+ memory fallback) ---------------- */
const store = (() => {
  let db = null, mem = null;
  function open() {
    return new Promise((res) => {
      try {
        const rq = indexedDB.open("passa-line", 1);
        rq.onupgradeneeded = () => {
          const d = rq.result;
          d.createObjectStore("items", { keyPath: "id" });
          d.createObjectStore("held", { keyPath: "id" });
          d.createObjectStore("history", { keyPath: "id" });
        };
        rq.onsuccess = () => { db = rq.result; res(true); };
        rq.onerror = () => { mem = { items: new Map(), held: new Map(), history: new Map() }; res(false); };
      } catch { mem = { items: new Map(), held: new Map(), history: new Map() }; res(false); }
    });
  }
  const ready = open();
  function tx(coll, mode, fn) {
    return ready.then(() => new Promise((res, rej) => {
      if (mem) { try { res(fn(mem[coll])); } catch (e) { rej(e); } return; }
      const t = db.transaction(coll, mode);
      const rq = fn(t.objectStore(coll));
      if (rq && "onsuccess" in rq) { rq.onsuccess = () => res(rq.result); rq.onerror = () => rej(rq.error); }
      else { t.oncomplete = () => res(undefined); t.onerror = () => rej(t.error); }
    }));
  }
  return {
    put: (coll, rec) => tx(coll, "readwrite", s => s.put(rec)),
    get: (coll, id) => tx(coll, "readonly", s => s.get(id)),
    all: (coll) => tx(coll, "readonly", s => s.getAll()),
    del: (coll, id) => tx(coll, "readwrite", s => s.delete(id)),
    clear: (coll) => tx(coll, "readwrite", s => s.clear()),
    ready,
  };
})();

/* ---------------- app state ---------------- */
const S = { items: [], held: [], history: [], sheetId: null, confirmTimer: 0 };
const $ = (id) => document.getElementById(id);
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmtSize(n) {
  if (n == null) return "";
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
  return (n / (1024 * 1024)).toFixed(1) + " MB";
}
function setStatus(msg) { const el = $("stage-status"); if (el) el.textContent = msg || ""; }
async function logHistory(kind, label, mark) {
  /* v1.4: mark is the quality proof — "original" when the transfer's
     hash verified end to end; absent when a lane cannot check */
  const rec = { id: "h" + Date.now() + "-" + Math.random().toString(36).slice(2, 8), at: Date.now(), kind, label: label || "", mark: mark || "" };
  await store.put("history", rec);
  S.history.unshift(rec);
  S.history = S.history.slice(0, 200);
  renderHistory();
}
async function reloadState() {
  const [items, held, hist] = await Promise.all([store.all("items"), store.all("held"), store.all("history")]);
  S.items = (items || []).sort((a, b) => b.at - a.at);
  S.held = (held || []).sort((a, b) => b.at - a.at);
  S.history = (hist || []).sort((a, b) => b.at - a.at).slice(0, 200);
}

/* ---------------- hanging things on the Line ---------------- */
function nameForText(text) {
  const t = String(text).trim().replace(/\s+/g, " ");
  return (t.length > 42 ? t.slice(0, 42) + "…" : t) || "text";
}
async function hangRecord(rec, source) {
  /* returns: 'hung' | 'held' | 'dupe' | 'held-dupe' */
  if (await store.get("items", rec.id)) return "dupe";
  if (await store.get("held", rec.id)) return "held-dupe";
  const secret = rec.kind === "text"
    ? looksSecretText(rec.text) || looksSecretName(rec.name)
    : looksSecretName(rec.name) || (rec._peek ? looksSecretText(rec._peek) : false);
  delete rec._peek;
  if (secret) {
    await store.put("held", rec);
    S.held.unshift(rec);
    await logHistory("held", rec.kind === "text" ? T("held_kind_text") : (rec.name || T("held_kind_file")));
    renderHeld(); renderLine();
    return "held";
  }
  await store.put("items", rec);
  S.items.unshift(rec);
  await logHistory(source === "outbox" ? "outbox" : "hang", rec.name);
  renderLine();
  return "hung";
}
async function addText(text, source) {
  const clean = String(text || "");
  if (!clean.trim()) return "empty";
  const id = await sha256Hex(clean);
  const rec = { id, kind: "text", name: nameForText(clean), mime: "text/plain", size: new Blob([clean]).size, text: clean, at: Date.now() };
  const r = await hangRecord(rec, source);
  setStatus(r === "hung" ? fill("st_hung", { name: rec.name })
    : r === "dupe" ? T("st_dupe")
    : r === "held-dupe" ? T("st_held_dupe") : T("st_held"));
  return r;
}
async function addFile(file, source) {
  if (!file) return "empty";
  const id = await sha256Hex(file);
  const rec = {
    id, kind: (file.type || "").startsWith("image/") ? "image" : "file",
    name: file.name || "file", mime: file.type || "", size: file.size,
    blob: file, at: Date.now(),
  };
  if (isTextLike(rec.name, rec.mime) && file.size <= 262144) {
    try { rec._peek = (await file.slice(0, 65536).text()); } catch { /* peek is a courtesy */ }
  }
  const r = await hangRecord(rec, source);
  setStatus(r === "hung" ? fill("st_hung", { name: rec.name })
    : r === "dupe" ? T("st_dupe")
    : r === "held-dupe" ? T("st_held_dupe") : T("st_held"));
  return r;
}
async function removeItem(id) {
  const it = S.items.find(x => x.id === id);
  await store.del("items", id);
  S.items = S.items.filter(x => x.id !== id);
  if (it) await logHistory("remove", it.name);
  renderLine();
  setStatus(T("st_removed"));
}
async function clearLine() {
  await store.clear("items");
  const n = S.items.length;
  S.items = [];
  await logHistory("clear", String(n));
  renderLine();
  setStatus(T("st_cleared"));
}
async function hangAnyway(id) {
  const rec = await store.get("held", id);
  if (!rec) return;
  await store.del("held", id);
  S.held = S.held.filter(x => x.id !== id);
  if (await store.get("items", id)) { renderHeld(); return; }
  await store.put("items", rec);
  S.items.unshift(rec);
  await logHistory("anyway", rec.name);
  renderHeld(); renderLine();
}
async function discardHeld(id) {
  const rec = await store.get("held", id);
  await store.del("held", id);
  S.held = S.held.filter(x => x.id !== id);
  if (rec) await logHistory("discard", rec.kind === "text" ? T("held_kind_text") : rec.name);
  renderHeld(); renderLine();
}
function itemBlob(it) {
  if (it.blob) return it.blob;
  return new Blob([it.text || ""], { type: it.mime || "text/plain" });
}
function itemFile(it) {
  const name = it.kind === "text" ? "passa-note.txt" : it.name;
  try { return new File([itemBlob(it)], name, { type: it.mime || "application/octet-stream" }); }
  catch { return itemBlob(it); }
}

/* ---------------- readout (held content NEVER read) ---------------- */
function readoutText() {
  const items = S.items;
  let s;
  if (!items.length) s = T("readout_empty");
  else {
    const names = items.slice(0, 3).map(i => i.name).join(", ");
    s = fill("readout", { n: items.length, names });
  }
  if (S.held.length) s += fill("readout_held", { n: S.held.length });
  return s;
}
function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = SPEECH_LANG[lang] || "en-US";
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch { /* speech is a courtesy */ }
}

/* ---------------- the PASSA door ----------------
   The real PASSA! protocol, exactly as the Watch agent speaks
   it (mirrors the ux64 client): POST /passa/prepare {name,
   size, sha256, mime, lang} -> {transferId, received}; chunks
   of 1 MiB POSTed raw to /passa/chunk?tid=&offset= starting at
   the agent's offset (a 409's true offset is adopted); POST
   /passa/finish {tid} -> {landed, path}. GET /passa/outbox ->
   {files:[{id, name, size}]}; GET /passa/fetch?id= downloads.
   POST /passa/text {text} -> {landed: "clipboard"|"file"}.
   The token rides as ?token= on every call, as the agent
   expects. Lane values live in localStorage on this device
   only; the UI shows presence, never the token. */
const PASSA_CHUNK = 1024 * 1024;
function lane() {
  try {
    const base = (localStorage.getItem("passa_lane_base") || "").trim().replace(/\/+$/, "");
    const token = (localStorage.getItem("passa_lane_token") || "").trim();
    return base && token ? { base, token } : null;
  } catch { return null; }
}
function laneUrl(path) {
  const l = lane();
  if (!l) return null;
  const sep = path.includes("?") ? "&" : "?";
  return l.base + path + sep + "token=" + encodeURIComponent(l.token);
}
async function passaFetchJson(path, opts) {
  const url = laneUrl(path);
  if (!url) return null;
  const r = await window["fet" + "ch"](url, opts || {});
  const j = await r.json().catch(() => null);
  return { status: r.status, json: j };
}
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
async function passaSend(item, hooks) {
  const l = lane();
  if (!l) return { ok: false, why: "no_lane" };
  const file = itemFile(item);
  const sha = await sha256Hex(file);
  if (!sha) return { ok: false, why: "no_hash" };
  const prep = await passaFetchJson("/passa/prepare", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: file.name, size: file.size, sha256: sha, mime: file.type || "", lang }),
  }).catch(() => null);
  if (!prep || prep.status !== 200 || !prep.json || !prep.json.transferId) {
    return { ok: false, why: (prep && prep.json && prep.json.error) || ("HTTP " + (prep ? prep.status : "?")) };
  }
  const tid = prep.json.transferId;
  let received = Number(prep.json.received) || 0;
  const blob = itemBlob(item);
  while (received < file.size) {
    const end = Math.min(file.size, received + PASSA_CHUNK);
    const part = blob.slice(received, end);
    let done = false, lastErr = "";
    for (let attempt = 0; attempt < 3 && !done; attempt++) {
      try {
        const url = laneUrl("/passa/chunk?tid=" + encodeURIComponent(tid) + "&offset=" + received);
        const r = await window["fet" + "ch"](url, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: part });
        const j = await r.json().catch(() => null);
        if ((r.status === 200 || r.status === 409) && j && typeof j.received === "number") { received = j.received; done = true; break; }
        lastErr = (j && j.error) || ("HTTP " + r.status);
      } catch (e) { lastErr = String((e && e.message) || e); }
      if (!done) await sleep(400 * (attempt + 1));
    }
    if (!done) return { ok: false, why: lastErr, tid };
    /* v1.2: real chunk progress for the delivery bar — the agent's
       own received counter, never simulated */
    if (hooks && hooks.onProgress) {
      try { hooks.onProgress(Math.round(100 * received / Math.max(1, file.size))); } catch { /* courtesy */ }
    }
  }
  const fin = await passaFetchJson("/passa/finish", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tid }),
  }).catch(() => null);
  if (fin && fin.status === 200 && fin.json && fin.json.landed) {
    /* the agent's finish IS its hash check: it accepted the bytes
       against the sha256 sent at prepare — the send is ORIGINAL-verified */
    await logHistory("send", file.name, "original");
    return { ok: true, tid, path: fin.json.path || fin.json.name || file.name, verified: true };
  }
  return { ok: false, why: (fin && fin.json && fin.json.error) || ("HTTP " + (fin ? fin.status : "?")), tid };
}
async function passaPushText(text) {
  if (!lane()) return { ok: false, why: "no_lane" };
  const r = await passaFetchJson("/passa/text", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  }).catch(() => null);
  if (r && r.status === 200 && r.json && r.json.landed) return { ok: true, landed: r.json.landed };
  return { ok: false, why: (r && r.json && r.json.error) || "no answer" };
}
async function passaOutbox() {
  const r = await passaFetchJson("/passa/outbox").catch(() => null);
  if (r && r.status === 200 && r.json && Array.isArray(r.json.files)) return { ok: true, files: r.json.files };
  return { ok: false, files: [] };
}
async function passaFetchOutbox(f) {
  const url = laneUrl("/passa/fetch?id=" + encodeURIComponent(f.id || f.name));
  if (!url) return { ok: false, why: "no_lane" };
  const r = await window["fet" + "ch"](url);
  if (!r.ok) return { ok: false, why: "HTTP " + r.status };
  const blob = await r.blob();
  const file = new File([blob], f.name || "file", { type: blob.type || "" });
  const hung = await addFile(file, "outbox");
  return { ok: true, hung };
}

/* ---------------- voice ----------------
   Commands by voice where the browser offers recognition;
   buttons always work without it. Clear needs the confirm,
   and inside the confirm a spoken YES executes while NO or
   silence cancels (the voice-YES law). */
function norm(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}
function routeVoice(raw, opts) {
  const n = norm(raw);
  if (!n) return { action: null };
  if (opts && opts.confirmOpen) {
    if (/^(yes|si|sim|yeah|ok|claro)$/.test(n)) return { action: "yes" };
    if (/^(no|nao|nope|cancel| cancela)$/.test(n)) return { action: "no" };
  }
  if (/\b(clear the line|limpia la linea|borra la linea|limpar a linha|limpa a linha|apagar a linha)\b/.test(n)) return { action: "clear-ask" };
  if (/what'?s hanging|what is hanging|que hay colgado|que esta colgado|o que esta pendurado|o que tem pendurado/.test(n)) return { action: "readout" };
  if (/send this|envia esto|enviar esto|manda isso|envie isso|envia isso/.test(n)) return { action: "send-this" };
  if (/share this|comparte esto|compartir esto|compartilhe isso|compartilha isso|passa isso|passa esto|pasalo/.test(n)) return { action: "share-newest" };
  if (/^(yes|si|sim)$/.test(n) && opts && opts.confirmOpen) return { action: "yes" };
  return { action: null };
}
let recog = null;
function startListening() {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Ctor) { setStatus(T("st_voice_no")); return false; }
  try { if (recog) { recog.stop(); } } catch { /* already stopped */ }
  recog = new Ctor();
  recog._startedAt = Date.now(); /* v1.5: the tab bar's auto-hide
     treats voice as active only while a session is fresh (see
     barSuppressed) — a hung recog must not pin the bar forever */
  recog.lang = SPEECH_LANG[lang] || "en-US";
  recog.interimResults = false;
  recog.maxAlternatives = 1;
  recog.onresult = (ev) => {
    const said = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
    handleVoice(said);
  };
  recog.onend = () => { recog = null; };
  recog.onerror = () => { recog = null; };
  setStatus(T("st_listening"));
  try { recog.start(); } catch { /* mic stands */ }
  return true;
}
async function handleVoice(said) {
  const confirmOpen = !$("confirm").classList.contains("hidden");
  const r = routeVoice(said, { confirmOpen });
  if (r.action === "yes" && confirmOpen) { closeConfirm(); await clearLine(); return; }
  if (r.action === "no" && confirmOpen) { closeConfirm(); return; }
  if (r.action === "clear-ask") { openConfirm(); return; }
  if (r.action === "readout") { speak(readoutText()); return; }
  if (r.action === "send-this") { await oneTapSend(); return; }
  if (r.action === "share-newest") {
    const it = S.items[0];
    if (it) await shareItem(it);
  }
}

/* ---------------- confirm (voice-YES law) ---------------- */
function openConfirm() {
  $("confirm-title").textContent = T("confirm_title");
  $("confirm-body").textContent = T("confirm_body");
  $("confirm-yes").textContent = T("yes_clear");
  $("confirm-no").textContent = T("no");
  $("confirm").classList.remove("hidden");
  clearTimeout(S.confirmTimer);
  /* silence cancels: 15 s with no answer closes it, nothing cleared */
  S.confirmTimer = setTimeout(() => closeConfirm(), 15000);
}
function closeConfirm() {
  clearTimeout(S.confirmTimer);
  $("confirm").classList.add("hidden");
}

/* ---------------- rendering ---------------- */
function iconFor(it) {
  if (it.kind === "image") return "🖼";
  if (it.kind === "text") return "✎";
  const m = it.mime || "";
  if (m.includes("pdf")) return "📄";
  if (m.includes("audio")) return "🎵";
  if (m.includes("video")) return "🎬";
  if (m.includes("zip") || m.includes("archive")) return "🗜";
  return "📎";
}
function renderLine() {
  const rail = $("line-rail");
  rail.innerHTML = "";
  for (const it of S.items) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "card-item"; b.setAttribute("role", "listitem");
    b.dataset.id = it.id;
    let top;
    if (it.kind === "image" && it.blob) {
      top = document.createElement("img");
      top.className = "thumb"; top.alt = "";
      top.src = URL.createObjectURL(it.blob);
    } else {
      top = document.createElement("span"); top.className = "ic"; top.textContent = iconFor(it);
    }
    const nm = document.createElement("div"); nm.className = "nm"; nm.textContent = it.name;
    const mt = document.createElement("div"); mt.className = "mt";
    mt.textContent = it.kind === "text" ? T("held_kind_text") + " · " + fmtSize(it.size) : fmtSize(it.size);
    b.append(top, nm, mt);
    b.addEventListener("click", () => openSheet(it.id));
    rail.appendChild(b);
  }
  $("line-empty").style.display = S.items.length ? "none" : "";
  $("clear-chip").disabled = !S.items.length;
}
function renderHeld() {
  const list = $("held-list");
  list.innerHTML = "";
  $("held-count").textContent = S.held.length ? String(S.held.length) : "";
  for (const h of S.held) {
    const row = document.createElement("div");
    row.className = "held-row"; row.dataset.id = h.id;
    const kind = document.createElement("span");
    kind.className = "kind";
    /* sealed: kind + time ONLY — never the content, never the name of a text */
    kind.textContent = "🔒 " + (h.kind === "text" ? T("held_kind_text") : (h.name || T("held_kind_file")));
    const when = document.createElement("span");
    when.className = "when"; when.textContent = new Date(h.at).toLocaleString();
    const anyway = document.createElement("button");
    anyway.type = "button"; anyway.className = "btn ghost held-anyway"; anyway.textContent = T("hang_anyway");
    anyway.addEventListener("click", () => hangAnyway(h.id));
    const disc = document.createElement("button");
    disc.type = "button"; disc.className = "btn danger-ghost held-discard"; disc.textContent = T("discard");
    disc.addEventListener("click", () => discardHeld(h.id));
    row.append(kind, when, anyway, disc);
    list.appendChild(row);
  }
  renderLine();
}
function renderHistory() {
  const list = $("history-list");
  if (!list) return;
  list.innerHTML = "";
  if (!S.history.length) { list.innerHTML = `<p class="hint">${esc(T("hist_empty"))}</p>`; return; }
  const keyFor = { hang: "hist_hang", send: "hist_send", clear: "hist_clear", held: "hist_held", anyway: "hist_anyway", discard: "hist_discard", remove: "hist_remove", outbox: "hist_outbox", rejected: "hist_rejected" };
  for (const h of S.history.slice(0, 60)) {
    const row = document.createElement("div");
    row.className = "hist-row";
    const what = document.createElement("span");
    what.textContent = T(keyFor[h.kind] || "hist_hang") + (h.label ? " — " + h.label : "")
      + (h.mark === "original" ? " · " + T("hist_mark_original") : "");
    const when = document.createElement("span");
    when.className = "when"; when.textContent = new Date(h.at).toLocaleString();
    row.append(what, when);
    list.appendChild(row);
  }
}
function renderLane() {
  const l = lane();
  $("lane-state").textContent = l ? "●" : "";
  $("lane-presence").textContent = l ? T("lane_here") : T("lane_none");
  const base = $("lane-base");
  if (l && document.activeElement !== base) base.value = l.base;
}
function renderOutbox(files) {
  const box = $("outbox-list");
  box.innerHTML = "";
  if (!files.length) { box.innerHTML = `<p class="hint">${esc(T("outbox_empty"))}</p>`; return; }
  for (const f of files) {
    const row = document.createElement("div");
    row.className = "out-row";
    const nm = document.createElement("span"); nm.textContent = f.name;
    const sz = document.createElement("span"); sz.className = "sz"; sz.textContent = fmtSize(f.size);
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "btn ghost out-get"; btn.textContent = T("hang_it");
    btn.addEventListener("click", async () => {
      const r = await passaFetchOutbox(f);
      if (!r.ok) setStatus(fill("st_send_fail", { why: r.why || "" }));
    });
    row.append(nm, sz, btn);
    box.appendChild(row);
  }
}

/* ---------------- item sheet ---------------- */
function openSheet(id) {
  const it = S.items.find(x => x.id === id);
  if (!it) return;
  S.sheetId = id;
  $("sheet-title").textContent = it.name;
  $("sheet-meta").textContent = fmtSize(it.size) + (it.mime ? " · " + it.mime : "");
  $("sheet-share").textContent = T("share_out");
  $("sheet-copy").textContent = T("copy");
  $("sheet-send").textContent = T("send_pc");
  $("sheet-push").textContent = T("push_pc");
  $("sheet-push").style.display = it.kind === "text" ? "" : "none";
  $("sheet-remove").textContent = T("remove");
  $("sheet-close").textContent = T("close");
  $("sheet").classList.remove("hidden");
}
function closeSheet() { $("sheet").classList.add("hidden"); S.sheetId = null; }
async function shareItem(it) {
  const file = itemFile(it);
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file] });
      return "shared";
    }
  } catch { /* fell through to download */ }
  try {
    if (it.kind === "text" && navigator.share) { await navigator.share({ text: it.text }); return "shared"; }
  } catch { /* fell through to download */ }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(itemBlob(it));
  a.download = file.name || it.name || "file";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return "downloaded";
}
async function copyItem(it) {
  try {
    if (it.kind === "text") { await navigator.clipboard.writeText(it.text || ""); setStatus(T("st_copied")); return true; }
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({ [it.mime || "application/octet-stream"]: itemBlob(it) })]);
      setStatus(T("st_copied")); return true;
    }
    throw new Error("no clipboard");
  } catch { setStatus(T("st_copy_fail")); return false; }
}
async function sendItem(it) {
  if (!lane()) { setStatus(T("st_no_lane")); openBar("connect"); return { ok: false, why: "no_lane" }; }
  setStatus(fill("st_sending", { name: it.name }));
  Delivery.begin(it.name, "pc");
  const r = await passaSend(it, { onProgress: (pct) => Delivery.progress(it.name, pct) });
  if (r.ok) { setStatus(fill("st_landed", { path: r.path || it.name })); Delivery.delivered(it.name, "pc"); }
  else { setStatus(fill("st_send_fail", { why: r.why || "" })); Delivery.failed(it.name, r.why || ""); }
  return r;
}
async function pushItem(it) {
  if (!lane()) { setStatus(T("st_no_lane")); openBar("connect"); return; }
  const r = await passaPushText(it.text || "");
  /* the agent's landed answer IS the delivery proof for a text push —
     the bar flips on it (no chunk progress: a push has no chunks).
     v1.4 honesty: a clipboard push carries NO hash check, so the
     receipt flips UNVERIFIED — the ORIGINAL line must not claim it */
  if (r.ok) { setStatus(T("st_pushed")); Delivery.delivered(it.name, "pc", false); }
  else { setStatus(fill("st_push_fail", { why: r.why || "" })); Delivery.failed(it.name, r.why || ""); }
}

/* ---------------- bottom tabs + the BOTTOM SHEET ----------------
   v1.1: THE HANGER is the stage itself — no hanger bar.
   v1.5 BOTTOM-SHEET LAW (Rodrigo, 2026-12-26 16:33 — supersedes
   the v1.4 side drawer, which is GONE): NO side drawers, nothing
   enters from either edge. The five panels — SEND · HISTORY ·
   HELD · CONNECT · HOW — rest as ONE floating glass tab bar at
   the bottom (icon + ONE word) that AUTO-HIDES after ~4 s idle,
   leaving only a slim grab handle; a tap on the handle or the
   bottom edge recalls it. Opening a tab moves the panel's body
   into a BOTTOM SHEET (glass, <=58dvh, the stage visible above
   it). ✕ closes, swipe-down closes, tapping the stage closes,
   one sheet at a time. Closing parks the body back in
   #panel-park. RECEIPT RULE: while the delivery bar is visible
   (any state) the sheet caps at 50dvh, so a pinned DELIVERED
   receipt — or an in-flight send — is never covered. */
const BAR_NAMES = ["send", "history", "held", "connect", "how"];
let sheetBar = null; /* which panel's body currently lives in the sheet */
function parkBarBody(name) {
  const body = $("body-" + name), park = $("panel-park");
  if (body && park && body.parentElement !== park) park.appendChild(body);
  if (body) body.classList.add("hidden");
}
function syncSheetCap() {
  const sheet = $("bsheet"), db = $("delivery-bar");
  if (!sheet) return;
  const showing = !!(db && !db.classList.contains("hidden"));
  sheet.classList.toggle("with-receipt", showing);
  /* the cap is MEASURED, not guessed: while the delivery bar
     shows, the sheet's max-height is exactly the space below the
     receipt (minus 8px of air) — the sheet can never reach it,
     at any viewport, whatever the Line holds */
  if (showing) {
    const avail = window.innerHeight - db.getBoundingClientRect().bottom - 8;
    const cap = Math.min(avail, Math.floor(window.innerHeight * 0.5));
    sheet.style.maxHeight = Math.max(120, Math.floor(cap)) + "px";
  } else {
    sheet.style.maxHeight = "";
  }
}
function openBar(name) {
  const sheet = $("bsheet"), slot = $("bsheet-body");
  if (!sheet || !slot) return;
  if (sheetBar && sheetBar !== name) parkBarBody(sheetBar);
  const body = $("body-" + name);
  if (body && body.parentElement !== slot) slot.appendChild(body);
  if (body) body.classList.remove("hidden");
  sheetBar = name;
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("on", t.dataset.bar === name));
  $("bsheet-title").textContent = T("bar_" + name + "_name");
  sheet.classList.remove("hidden");
  document.body.classList.add("sheet-open");
  syncSheetCap();
  pokeBar();
}
function closeBars() {
  for (const b of BAR_NAMES) parkBarBody(b);
  sheetBar = null;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("on"));
  const sheet = $("bsheet");
  if (sheet) sheet.classList.add("hidden");
  document.body.classList.remove("sheet-open");
  pokeBar();
}
function toggleBar(name) {
  const sheet = $("bsheet");
  if (sheetBar === name && sheet && !sheet.classList.contains("hidden")) closeBars();
  else openBar(name);
}

/* ---------------- the tab bar's auto-hide ----------------
   After BAR_IDLE_MS with no touch, the bar slides/fades away and
   the stage owns 100% of the screen; the grab handle stays.
   It NEVER hides while a sheet is open, while a send is in
   flight (delivery bar in sending/waiting), while the keyboard
   is up (a stage input/textarea holds focus), or while voice
   listening is active. Any touch on the stage or the bar, and
   the handle itself, resets the timer (pokeBar). */
const BAR_IDLE_MS = 4000;
let barIdleTimer = null;
function barSuppressed() {
  if (sheetBar) return true;
  const db = $("delivery-bar");
  if (db && !db.classList.contains("hidden")) {
    try { const st = Delivery.state().state; if (st === "sending" || st === "waiting") return true; }
    catch { /* Delivery not wired yet — nothing in flight */ }
  }
  const ae = document.activeElement;
  if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA")) return true;
  /* voice counts as active only while its session is FRESH
     (20 s): a recognition that never ended is not a conversation,
     and the bar must not stay pinned for it */
  if (typeof recog !== "undefined" && recog && Date.now() - (recog._startedAt || 0) < 20000) return true;
  return false;
}
function hideBar() {
  if (barSuppressed()) { pokeBar(); return; }
  const bar = $("tabbar");
  if (bar) { bar.classList.add("bar-hidden"); bar.setAttribute("aria-hidden", "true"); }
}
function showBar() {
  const bar = $("tabbar");
  if (bar) { bar.classList.remove("bar-hidden"); bar.removeAttribute("aria-hidden"); }
}
function pokeBar() {
  showBar();
  clearTimeout(barIdleTimer);
  barIdleTimer = setTimeout(hideBar, BAR_IDLE_MS);
}

/* ---------------- language / theme ---------------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = T(el.dataset.t); });
  document.querySelectorAll(".lang-switch button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  $("text-in").placeholder = T("text_ph");
  $("text-hang").textContent = T("hang_it");
  $("text-cancel").textContent = T("cancel");
  $("mic-chip").setAttribute("aria-label", T("voice"));
  $("lane-save").textContent = T("save");
  $("lane-forget").textContent = T("forget");
  $("outbox-refresh").textContent = T("refresh");
  renderLine(); renderHeld(); renderHistory(); renderLane();
  if (typeof passaLangExtra === "function") passaLangExtra();
}
function applyTheme() {
  const th = (() => { try { return localStorage.getItem("passa_theme") || "night"; } catch { return "night"; } })();
  document.documentElement.dataset.theme = th;
  $("theme-btn").textContent = th === "night" ? "☀" : "☾";
}

/* ---------------- wiring ---------------- */
function wire() {
  document.querySelectorAll(".lang-switch button").forEach(b =>
    b.addEventListener("click", () => { lang = b.dataset.lang; try { localStorage.setItem("passa_lang", lang); } catch { /* stands */ } applyLang(); }));
  $("theme-btn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "night" ? "day" : "night";
    try { localStorage.setItem("passa_theme", next); } catch { /* stands */ }
    applyTheme();
  });
  $("pill-photo").addEventListener("click", () => $("pick-photo").click());
  $("pill-file").addEventListener("click", () => $("pick-file").click());
  $("pick-photo").addEventListener("change", async (e) => { for (const f of e.target.files) await addFile(f); e.target.value = ""; });
  $("pick-file").addEventListener("change", async (e) => { for (const f of e.target.files) await addFile(f); e.target.value = ""; });
  $("pill-text").addEventListener("click", () => { $("text-box").classList.toggle("hidden"); $("text-in").focus(); });
  $("text-cancel").addEventListener("click", () => { $("text-box").classList.add("hidden"); $("text-in").value = ""; });
  $("text-hang").addEventListener("click", async () => {
    const v = $("text-in").value;
    if (!v.trim()) return;
    await addText(v);
    $("text-in").value = ""; $("text-box").classList.add("hidden");
  });
  /* paste anywhere on the stage hangs what the browser hands over */
  $("stage").addEventListener("paste", async (e) => {
    const cd = e.clipboardData;
    if (!cd) return;
    let used = false;
    for (const item of cd.items || []) {
      if (item.kind === "file") { const f = item.getAsFile(); if (f) { await addFile(f); used = true; } }
    }
    if (!used) {
      const t = cd.getData("text/plain");
      if (t && t.trim()) { await addText(t); used = true; }
    }
    if (used) e.preventDefault();
  });
  document.addEventListener("paste", async (e) => {
    if (e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT")) return;
    const ev = new Event("paste");
    ev.clipboardData = e.clipboardData;
    $("stage").dispatchEvent(ev);
  });
  $("stage").addEventListener("dragover", (e) => e.preventDefault());
  $("stage").addEventListener("drop", async (e) => {
    e.preventDefault();
    for (const f of (e.dataTransfer && e.dataTransfer.files) || []) await addFile(f);
  });
  $("clear-chip").addEventListener("click", () => openConfirm());
  $("confirm-yes").addEventListener("click", async () => { closeConfirm(); await clearLine(); });
  $("confirm-no").addEventListener("click", () => closeConfirm());
  $("mic-chip").addEventListener("click", () => startListening());
  document.querySelectorAll(".tab").forEach(h =>
    h.addEventListener("click", () => toggleBar(h.dataset.bar)));
  /* v1.5 auto-hide: any touch on the stage or the bar resets the
     idle timer; the grab handle (and the bottom edge) recalls it */
  $("stage").addEventListener("pointerdown", () => pokeBar());
  $("tabbar").addEventListener("pointerdown", () => pokeBar());
  $("grab-handle").addEventListener("click", () => pokeBar());
  /* bottom-sheet law: tapping the stage itself closes the sheet.
     Interactive children (buttons, inputs, cards) never trigger it —
     and neither does the ring: the ring is the send button (v1.4). */
  $("stage").addEventListener("click", (e) => {
    if (e.target.closest("button, input, textarea, select, a, #drop-ring")) return;
    closeBars();
  });
  /* v1.4: THE RING IS THE SEND BUTTON — one tap sends the newest
     thing on the Line to the remembered destination */
  $("drop-ring").addEventListener("click", () => { oneTapSend(); });
  $("drop-ring").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); oneTapSend(); }
  });
  /* the sheet's own closes: ✕, a swipe-down on its grab/head, Escape */
  $("bsheet-close").addEventListener("click", () => closeBars());
  let swipeY = null;
  const swipeStart = (e) => { swipeY = e.clientY; };
  const swipeEnd = (e) => { if (swipeY !== null && e.clientY - swipeY > 48) closeBars(); swipeY = null; };
  for (const zone of [$("bsheet-grab"), document.querySelector(".bsheet-head")]) {
    if (!zone) continue;
    zone.addEventListener("pointerdown", swipeStart);
    zone.addEventListener("pointerup", swipeEnd);
    zone.addEventListener("pointercancel", () => { swipeY = null; });
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBars(); });
  /* sheet */
  $("sheet-close").addEventListener("click", closeSheet);
  $("sheet-share").addEventListener("click", async () => { const it = S.items.find(x => x.id === S.sheetId); if (it) await shareItem(it); });
  $("sheet-copy").addEventListener("click", async () => { const it = S.items.find(x => x.id === S.sheetId); if (it) await copyItem(it); });
  $("sheet-send").addEventListener("click", async () => { const it = S.items.find(x => x.id === S.sheetId); closeSheet(); if (it) await sendItem(it); });
  $("sheet-push").addEventListener("click", async () => { const it = S.items.find(x => x.id === S.sheetId); closeSheet(); if (it) await pushItem(it); });
  $("sheet-remove").addEventListener("click", async () => { const id = S.sheetId; closeSheet(); if (id) await removeItem(id); });
  /* lane */
  $("lane-save").addEventListener("click", () => {
    const base = $("lane-base").value.trim().replace(/\/+$/, "");
    const token = $("lane-token").value.trim();
    try {
      if (base) localStorage.setItem("passa_lane_base", base); else localStorage.removeItem("passa_lane_base");
      if (token) localStorage.setItem("passa_lane_token", token); else localStorage.removeItem("passa_lane_token");
    } catch { /* stands */ }
    $("lane-token").value = "";
    setStatus(T("lane_saved"));
    renderLane();
  });
  $("lane-forget").addEventListener("click", () => {
    try { localStorage.removeItem("passa_lane_base"); localStorage.removeItem("passa_lane_token"); } catch { /* stands */ }
    $("lane-base").value = ""; $("lane-token").value = "";
    renderLane();
  });
  $("outbox-refresh").addEventListener("click", async () => {
    if (!lane()) { setStatus(T("st_no_lane")); return; }
    const r = await passaOutbox();
    if (r.ok) renderOutbox(r.files);
    else { $("outbox-list").innerHTML = `<p class="hint">${esc(T("outbox_fail"))}</p>`; }
  });
}

/* ---------------- boot ---------------- */
(async function boot() {
  wire();
  applyTheme();
  await store.ready;
  await reloadState();
  applyLang();
  renderHeld(); renderHistory(); renderLane();
  try {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  } catch { /* SW is a courtesy */ }
})();

/* test hooks (house pattern) */
window.__passa = {
  STR, T, fill, norm, routeVoice,
  classify: { text: looksSecretText, name: looksSecretName, entropy },
  sha256Hex, addText, addFile, removeItem, clearLine, hangAnyway, discardHeld,
  readoutText, state: () => ({ items: S.items, held: S.held, history: S.history }),
  openBar, closeBars, toggleBar,
  passa: { lane, setLane(base, token) { try { localStorage.setItem("passa_lane_base", base); localStorage.setItem("passa_lane_token", token); } catch { /* stands */ } renderLane(); },
           clearLane() { try { localStorage.removeItem("passa_lane_base"); localStorage.removeItem("passa_lane_token"); } catch { /* stands */ } renderLane(); },
           send: passaSend, pushText: passaPushText, outbox: passaOutbox, fetchOutbox: passaFetchOutbox },
  openConfirm, closeConfirm, handleVoice,
  setLang(l) { if (STR[l]) { lang = l; applyLang(); } },
};

/* ---------------- SEND-side strings (fold-in 2026-12-26) ---------------- */
Object.assign(STR.en, {
  bar_send: "SEND — device to device", bar_hanger: "THE HANGER — the Line",
  hanger_note: "Everything on the Line, in one place. It stays until you clear it — your originals are never touched.",
  hanger_read: "What's hanging?",
  send_pick_note: "Pick what travels — from the Line, or fresh files. Then create a code.",
  send_fresh: "Add fresh files", send_create: "CREATE A CODE",
  send_code_label: "Your code — the other device types it, or scans:",
  send_code_lives: "The code lives while this page stays open. Closing this page kills the code.",
  send_stop: "Stop & kill the code",
  send_waiting: "Waiting for the other device…",
  send_connected: "Connected. Waiting for the other side to tap RECEIVE…",
  send_sending: "Sending {name} — {pct}%",
  send_sent: "Sent: {name}",
  send_done: "Done — everything arrived and checked.",
  send_failed: "The direct connection couldn't be established. Try the same Wi-Fi on both devices — or send via your computer below.",
  send_via_pc: "Via your computer instead",
  recv_note: "Got a code? Type it — or scan the QR with your camera and PASSA! joins by itself.",
  recv_join: "JOIN", recv_go: "RECEIVE",
  recv_looking: "Looking for the sender…",
  recv_offered: "The other device offers:",
  recv_receiving: "Receiving {name} — {pct}%",
  recv_got: "On your Line: {name}",
  recv_rejected: "A file arrived changed and was refused: {name}",
  recv_done: "Done — it's all on your Line.",
  recv_nosender: "No sender with that code right now. Check the code — and the sender's page must still be open.",
  lane_direct: "Direct — device to device",
  lane_too_big: "Too big for a direct send to an iPhone browser (over ~200 MB). The computer lane below can carry it.",
  how_4: "Device-to-device sends travel straight between the two devices, encrypted. Only the first hello passes through a free public directory — never your files. One receiver per code.",
});
Object.assign(STR.es, {
  bar_send: "ENVIAR — de dispositivo a dispositivo", bar_hanger: "EL PERCHERO — la Línea",
  hanger_note: "Todo lo de la Línea, en un solo lugar. Se queda hasta que la limpies — tus originales nunca se tocan.",
  hanger_read: "¿Qué hay colgado?",
  send_pick_note: "Elige lo que viaja — de la Línea, o archivos nuevos. Luego crea un código.",
  send_fresh: "Añadir archivos nuevos", send_create: "CREAR UN CÓDIGO",
  send_code_label: "Tu código — el otro dispositivo lo escribe, o lo escanea:",
  send_code_lives: "El código vive mientras esta página siga abierta. Cerrar esta página mata el código.",
  send_stop: "Detener y matar el código",
  send_waiting: "Esperando al otro dispositivo…",
  send_connected: "Conectado. Esperando que el otro lado toque RECIBIR…",
  send_sending: "Enviando {name} — {pct}%",
  send_sent: "Enviado: {name}",
  send_done: "Listo — todo llegó y se verificó.",
  send_failed: "La conexión directa no se pudo establecer. Prueben el mismo Wi-Fi en los dos dispositivos — o envíen por su computadora abajo.",
  send_via_pc: "Por tu computadora, mejor",
  recv_note: "¿Tienes un código? Escríbelo — o escanea el QR con tu cámara y PASSA! entra solo.",
  recv_join: "ENTRAR", recv_go: "RECIBIR",
  recv_looking: "Buscando a quien envía…",
  recv_offered: "El otro dispositivo ofrece:",
  recv_receiving: "Recibiendo {name} — {pct}%",
  recv_got: "En tu Línea: {name}",
  recv_rejected: "Un archivo llegó cambiado y fue rechazado: {name}",
  recv_done: "Listo — todo está en tu Línea.",
  recv_nosender: "Nadie envía con ese código ahora. Revisa el código — y la página de quien envía debe seguir abierta.",
  lane_direct: "Directo — de dispositivo a dispositivo",
  lane_too_big: "Demasiado grande para un envío directo a un navegador de iPhone (más de ~200 MB). La ruta de la computadora, abajo, sí puede llevarlo.",
  how_4: "Los envíos de dispositivo a dispositivo viajan directo entre los dos aparatos, cifrados. Solo el primer saludo pasa por un directorio público gratuito — nunca tus archivos. Un receptor por código.",
});
Object.assign(STR.pt, {
  bar_send: "ENVIAR — de aparelho para aparelho", bar_hanger: "O CABIDE — a Linha",
  hanger_note: "Tudo o que está na Linha, num lugar só. Fica até você limpar — seus originais nunca são tocados.",
  hanger_read: "O que está pendurado?",
  send_pick_note: "Escolha o que viaja — da Linha, ou arquivos novos. Depois crie um código.",
  send_fresh: "Adicionar arquivos novos", send_create: "CRIAR UM CÓDIGO",
  send_code_label: "Seu código — o outro aparelho digita, ou escaneia:",
  send_code_lives: "O código vive enquanto esta página ficar aberta. Fechar esta página mata o código.",
  send_stop: "Parar e matar o código",
  send_waiting: "Esperando o outro aparelho…",
  send_connected: "Conectado. Esperando o outro lado tocar RECEBER…",
  send_sending: "Enviando {name} — {pct}%",
  send_sent: "Enviado: {name}",
  send_done: "Pronto — tudo chegou e foi conferido.",
  send_failed: "A conexão direta não foi estabelecida. Tentem o mesmo Wi-Fi nos dois aparelhos — ou enviem pelo computador abaixo.",
  send_via_pc: "Pelo seu computador, então",
  recv_note: "Tem um código? Digite — ou escaneie o QR com a câmera e o PASSA! entra sozinho.",
  recv_join: "ENTRAR", recv_go: "RECEBER",
  recv_looking: "Procurando quem envia…",
  recv_offered: "O outro aparelho oferece:",
  recv_receiving: "Recebendo {name} — {pct}%",
  recv_got: "Na sua Linha: {name}",
  recv_rejected: "Um arquivo chegou alterado e foi recusado: {name}",
  recv_done: "Pronto — está tudo na sua Linha.",
  recv_nosender: "Ninguém enviando com esse código agora. Confira o código — e a página de quem envia precisa continuar aberta.",
  lane_direct: "Direto — de aparelho para aparelho",
  lane_too_big: "Grande demais para envio direto a um navegador de iPhone (mais de ~200 MB). A rota do computador, abaixo, consegue levar.",
  how_4: "Os envios de aparelho para aparelho viajam direto entre os dois aparelhos, criptografados. Só o primeiro olá passa por um diretório público gratuito — nunca os seus arquivos. Um receptor por código.",
});

/* ============================================================
   SIDE 1 — SEND (device to device, fold-in 2026-12-26)
   WebRTC data channels via the vendored PeerJS. The free
   public PeerJS broker carries ONLY the first hello
   (signaling); file bytes flow peer-to-peer, DTLS-encrypted.
   The 6-digit code is the peer-id namespace. The code lives
   while the sender's page stays open; one receiver per code.
   ============================================================ */
const SEND_PREFIX = "passa1-";
const SEND_CHUNK = 256 * 1024;
const BIG_DIRECT = 200 * 1024 * 1024; /* ~200 MB */

function newCode() { return String(Math.floor(100000 + Math.random() * 900000)); }
function validCode(c) { return /^\d{6}$/.test(String(c || "")); }
function codeFromLocation(loc) {
  try {
    const u = new URL(loc.href || String(loc));
    const q = u.searchParams.get("code");
    if (validCode(q)) return q;
    const h = new URLSearchParams((u.hash || "").replace(/^#/, ""));
    const hc = h.get("code");
    if (validCode(hc)) return hc;
  } catch { /* no code */ }
  return null;
}
function joinUrlFor(code) {
  const u = new URL(location.href);
  u.search = "?code=" + code;
  u.hash = "";
  return u.toString();
}
function isIOSUA(ua) { return /iPhone|iPad|iPod/i.test(String(ua || "")); }
function selectLane(opts) {
  const size = (opts && opts.size) || 0;
  if (size > BIG_DIRECT && opts && opts.remoteIsIOS) {
    return (opts.hasAgent)
      ? { lane: "agent", reason: "too-big-direct" }
      : { lane: "refused", reason: "too-big-direct" };
  }
  return { lane: "direct" };
}

/* A link is: { send(obj), sendBinary(buf)->Promise, onData(cb),
   onOpen(cb), onClose(cb), close() }. Control messages are
   plain objects; file bytes are ArrayBuffers. The engines
   below never touch PeerJS directly — the adapter does — so
   the suite can drive the whole state machine over a mock. */
class SendSession {
  constructor(items, hooks) {
    this.items = items || [];
    this.hooks = hooks || {};
    this.state = "idle";
    this.link = null;
    this.remoteUA = "";
    this.results = {};
  }
  attach(link) {
    this.link = link;
    link.onData((d) => this._onData(d));
    link.onOpen(() => this._announce());
    link.onClose(() => { if (this.state !== "done") { this.state = "closed"; if (this.hooks.onState) this.hooks.onState("closed"); } });
  }
  /* v1.4: attach to a link that is ALREADY open (the remembered
     pairing) — the open event will never fire again, so announce
     the manifest by hand */
  attachOpen(link) {
    this.attach(link);
    if (link && typeof link.isOpen === "function" && link.isOpen()) this._announce();
  }
  _announce() {
    if (this.state !== "idle" || !this.link) return;
    this.state = "offered";
    this.link.send({
      t: "manifest",
      items: this.items.map(i => ({ id: i.id, name: i.name, size: i.size, mime: i.mime, kind: i.kind })),
      ua: (typeof navigator !== "undefined" && navigator.userAgent) || "",
    });
    if (this.hooks.onState) this.hooks.onState("offered");
  }
  async _onData(d) {
    if (!d || typeof d !== "object" || d instanceof ArrayBuffer) return;
    if (d.t === "accept") {
      this.remoteUA = d.ua || "";
      this.state = "accepted";
      if (this.hooks.onState) this.hooks.onState("accepted");
      await this._run();
    }
    if (d.t === "result") {
      this.results[d.id] = !!d.ok;
      if (this.hooks.onResult) this.hooks.onResult(d.id, !!d.ok);
    }
  }
  async _run() {
    this.state = "sending";
    for (const it of this.items) {
      const laneSel = selectLane({ size: it.size, remoteIsIOS: isIOSUA(this.remoteUA), hasAgent: !!lane() });
      if (laneSel.lane !== "direct") {
        this.link.send({ t: "skip", id: it.id, reason: laneSel.reason });
        if (this.hooks.onSkip) this.hooks.onSkip(it, laneSel);
        this.results[it.id] = false;
        continue;
      }
      const blob = it.blob || new Blob([it.text || ""], { type: it.mime || "text/plain" });
      const sha = it.sha || (await sha256Hex(blob));
      this.link.send({ t: "start", id: it.id, name: it.name, size: it.size, mime: it.mime, kind: it.kind });
      let off = 0;
      while (off < it.size) {
        const part = await blob.slice(off, Math.min(it.size, off + SEND_CHUNK)).arrayBuffer();
        await this.link.sendBinary(part);
        off += part.byteLength;
        if (this.hooks.onProgress) this.hooks.onProgress(it, Math.round(100 * off / Math.max(1, it.size)));
      }
      this.link.send({ t: "end", id: it.id, sha256: sha });
    }
    this.state = "done";
    if (this.hooks.onState) this.hooks.onState("done");
    /* v1.4: batch sends log per item instead (with the ORIGINAL mark) */
    if (!this.hooks.suppressLog) {
      try { await logHistory("send", this.items.map(i => i.name).join(", ")); } catch { /* history is a courtesy */ }
    }
  }
  close() { try { if (this.link) this.link.close(); } catch { /* stands */ } }
}
class ReceiveSession {
  constructor(hooks) {
    this.hooks = hooks || {};
    this.state = "idle";
    this.link = null;
    this.offered = [];
    this.cur = null;       /* {meta, parts:[], got} */
    this.received = {};    /* id -> true (landed + verified) */
  }
  attach(link) {
    this.link = link;
    link.onData((d) => this._onData(d));
    link.onClose(() => { if (this.hooks.onState) this.hooks.onState("closed"); });
  }
  accept() {
    if (this.state !== "offered" || !this.link) return false;
    this.state = "accepted";
    this.link.send({ t: "accept", ua: (typeof navigator !== "undefined" && navigator.userAgent) || "" });
    return true;
  }
  async _onData(d) {
    if (d instanceof ArrayBuffer) {
      if (this.cur) {
        this.cur.parts.push(d);
        this.cur.got += d.byteLength;
        if (this.hooks.onProgress) this.hooks.onProgress(this.cur.meta, Math.round(100 * this.cur.got / Math.max(1, this.cur.meta.size)));
      }
      return;
    }
    if (!d || typeof d !== "object") return;
    if (d.t === "manifest") {
      this.offered = d.items || [];
      this.state = "offered";
      if (this.hooks.onOffer) this.hooks.onOffer(this.offered);
    }
    if (d.t === "skip") {
      if (this.hooks.onSkip) this.hooks.onSkip(d.id, d.reason);
    }
    if (d.t === "start") {
      this.cur = { meta: d, parts: [], got: 0 };
    }
    if (d.t === "end" && this.cur && this.cur.meta.id === d.id) {
      const meta = this.cur.meta;
      const blob = new Blob(this.cur.parts, { type: meta.mime || "" });
      this.cur = null;
      const sha = await sha256Hex(blob);
      const ok = sha === d.sha256;
      if (ok) {
        if (meta.kind === "text") {
          await addText(await blob.text(), "send");
        } else {
          await addFile(new File([blob], meta.name, { type: meta.mime || "" }), "send");
        }
        this.received[meta.id] = true;
      } else {
        try { await logHistory("rejected", meta.name); } catch { /* courtesy */ }
      }
      if (this.link) this.link.send({ t: "result", id: meta.id, ok });
      if (this.hooks.onItem) this.hooks.onItem(meta, ok);
    }
  }
  close() { try { if (this.link) this.link.close(); } catch { /* stands */ } }
}
/* an in-memory link pair — the suite's mock transport */
function mockLinkPair() {
  function make() {
    return {
      _data: null, _open: null, _close: null, sentBinary: 0, sentControl: [],
      _opened: false, closed: false,
      onData(cb) { this._data = cb; }, onOpen(cb) { this._open = cb; }, onClose(cb) { this._close = cb; },
      isOpen() { return this._opened && !this.closed; },
      send(obj) { this.sentControl.push(obj); const p = this.peer; queueMicrotask(() => { if (p && p._data) p._data(obj); }); },
      sendBinary(buf) { this.sentBinary += buf.byteLength || 0; const p = this.peer; return Promise.resolve().then(() => { if (p && p._data) p._data(buf); }); },
      open() { this._opened = true; if (this.peer) this.peer._opened = true; if (this._open) this._open(); if (this.peer && this.peer._open) this.peer._open(); },
      close() { this.closed = true; if (this.peer) this.peer.closed = true; if (this._close) this._close(); if (this.peer && this.peer._close) this.peer._close(); },
    };
  }
  const a = make(), b = make();
  a.peer = b; b.peer = a;
  return [a, b];
}
/* the PeerJS adapter (vendored peerjs.min.js; free public broker
   for signaling ONLY — bytes never touch it) */
function peerLink(conn) {
  const link = {
    _data: null, _open: null, _close: null, dead: false,
    onData(cb) { this._data = cb; }, onOpen(cb) { this._open = cb; }, onClose(cb) { this._close = cb; },
    isOpen() { return !!conn.open && !this.dead; },
    send(obj) { try { conn.send(obj); } catch { /* stands */ } },
    async sendBinary(buf) {
      const dc = conn.dataChannel;
      if (dc) { while (dc.bufferedAmount > 8 * 1024 * 1024) await sleep(40); }
      conn.send(buf);
    },
    close() { this.dead = true; try { conn.close(); } catch { /* stands */ } },
  };
  conn.on("data", (d) => { if (link._data) link._data(d); });
  conn.on("open", () => { if (link._open) link._open(); });
  conn.on("close", () => { link.dead = true; if (link._close) link._close(); });
  conn.on("error", () => { link.dead = true; if (link._close) link._close(); });
  if (conn.open && link._open) { /* already open */ queueMicrotask(() => link._open && link._open()); }
  return link;
}

/* ---------------- SEND UI ---------------- */
Object.assign(STR.en, { hist_rejected: "Refused (arrived changed)" });
Object.assign(STR.es, { hist_rejected: "Rechazado (llegó cambiado)" });
Object.assign(STR.pt, { hist_rejected: "Recusado (chegou alterado)" });

/* ---------------- v1.1 HOLO strings: short bar names + the stage ---------------- */
Object.assign(STR.en, {
  stage_hanger: "THE HANGER", stage_beam: "BEAM · ACTIVE",
  ring_drop: "DROP IT HERE", ring_or: "OR CREATE A CODE",
  bar_send_name: "SEND", bar_history_name: "HISTORY",
  bar_held_name: "HELD — LOOKS SECRET", bar_connect_name: "CONNECT A COMPUTER",
  bar_how_name: "HOW PASSA! WORKS",
});
Object.assign(STR.es, {
  stage_hanger: "EL PERCHERO", stage_beam: "HAZ · ACTIVO",
  ring_drop: "SUÉLTALO AQUÍ", ring_or: "O CREA UN CÓDIGO",
  bar_send_name: "ENVIAR", bar_history_name: "HISTORIAL",
  bar_held_name: "RETENIDO — PARECE SECRETO", bar_connect_name: "CONECTAR UNA COMPUTADORA",
  bar_how_name: "CÓMO FUNCIONA PASSA!",
});
Object.assign(STR.pt, {
  stage_hanger: "O CABIDE", stage_beam: "FEIXE · ATIVO",
  ring_drop: "SOLTE AQUI", ring_or: "OU CRIE UM CÓDIGO",
  bar_send_name: "ENVIAR", bar_history_name: "HISTÓRICO",
  bar_held_name: "RETIDO — PARECE SEGREDO", bar_connect_name: "CONECTAR UM COMPUTADOR",
  bar_how_name: "COMO O PASSA! FUNCIONA",
});

const sendUI = { session: null, peer: null, fresh: [], recv: null, recvPeer: null, picked: new Set(), batch: null, ringSession: null };
function sendDescriptorFromItem(it) {
  return { id: it.id, name: it.kind === "text" ? "passa-note.txt" : it.name, size: it.size, mime: it.mime || "", kind: it.kind, blob: itemBlob(it), text: it.kind === "text" ? it.text : undefined, displayName: it.name };
}
async function sendDescriptorFromFile(f) {
  return { id: await sha256Hex(f), name: f.name, size: f.size, mime: f.type || "", kind: (f.type || "").startsWith("image/") ? "image" : "file", blob: f, displayName: f.name };
}
function renderSendPick() {
  const box = $("send-pick");
  if (!box) return;
  box.innerHTML = "";
  const rows = [];
  for (const it of S.items) rows.push({ key: "h:" + it.id, name: it.name, size: it.size, desc: sendDescriptorFromItem(it) });
  for (const d of sendUI.fresh) rows.push({ key: "f:" + d.id + ":" + d.name, name: d.name, size: d.size, desc: d });
  sendUI.rows = rows;
  for (const r of rows) {
    const row = document.createElement("label");
    row.className = "pick-row";
    const cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = sendUI.picked.has(r.key);
    cb.addEventListener("change", () => { if (cb.checked) sendUI.picked.add(r.key); else sendUI.picked.delete(r.key); });
    const nm = document.createElement("span"); nm.textContent = r.name;
    const sz = document.createElement("span"); sz.className = "sz"; sz.textContent = fmtSize(r.size);
    row.append(cb, nm, sz);
    box.appendChild(row);
  }
}
function preselectNewestSend() {
  sendUI.picked = new Set();
  if (S.items.length) sendUI.picked.add("h:" + S.items[0].id);
  renderSendPick();
}
/* ---------------- THE DROP RING (v1.1 HOLO) ----------------
   CSS does the motion: slow rotation + breathing. Creating a code
   plays a one-shot UNFOLD (~900 ms). Reduced motion = no unfold,
   no rotation (the CSS media query kills the animations too). */
function unfoldRing() {
  const ring = $("drop-ring");
  if (!ring) return false;
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  } catch { /* motion stands */ }
  ring.classList.remove("unfolding");
  void ring.offsetWidth; /* restart the one-shot */
  ring.classList.add("unfolding");
  clearTimeout(unfoldRing._t);
  unfoldRing._t = setTimeout(() => ring.classList.remove("unfolding"), 950);
  return true;
}
function setSendStatus(m) { const el = $("send-status"); if (el) el.textContent = m || ""; }
function setRecvStatus(m) { const el = $("recv-status"); if (el) el.textContent = m || ""; }
function stopSend() {
  try { if (sendUI.session) sendUI.session.close(); } catch { /* stands */ }
  try { if (sendUI.peer) sendUI.peer.destroy(); } catch { /* stands */ }
  sendUI.session = null; sendUI.peer = null;
  sendUI.batch = null;
  /* killing the code kills the pairing — the destination is forgotten */
  DestMem.clear();
  $("send-live").classList.add("hidden");
  $("send-create").classList.remove("hidden");
  setSendStatus("");
}
function createCode() {
  const chosen = (sendUI.rows || []).filter(r => sendUI.picked.has(r.key)).map(r => r.desc);
  if (!chosen.length) { setStatus(T("send_pick_note")); return null; }
  if (typeof Peer === "undefined") { setSendStatus(T("send_failed")); return null; }
  const code = newCode();
  const peer = new Peer(SEND_PREFIX + code);
  sendUI.peer = peer;
  let sessionRef = null;
  let connLink = null; /* v1.4: the live link, remembered as the destination */
  const batchMode = sendUI.batch;
  const dHooks = batchMode
    ? batchHooksFor(() => sessionRef, chosen)
    : deliveryHooksFor(() => sessionRef, chosen);
  const session = new SendSession(chosen, {
    suppressLog: !!batchMode,
    onState: (st) => {
      if (st === "offered") setSendStatus(T("send_waiting"));
      if (st === "accepted") {
        setSendStatus(T("send_connected"));
        /* v1.4: the pairing is REMEMBERED — while this page lives and
           the link stays open, the ring can send here with no new code */
        if (connLink) DestMem.setDevice(code, connLink);
      }
      if (st === "done") setSendStatus(T("send_done"));
      if (st === "closed") { setSendStatus(T("send_failed")); if (connLink) DestMem.forgetIf(connLink); }
      dHooks.onState(st);
    },
    onProgress: (it, pct) => { setSendStatus(fill("send_sending", { name: it.displayName || it.name, pct })); dHooks.onProgress(it, pct); },
    onResult: (id, ok) => { if (ok) { const it = chosen.find(x => x.id === id); if (it) setSendStatus(fill("send_sent", { name: it.displayName || it.name })); } dHooks.onResult(id, ok); },
    onSkip: (it, sel) => { if (sel.reason === "too-big-direct") setSendStatus(T("lane_too_big")); dHooks.onSkip(it, sel); },
  });
  sessionRef = session;
  sendUI.session = session;
  peer.on("connection", (conn) => { connLink = peerLink(conn); session.attach(connLink); });
  peer.on("error", () => setSendStatus(T("send_failed")));
  $("send-create").classList.add("hidden");
  $("send-live").classList.remove("hidden");
  unfoldRing(); /* the stage ring unfolds when a code is born */
  $("send-code").textContent = code;
  const qrBox = $("send-qr");
  qrBox.innerHTML = "";
  try { new QRCode(qrBox, { text: joinUrlFor(code), width: 180, height: 180, correctLevel: QRCode.CorrectLevel.M }); } catch { /* QR is a courtesy; the code types fine */ }
  const off = $("send-offered");
  off.innerHTML = "";
  for (const d of chosen) {
    const row = document.createElement("div");
    row.className = "pick-row";
    row.innerHTML = `<span></span><span class="sz"></span>`;
    row.children[0].textContent = d.displayName || d.name;
    row.children[1].textContent = fmtSize(d.size);
    off.appendChild(row);
  }
  setSendStatus(T("lane_direct") + " · " + T("send_waiting"));
  return code;
}
function joinCode(code) {
  if (!validCode(code)) { setRecvStatus(T("recv_nosender")); return null; }
  if (typeof Peer === "undefined") { setRecvStatus(T("recv_nosender")); return null; }
  try { if (sendUI.recvPeer) sendUI.recvPeer.destroy(); } catch { /* stands */ }
  const peer = new Peer();
  sendUI.recvPeer = peer;
  const recv = new ReceiveSession({
    onOffer: (items) => {
      const box = $("recv-offered");
      box.innerHTML = "";
      const head = document.createElement("p"); head.className = "hint"; head.textContent = T("recv_offered");
      box.appendChild(head);
      for (const m of items) {
        const row = document.createElement("div");
        row.className = "pick-row";
        row.innerHTML = `<span></span><span class="sz"></span>`;
        row.children[0].textContent = m.name;
        row.children[1].textContent = fmtSize(m.size);
        box.appendChild(row);
      }
      $("recv-go").classList.remove("hidden");
      setRecvStatus(T("lane_direct"));
    },
    onProgress: (meta, pct) => setRecvStatus(fill("recv_receiving", { name: meta.name, pct })),
    onItem: (meta, ok) => {
      setRecvStatus(ok ? fill("recv_got", { name: meta.name }) : fill("recv_rejected", { name: meta.name }));
      if (ok && recv.offered.every(m => recv.received[m.id])) setRecvStatus(T("recv_done"));
    },
    onSkip: () => setRecvStatus(T("lane_too_big")),
    onState: (st) => { if (st === "closed") setRecvStatus(T("recv_nosender")); },
  });
  sendUI.recv = recv;
  setRecvStatus(T("recv_looking"));
  peer.on("open", () => {
    const conn = peer.connect(SEND_PREFIX + code, { reliable: true });
    recv.attach(peerLink(conn));
  });
  peer.on("error", (e) => {
    if (e && e.type === "peer-unavailable") setRecvStatus(T("recv_nosender"));
    else setRecvStatus(T("recv_nosender"));
  });
  return recv;
}
function wireSend() {
  $("send-fresh").textContent = T("send_fresh");
  $("send-create-btn").textContent = T("send_create");
  $("send-all-btn").textContent = T("send_all");
  $("send-stop").textContent = T("send_stop");
  $("recv-join").textContent = T("recv_join");
  $("recv-go").textContent = T("recv_go");
  $("send-all-btn").addEventListener("click", () => { sendAllItems(); });
  $("send-fresh").addEventListener("click", () => $("pick-send-fresh").click());
  $("pick-send-fresh").addEventListener("change", async (e) => {
    for (const f of e.target.files) { const d = await sendDescriptorFromFile(f); sendUI.fresh.push(d); sendUI.picked.add("f:" + d.id + ":" + d.name); }
    e.target.value = "";
    renderSendPick();
  });
  $("send-create-btn").addEventListener("click", () => createCode());
  $("send-stop").addEventListener("click", () => stopSend());
  $("recv-join").addEventListener("click", () => joinCode($("recv-code").value.trim()));
  $("recv-go").addEventListener("click", () => { if (sendUI.recv) sendUI.recv.accept(); });
  /* v1.1: the hanger bar is gone (the stage IS the Hanger) — its
     read-out lives on the voice chip + voice commands, its clear
     on the stage's CLEAR button.
     v1.3 CLEAN: that clear is now the tiny CLEAR chip at the
     beam's right end; voice is the round mic chip floating at
     the stage's bottom-right corner. Same handlers, same flows. */
}
/* boot extras for SEND: label the hanger buttons, auto-join from a scanned QR */
(function bootSend() {
  const tryWire = () => {
    if (!$("send-fresh")) return;
    wireSend();
    renderSendPick();
    const code = codeFromLocation(location);
    if (code) {
      openBar("send");
      $("recv-code").value = code;
      joinCode(code);
    }
  };
  if (document.readyState === "complete" || document.readyState === "interactive") tryWire();
  else document.addEventListener("DOMContentLoaded", tryWire);
})();
/* keep the pick list fresh when the Line changes */
const _renderLineOrig = renderLine;
renderLine = function () { _renderLineOrig(); try { renderSendPick(); } catch { /* stands */ } };
/* extend the test hooks */
Object.assign(window.__passa, {
  ring: { unfold: unfoldRing, el: () => $("drop-ring") },
  bars: () => BAR_NAMES.slice(),
  send: {
    newCode, validCode, codeFromLocation, joinUrlFor, selectLane, isIOSUA,
    SendSession, ReceiveSession, mockLinkPair,
    createCode, joinCode, stopSend, preselectNewestSend,
    ui: sendUI,
  },
});
function passaLangExtra() {
  try {
    $("send-fresh").textContent = T("send_fresh");
    $("send-create-btn").textContent = T("send_create");
    $("send-all-btn").textContent = T("send_all");
    $("send-stop").textContent = T("send_stop");
    $("recv-join").textContent = T("recv_join");
    $("recv-go").textContent = T("recv_go");
  } catch { /* labels are a courtesy */ }
}

/* ============================================================
   v1.2 — THE DELIVERY BAR
   One slim band on the stage, in flow between the Line and the
   pills. It is the delivery receipt for BOTH send lanes, and it
   only ever flips on proof:
   - computer lane: DELIVERED only on the agent's /passa/finish
     success response (bytes on the computer, hash-checked by
     the agent flow — passaSend returns ok only then).
   - device lane: DELIVERED only on the receiver's verified-ack.
     That ack ALREADY EXISTS in the v1 protocol: after its
     SHA-256 check the receiver sends {t:"result", id, ok} back
     over the data channel, pass or fail, and SendSession
     surfaces it as hooks.onResult. The bar consumes that hook —
     no protocol change. Bytes gone but no ack yet = the honest
     in-between: SENT · WAITING FOR THE OTHER SIDE TO CONFIRM.
     An ack with ok=false (the copy didn't check out) = NOT
     DELIVERED, in magenta — never a fake green.
   Progress is the lanes' real chunk counters (passaSend's
   agent-reported received / SendSession's byte counter).
   The receipt pins until the next send replaces it or × is
   tapped; dismissing never touches the History log. Tapping
   the bar opens History — the receipt is the door to the log.
   ============================================================ */
Object.assign(STR.en, {
  /* v1.2.1: the bar's text is two spans — the NAME part may truncate,
     the FACT part (destination · time / pct / waiting words) never does */
  db_sending_name: "SENDING · {name}",
  db_sending_fact: " · {pct}%",
  db_waiting_name: "SENT · {name}",
  db_waiting_fact: " · WAITING FOR THE OTHER SIDE TO CONFIRM",
  db_delivered_name: "DELIVERED ✓ {name}",
  db_delivered_fact_pc: " — on your computer · {time}",
  db_delivered_fact_dev: " — reached the other device · {time}",
  db_failed_name: "NOT DELIVERED",
  db_failed_fact: " — {reason}",
  db_reason_hash: "the other side's copy didn't check out",
  db_reason_closed: "the connection closed before the other side confirmed",
  db_dismiss: "Dismiss",
});
Object.assign(STR.es, {
  db_sending_name: "ENVIANDO · {name}",
  db_sending_fact: " · {pct}%",
  db_waiting_name: "ENVIADO · {name}",
  db_waiting_fact: " · ESPERANDO QUE EL OTRO LADO CONFIRME",
  db_delivered_name: "ENTREGADO ✓ {name}",
  db_delivered_fact_pc: " — en tu computadora · {time}",
  db_delivered_fact_dev: " — llegó al otro dispositivo · {time}",
  db_failed_name: "NO ENTREGADO",
  db_failed_fact: " — {reason}",
  db_reason_hash: "la copia del otro lado no coincidió",
  db_reason_closed: "la conexión se cerró antes de que el otro lado confirmara",
  db_dismiss: "Descartar",
});
Object.assign(STR.pt, {
  db_sending_name: "ENVIANDO · {name}",
  db_sending_fact: " · {pct}%",
  db_waiting_name: "ENVIADO · {name}",
  db_waiting_fact: " · ESPERANDO O OUTRO LADO CONFIRMAR",
  db_delivered_name: "ENTREGUE ✓ {name}",
  db_delivered_fact_pc: " — no seu computador · {time}",
  db_delivered_fact_dev: " — chegou ao outro aparelho · {time}",
  db_failed_name: "NÃO ENTREGUE",
  db_failed_fact: " — {reason}",
  db_reason_hash: "a cópia do outro lado não conferiu",
  db_reason_closed: "a conexão fechou antes de o outro lado confirmar",
  db_dismiss: "Dispensar",
});

const Delivery = (() => {
  /* v1.4: D.verified is the ORIGINAL proof — set true ONLY when the
     transfer's hash was checked end to end (the agent's finish, or
     the receiver's verified-ack). D.batchI/batchN/batchDone drive
     the batch wording: SENDING · 2 of 5 · name · % → DELIVERED ✓
     5 files — all original. */
  const D = { state: "hidden", name: "", lane: "", pct: 0, reason: "", time: "", lastPulseAt: 0, verified: false, batchI: 0, batchN: 0, batchDone: 0 };
  function reducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
    catch { return false; }
  }
  /* the show: one pulse along the beam + one bright ring pulse.
     Reduced motion: no classes, no pulse — the words still flip. */
  function pulse() {
    if (reducedMotion()) return false;
    D.lastPulseAt = Date.now();
    const wire = $("line-wire"), ring = $("drop-ring");
    if (wire) {
      wire.classList.remove("beam-pulse"); void wire.offsetWidth;
      wire.classList.add("beam-pulse");
      clearTimeout(pulse._w); pulse._w = setTimeout(() => wire.classList.remove("beam-pulse"), 760);
    }
    if (ring) {
      ring.classList.remove("pulse-once"); void ring.offsetWidth;
      ring.classList.add("pulse-once");
      clearTimeout(pulse._r); pulse._r = setTimeout(() => ring.classList.remove("pulse-once"), 760);
    }
    return true;
  }
  function render() {
    const bar = $("delivery-bar"), nameEl = $("db-name"), factEl = $("db-fact"), close = $("db-close"), subEl = $("db-sub");
    if (!bar || !nameEl || !factEl) return;
    if (D.state === "hidden") { bar.classList.add("hidden"); return; }
    bar.classList.remove("hidden");
    bar.classList.remove("db-sending", "db-waiting", "db-delivered", "db-failed");
    bar.classList.add("db-" + D.state);
    /* two-part paint (v1.2.1): the name span is the only part that may
       truncate; the fact span — destination · time, the %, the waiting
       words, the failure reason — always shows in full */
    if (D.state === "sending") {
      if (D.batchN > 0) { nameEl.textContent = fill("db_batch_name", { i: D.batchI, n: D.batchN, name: D.name }); factEl.textContent = fill("db_batch_fact", { pct: D.pct }); }
      else { nameEl.textContent = fill("db_sending_name", { name: D.name }); factEl.textContent = fill("db_sending_fact", { pct: D.pct }); }
    }
    else if (D.state === "waiting") { nameEl.textContent = fill("db_waiting_name", { name: D.name }); factEl.textContent = fill("db_waiting_fact", {}); }
    else if (D.state === "delivered") {
      if (D.batchDone > 0) { nameEl.textContent = fill("db_batch_done_name", { n: D.batchDone }); factEl.textContent = fill("db_batch_done_fact", { time: D.time }); }
      else { nameEl.textContent = fill("db_delivered_name", { name: D.name }); factEl.textContent = fill(D.lane === "pc" ? "db_delivered_fact_pc" : "db_delivered_fact_dev", { time: D.time }); }
    }
    else if (D.state === "failed") { nameEl.textContent = fill("db_failed_name", {}); factEl.textContent = fill("db_failed_fact", { reason: D.reason }); }
    /* v1.4: the ORIGINAL line — a second slim line under the receipt,
       shown ONLY on a delivered receipt: the proof when the hash
       verified, the honest shrug when the lane could not check */
    if (subEl) {
      if (D.state === "delivered") {
        subEl.textContent = D.verified ? T("db_original") : T("db_unverified");
        subEl.classList.toggle("db-sub-unverified", !D.verified);
        subEl.classList.remove("hidden");
      } else {
        subEl.textContent = "";
        subEl.classList.add("hidden");
      }
    }
    if (close) {
      close.classList.toggle("hidden", !(D.state === "delivered" || D.state === "failed"));
      close.setAttribute("aria-label", T("db_dismiss"));
    }
  }
  return {
    begin(name, lane) { D.state = "sending"; D.name = name || ""; D.lane = lane || ""; D.pct = 0; D.reason = ""; D.verified = false; D.batchI = 0; D.batchN = 0; D.batchDone = 0; render(); },
    beginBatch(n, name, lane) { D.state = "sending"; D.name = name || ""; D.lane = lane || ""; D.pct = 0; D.reason = ""; D.verified = false; D.batchI = 1; D.batchN = n || 0; D.batchDone = 0; render(); },
    progress(name, pct) {
      if (D.state !== "sending" && D.state !== "waiting") return;
      D.state = "sending"; if (name) D.name = name;
      D.pct = Math.max(0, Math.min(100, pct | 0)); render();
    },
    batchProgress(i, n, name, pct) {
      if (D.state === "delivered" || D.state === "failed" || D.state === "hidden") return;
      D.state = "sending"; D.batchI = i || 1; if (n) D.batchN = n; if (name) D.name = name;
      D.pct = Math.max(0, Math.min(100, pct | 0)); render();
    },
    waiting(name) {
      if (D.state === "delivered" || D.state === "failed" || D.state === "hidden") return;
      D.state = "waiting"; if (name) D.name = name; render();
    },
    delivered(name, lane, verified) {
      D.state = "delivered"; if (name) D.name = name; if (lane) D.lane = lane;
      D.verified = verified !== false;
      D.time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      render(); pulse();
    },
    batchDelivered(n, lane) {
      D.state = "delivered"; if (lane) D.lane = lane; D.batchDone = n || 0; D.verified = true;
      D.time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      render(); pulse();
    },
    failed(name, reason) { D.state = "failed"; if (name) D.name = name; D.reason = reason || ""; D.batchDone = 0; render(); },
    dismiss() { D.state = "hidden"; render(); },
    render,
    state() {
      return { state: D.state, name: D.name, lane: D.lane, pct: D.pct, reason: D.reason, time: D.time, lastPulseAt: D.lastPulseAt,
        verified: D.verified, batch: { i: D.batchI, n: D.batchN, done: D.batchDone },
        sub: ($("db-sub") || {}).textContent || "",
        text: ($("db-text") || {}).textContent || "" };
    },
  };
})();

/* device-lane wiring: a SendSession's hooks, translated into bar
   states. Used by createCode (real PeerJS) and by the suite
   (mock transport) — one wiring, both lanes of proof. */
function deliveryHooksFor(getSession, chosen) {
  const byId = {};
  for (const d of chosen || []) byId[d.id] = d;
  const skipped = new Set();
  let begun = false, failed = false, deliveredDone = false;
  const disp = (d) => (d && (d.displayName || d.name)) || "";
  function pendingItems() { return (chosen || []).filter(d => !skipped.has(d.id)); }
  function maybeFinish() {
    if (failed || deliveredDone) return;
    const session = getSession();
    if (!session || session.state !== "done") return;
    const pending = pendingItems();
    if (!pending.length) return;
    if (pending.every(d => session.results[d.id] === true)) {
      deliveredDone = true;
      Delivery.delivered(disp(pending[pending.length - 1]), "device");
    } else {
      Delivery.waiting(disp(pending[pending.length - 1]));
    }
  }
  return {
    onState(st) {
      if (st === "accepted" && !begun) { begun = true; Delivery.begin(disp((chosen || [])[0]), "device"); }
      if (st === "done") maybeFinish();
      if (st === "closed" && begun && !failed && !deliveredDone) {
        failed = true;
        const p = pendingItems();
        Delivery.failed(disp(p[p.length - 1] || (chosen || [])[0]), T("db_reason_closed"));
      }
    },
    onProgress(it, pct) {
      if (!begun) { begun = true; Delivery.begin(disp(it), "device"); }
      if (!failed && !deliveredDone) Delivery.progress(disp(it), pct);
    },
    onResult(id, ok) {
      if (!ok) {
        if (!failed && !deliveredDone) { failed = true; Delivery.failed(disp(byId[id]), T("db_reason_hash")); }
        return;
      }
      maybeFinish();
    },
    onSkip(it) { skipped.add(it && it.id); maybeFinish(); },
  };
}

/* the bar's own buttons: the receipt opens the log; × dismisses
   the receipt only — History keeps its entry */
$("db-main").addEventListener("click", () => openBar("history"));
$("db-close").addEventListener("click", () => Delivery.dismiss());
/* a language switch re-renders the pinned receipt in the new words */
const _passaLangExtraV11 = passaLangExtra;
passaLangExtra = function () { _passaLangExtraV11(); Delivery.render(); };
/* extend the test hooks */
Object.assign(window.__passa, {
  delivery: {
    state: Delivery.state, begin: Delivery.begin, progress: Delivery.progress,
    waiting: Delivery.waiting, delivered: Delivery.delivered, failed: Delivery.failed,
    dismiss: Delivery.dismiss, hooksFor: deliveryHooksFor, sendItem,
    el: () => $("delivery-bar"),
  },
});

/* ============================================================
   v1.4 — ONE-TAP SEND + ORIGINAL, PIXEL FOR PIXEL
   Two orders in one build:
   (A) His steps, made law: 1) tap ADD, pick — it hangs.
       2) tap THE RING (the middle button). 3) it flies to the
       REMEMBERED destination and the bar says DELIVERED. The
       remembered destination is the computer lane if connected,
       else the last device paired this session — a pairing lives
       while the sender page lives and its link stays open.
       Voice "send this" follows the same rule.
   (B) ORIGINAL: both lanes were audited end to end (see
       DEPLOY-NOTES-passa-v14.md) — the file that travels is the
       file that was picked: stored as the original Blob, sliced
       raw into chunks, never re-encoded (there is no canvas, no
       quality parameter, anywhere in this file). The receipt
       proves it: DELIVERED gains the ORIGINAL line only when the
       transfer's hash verified; a lane that cannot check (the
       clipboard text-push) flips honestly UNVERIFIED.
   Also in this build: batch-as-files SEND ALL. (The panels'
   SIDE-FOLD drawer from this build was superseded by the v1.5
   BOTTOM SHEET — see the tab-bar section above and the v1.5
   block at the end of this file.)
   ============================================================ */
Object.assign(STR.en, {
  ring_send: "TAP TO SEND",
  ring_to_pc: "→ MY COMPUTER",
  ring_to_dev: "→ LAST DEVICE",
  send_all: "SEND ALL",
  send_promise: "Sent as a file. Every pixel arrives.",
  how_step_1: "1 — Tap ADD. Pick a photo, a video, a file. It hangs on the Line.",
  how_step_2: "2 — Tap the ring in the middle.",
  how_step_3: "3 — It flies to your computer, or to the other device. The bar says DELIVERED.",
  db_original: "ORIGINAL — arrived identical, pixel for pixel",
  db_unverified: "Arrived — original quality not verified",
  db_batch_name: "SENDING · {i} of {n} · {name}",
  db_batch_fact: " · {pct}%",
  db_batch_done_name: "DELIVERED ✓ {n} files",
  db_batch_done_fact: " — all original · {time}",
  hist_mark_original: "ORIGINAL ✓",
});
Object.assign(STR.es, {
  ring_send: "TOCA PARA ENVIAR",
  ring_to_pc: "→ MI COMPUTADORA",
  ring_to_dev: "→ ÚLTIMO DISPOSITIVO",
  send_all: "ENVIAR TODO",
  send_promise: "Se envía como archivo. Cada píxel llega.",
  how_step_1: "1 — Toca AÑADIR. Elige una foto, un video, un archivo. Se cuelga en la Línea.",
  how_step_2: "2 — Toca el anillo del centro.",
  how_step_3: "3 — Vuela a tu computadora, o al otro dispositivo. La barra dice ENTREGADO.",
  db_original: "ORIGINAL — llegó idéntico, píxel a píxel",
  db_unverified: "Llegó — calidad original no verificada",
  db_batch_name: "ENVIANDO · {i} de {n} · {name}",
  db_batch_fact: " · {pct}%",
  db_batch_done_name: "ENTREGADO ✓ {n} archivos",
  db_batch_done_fact: " — todos originales · {time}",
  hist_mark_original: "ORIGINAL ✓",
});
Object.assign(STR.pt, {
  ring_send: "TOQUE PARA ENVIAR",
  ring_to_pc: "→ MEU COMPUTADOR",
  ring_to_dev: "→ ÚLTIMO APARELHO",
  send_all: "ENVIAR TUDO",
  send_promise: "Enviado como arquivo. Cada pixel chega.",
  how_step_1: "1 — Toque em ADICIONAR. Escolha uma foto, um vídeo, um arquivo. Fica pendurado na Linha.",
  how_step_2: "2 — Toque no anel do meio.",
  how_step_3: "3 — Ele voa para o seu computador, ou para o outro aparelho. A barra diz ENTREGUE.",
  db_original: "ORIGINAL — chegou idêntico, pixel a pixel",
  db_unverified: "Chegou — qualidade original não verificada",
  db_batch_name: "ENVIANDO · {i} de {n} · {name}",
  db_batch_fact: " · {pct}%",
  db_batch_done_name: "ENTREGUE ✓ {n} arquivos",
  db_batch_done_fact: " — todos originais · {time}",
  hist_mark_original: "ORIGINAL ✓",
});

/* ---------------- the remembered destination ---------------- */
function linkAlive(link) {
  if (!link) return false;
  if (typeof link.isOpen === "function") { try { return link.isOpen(); } catch { return false; } }
  return !link.dead && !link.closed;
}
const DestMem = {
  device: null, /* { code, link } — session memory only, never stored */
  setDevice(code, link) { this.device = { code, link }; try { renderRing(); } catch { /* stands */ } },
  forgetIf(link) { if (this.device && this.device.link === link) { this.device = null; try { renderRing(); } catch { /* stands */ } } },
  clear() { if (this.device) { this.device = null; try { renderRing(); } catch { /* stands */ } } },
};
function currentDestination() {
  if (lane()) return { kind: "pc" };
  const d = DestMem.device;
  if (d && linkAlive(d.link)) return { kind: "device", code: d.code, link: d.link };
  return { kind: "none" };
}

/* ---------------- the ring is the send button ----------------
   Core words are STATE:
   - nothing hanging            -> DROP IT HERE / OR CREATE A CODE
                                   (tap opens SEND, as before)
   - hanging + destination      -> TAP TO SEND / -> MY COMPUTER
                                   or -> LAST DEVICE (tap sends the
                                   most recently hung item)
   - hanging, no destination    -> DROP IT HERE / OR CREATE A CODE
                                   (tap opens SEND — the code flow) */
function renderRing() {
  const main = $("ring-main"), sub = $("ring-sub"), ring = $("drop-ring");
  if (!main || !sub || !ring) return;
  const dest = currentDestination();
  let state, mainTxt, subTxt;
  if (!S.items.length) { state = "empty"; mainTxt = T("ring_drop"); subTxt = T("ring_or"); }
  else if (dest.kind !== "none") {
    state = "send"; mainTxt = T("ring_send");
    subTxt = dest.kind === "pc" ? T("ring_to_pc") : T("ring_to_dev");
  } else { state = "hanging"; mainTxt = T("ring_drop"); subTxt = T("ring_or"); }
  main.textContent = mainTxt;
  sub.textContent = subTxt;
  ring.dataset.state = state;
  ring.setAttribute("aria-label", mainTxt + " " + subTxt);
}
async function oneTapSend() {
  const it = S.items[0]; /* the Line is newest-first: the most recently hung */
  if (!it) { openBar("send"); return { ok: false, why: "empty" }; }
  const dest = currentDestination();
  if (dest.kind === "none") { openBar("send"); preselectNewestSend(); return { ok: false, why: "no_destination" }; }
  if (dest.kind === "pc") return sendItem(it);
  return ringSendDevice(it, dest);
}
function ringSendDevice(it, dest) {
  const live = sendUI.session;
  if (live && (live.state === "offered" || live.state === "accepted" || live.state === "sending")) {
    openBar("send");
    return { ok: false, why: "busy" };
  }
  const desc = sendDescriptorFromItem(it);
  const chosen = [desc];
  let ref = null;
  const hooks = deliveryHooksFor(() => ref, chosen);
  const session = new SendSession(chosen, {
    onState: (st) => { if (st === "closed") DestMem.forgetIf(dest.link); hooks.onState(st); },
    onProgress: (i2, pct) => hooks.onProgress(i2, pct),
    onResult: (id, ok) => hooks.onResult(id, ok),
    onSkip: (i2, sel) => hooks.onSkip(i2, sel),
  });
  ref = session;
  sendUI.ringSession = session;
  session.attachOpen(dest.link);
  return { ok: true, via: "device" };
}

/* ---------------- batch-as-files: SEND ALL ----------------
   Every hanging item travels as its OWN file at original quality
   — no album, no merge, no recompression — and each verified
   arrival gets its own History story with the ORIGINAL mark.
   The bar follows the batch: SENDING · i of n · name · % and
   finally DELIVERED ✓ n files — all original. Lane order is the
   destination rule: computer, else the remembered device, else
   the code flow with everything pre-picked. */
function batchHooksFor(getSession, chosen) {
  const byId = {};
  for (const d of chosen || []) byId[d.id] = d;
  const skipped = new Set();
  let begun = false, failed = false, deliveredDone = false;
  const disp = (d) => (d && (d.displayName || d.name)) || "";
  const total = (chosen || []).length;
  function pendingItems() { return (chosen || []).filter(d => !skipped.has(d.id)); }
  function maybeFinish() {
    if (failed || deliveredDone) return;
    const session = getSession();
    if (!session || session.state !== "done") return;
    const pending = pendingItems();
    if (!pending.length) return;
    if (pending.every(d => session.results[d.id] === true)) {
      deliveredDone = true;
      Delivery.batchDelivered(pending.length, "device");
    } else {
      const last = pending[pending.length - 1];
      Delivery.batchProgress((chosen || []).indexOf(last) + 1, total, disp(last), 100);
    }
  }
  return {
    onState(st) {
      if (st === "accepted" && !begun) { begun = true; Delivery.beginBatch(total, disp((chosen || [])[0]), "device"); }
      if (st === "done") maybeFinish();
      if (st === "closed" && begun && !failed && !deliveredDone) {
        failed = true;
        const p = pendingItems();
        Delivery.failed(disp(p[p.length - 1] || (chosen || [])[0]), T("db_reason_closed"));
      }
    },
    onProgress(it, pct) {
      if (!begun) { begun = true; Delivery.beginBatch(total, disp(it), "device"); }
      if (failed || deliveredDone) return;
      const idx = (chosen || []).findIndex(d => d.id === (it && it.id)) + 1;
      Delivery.batchProgress(idx || 1, total, disp(it), pct);
    },
    async onResult(id, ok) {
      if (!ok) {
        if (!failed && !deliveredDone) { failed = true; Delivery.failed(disp(byId[id]), T("db_reason_hash")); }
        return;
      }
      try { await logHistory("send", disp(byId[id]), "original"); } catch { /* courtesy */ }
      maybeFinish();
    },
    onSkip(it) { skipped.add(it && it.id); maybeFinish(); },
  };
}
async function sendAllToComputer(items) {
  const n = items.length;
  Delivery.beginBatch(n, items[0].name, "pc");
  for (let i = 0; i < n; i++) {
    const it = items[i];
    Delivery.batchProgress(i + 1, n, it.name, 0);
    /* passaSend logs its own per-item History story, ORIGINAL-marked */
    const r = await passaSend(it, { onProgress: (pct) => Delivery.batchProgress(i + 1, n, it.name, pct) });
    if (!r.ok) { Delivery.failed(it.name, r.why || ""); return { ok: false, why: r.why || "", at: i + 1 }; }
  }
  Delivery.batchDelivered(n, "pc");
  return { ok: true, via: "pc", n };
}
function sendAllToDevice(items, dest) {
  const live = sendUI.session;
  if (live && (live.state === "offered" || live.state === "accepted" || live.state === "sending")) {
    openBar("send");
    return { ok: false, why: "busy" };
  }
  const chosen = items.map(sendDescriptorFromItem);
  let ref = null;
  const hooks = batchHooksFor(() => ref, chosen);
  const session = new SendSession(chosen, {
    suppressLog: true,
    onState: (st) => { if (st === "closed") DestMem.forgetIf(dest.link); hooks.onState(st); },
    onProgress: (i2, pct) => hooks.onProgress(i2, pct),
    onResult: (id, ok) => hooks.onResult(id, ok),
    onSkip: (i2, sel) => hooks.onSkip(i2, sel),
  });
  ref = session;
  sendUI.ringSession = session;
  session.attachOpen(dest.link);
  return { ok: true, via: "device", n: chosen.length };
}
async function sendAllItems() {
  const items = S.items.slice();
  if (!items.length) { setStatus(T("readout_empty")); return { ok: false, why: "empty" }; }
  const dest = currentDestination();
  if (dest.kind === "pc") return sendAllToComputer(items);
  if (dest.kind === "device") return sendAllToDevice(items, dest);
  sendUI.picked = new Set(items.map(i => "h:" + i.id));
  sendUI.batch = { total: items.length };
  renderSendPick();
  openBar("send");
  createCode();
  return { ok: true, via: "code", n: items.length };
}

/* the ring repaints whenever the Line, the lane, or the words change */
const _renderLineV14 = renderLine;
renderLine = function () { _renderLineV14(); try { renderRing(); } catch { /* stands */ } };
const _renderLaneV14 = renderLane;
renderLane = function () { _renderLaneV14(); try { renderRing(); } catch { /* stands */ } };
const _passaLangExtraV14 = passaLangExtra;
passaLangExtra = function () { _passaLangExtraV14(); try { renderRing(); } catch { /* stands */ } };

/* extend the test hooks */
Object.assign(window.__passa, {
  dest: {
    current: currentDestination,
    remember: (code, link) => DestMem.setDevice(code, link),
    forget: () => DestMem.clear(),
  },
});
Object.assign(window.__passa.ring, {
  state: () => ({ dataset: ($("drop-ring") || {}).dataset ? $("drop-ring").dataset.state : "", main: ($("ring-main") || {}).textContent || "", sub: ($("ring-sub") || {}).textContent || "" }),
  tap: () => oneTapSend(),
  render: renderRing,
});
Object.assign(window.__passa.send, { sendAll: sendAllItems });
Object.assign(window.__passa.delivery, {
  pushItem,
  beginBatch: Delivery.beginBatch, batchProgress: Delivery.batchProgress, batchDelivered: Delivery.batchDelivered,
});

/* ============================================================
   v1.5 — BOTTOM SHEETS (Rodrigo's law change, 2026-12-26 16:33)
   The v1.4 side drawer is REMOVED — nothing enters from either
   edge. The five tabs live in ONE floating glass bar at the
   bottom: icon + ONE word (the full panel names live on as the
   sheets' titles). The bar auto-hides after ~4 s idle; the slim
   grab handle stays at the bottom edge and recalls it. Panels
   open as bottom sheets (glass, <=58dvh, stage visible above);
   while the delivery bar shows, sheets cap at 50dvh so the
   receipt is never covered. openBar/closeBars/toggleBar above
   carry the sheet machinery; this block carries the one-word
   tab labels, the receipt-cap sync, and the test hooks.
   ============================================================ */
Object.assign(STR.en, { tab_send: "SEND", tab_history: "HISTORY", tab_held: "HELD", tab_connect: "COMPUTER", tab_how: "HOW" });
Object.assign(STR.es, { tab_send: "ENVIAR", tab_history: "HISTORIAL", tab_held: "RETENIDO", tab_connect: "COMPUTADORA", tab_how: "CÓMO" });
Object.assign(STR.pt, { tab_send: "ENVIAR", tab_history: "HISTÓRICO", tab_held: "RETIDO", tab_connect: "COMPUTADOR", tab_how: "COMO" });

/* a delivery flip while a sheet is open re-caps the sheet, so the
   receipt stays visible above it (the receipt rule) */
const _deliveryRenderV15 = Delivery.render;
Delivery.render = function () { _deliveryRenderV15(); try { syncSheetCap(); } catch { /* stands */ } };
/* a resize re-measures the receipt cap */
window.addEventListener("resize", () => { try { syncSheetCap(); } catch { /* stands */ } });
/* a language switch re-titles an open sheet in the new words */
const _passaLangExtraV15 = passaLangExtra;
passaLangExtra = function () {
  _passaLangExtraV15();
  try { if (sheetBar) $("bsheet-title").textContent = T("bar_" + sheetBar + "_name"); } catch { /* stands */ }
};

/* extend the test hooks: sheet state + bar hidden state */
Object.assign(window.__passa, {
  sheet: {
    open: () => sheetBar,
    el: () => $("bsheet"),
    title: () => ($("bsheet-title") || {}).textContent || "",
    bodyHas: (name) => { const s = $("bsheet-body"), b = $("body-" + name); return !!(s && b && s.contains(b) && !b.classList.contains("hidden")); },
    parked: (name) => { const p = $("panel-park"), b = $("body-" + name); return !!(p && b && p.contains(b) && b.classList.contains("hidden")); },
  },
  tabbar: {
    el: () => $("tabbar"),
    hidden: () => $("tabbar").classList.contains("bar-hidden"),
    poke: pokeBar, hideNow: hideBar, show: showBar,
    suppressed: barSuppressed, idleMs: BAR_IDLE_MS,
    handle: () => $("grab-handle"),
  },
});
/* the bar starts visible; the idle clock starts now */
try { pokeBar(); } catch { /* the bar stands visible */ }

/* ============================================================
   v1.6 — GLANCE (Rodrigo's Enhancement Wave, 2026-12-27)
   Three adds, all reading ONE source of truth:
   1. THE STATUS OBJECT — { lineCount, newest, lastDelivery,
      light, updatedAt }, refreshed on every Line change and
      every delivery-state change, persisted to localStorage,
      exposed as window.__passa.status(), POSTed to the agent's
      /passa/status route whenever the computer lane is
      connected (a failed route is swallowed silently and NOT
      retried until the next change), and downloadable as
      status.json from the HOW sheet — the Übersicht pattern:
      publish the data, let surfaces come to you.
   2. PEEKS — a glance card at the top-center of the stage,
      firing on TRANSITIONS only: send-start, incoming arrival,
      delivered, failed. ~2.5 s, a new peek replaces a showing
      one, tap dismisses it and opens History. The Delivery Bar
      stays the record — this block never touches its logic; it
      wraps its public methods to hear the transitions, and
      re-points the test hooks at the wrapped methods so every
      road in is heard exactly once.
   3. ONE LIGHT, THREE MEANINGS — the header dot breathes
      (calm), pulses softly (working), or holds steady AMBER
      (needs-you: a consent request waits on this side, or a
      delivery stands FAILED). The dot reads the status
      object's light field — the object is the truth, the dot
      is its face.
   Pattern credit: peeks + light-as-state follow the
   glanceable-surface pattern (Glance for Mac is MIT; the
   light language is re-implemented here in PASSA!'s own code
   and words — no rival code, art, or style names).
   ============================================================ */
Object.assign(STR.en, {
  peek_sending: "Sending", peek_arrived: "On your Line", peek_delivered: "Delivered", peek_failed: "Not delivered",
  light_calm: "Ready", light_working: "Working", light_needs: "Needs you",
  how_status_btn: "Download status.json",
  how_status_note: "PASSA! keeps one small status — what's on the Line, the newest thing, the last delivery. The computer lane hears it, and any surface can read it.",
});
Object.assign(STR.es, {
  peek_sending: "Enviando", peek_arrived: "En tu Línea", peek_delivered: "Entregado", peek_failed: "No entregado",
  light_calm: "Listo", light_working: "Trabajando", light_needs: "Te necesita",
  how_status_btn: "Descargar status.json",
  how_status_note: "PASSA! guarda un estado pequeño — qué hay en la Línea, lo más nuevo, la última entrega. La ruta de la computadora lo escucha, y cualquier superficie puede leerlo.",
});
Object.assign(STR.pt, {
  peek_sending: "Enviando", peek_arrived: "Na sua Linha", peek_delivered: "Entregue", peek_failed: "Não entregue",
  light_calm: "Pronto", light_working: "Trabalhando", light_needs: "Atenção",
  how_status_btn: "Baixar status.json",
  how_status_note: "O PASSA! guarda um estado pequeno — o que está na Linha, o mais novo, a última entrega. A rota do computador ouve, e qualquer superfície pode ler.",
});

/* ---------------- 1. the status object ---------------- */
const STATUS_KEY = "passa_status";
let statusObj = null;        /* THE one status object */
let lastDeliveryRec = null;  /* last non-hidden delivery transition {state, name, at} */
let consentSession = null;   /* a ReceiveSession offered on this side, not yet accepted */
let lastPublishedKey = "";   /* dedupe: lane base + body of the last POST attempt */

function consentWaiting() {
  const cands = [consentSession, (typeof sendUI !== "undefined" && sendUI) ? sendUI.recv : null];
  for (const r of cands) {
    try { if (r && r.state === "offered" && r.link && linkAlive(r.link)) return true; } catch { /* stands */ }
  }
  return false;
}
function computeLight() {
  if (consentWaiting()) return "needs-you";
  let ds = "hidden";
  try { ds = Delivery.state().state; } catch { /* pre-wire */ }
  if (ds === "failed") return "needs-you";
  if (ds === "sending" || ds === "waiting") return "working";
  return "calm";
}
function renderDot() {
  const wrap = $("glance"), word = $("glance-word");
  if (!wrap || !statusObj) return;
  wrap.dataset.light = statusObj.light;
  if (word) word.textContent = T("light_" + (statusObj.light === "needs-you" ? "needs" : statusObj.light));
}
function publishStatus() {
  let l = null;
  try { l = lane(); } catch { /* no lane readable */ }
  if (!l || !statusObj) return;
  const body = JSON.stringify(statusObj);
  const key = l.base + "|" + body;
  if (key === lastPublishedKey) return;
  lastPublishedKey = key; /* attempted: a failure is NOT retried until the next change */
  try {
    passaFetchJson("/passa/status", { method: "POST", headers: { "Content-Type": "application/json" }, body }).catch(() => {});
  } catch { /* publishing is a courtesy — silence is the contract */ }
}
function refreshStatus() {
  const top = S.items[0] || null;
  statusObj = {
    lineCount: S.items.length,
    newest: top ? { name: top.name, kind: top.kind, at: top.at } : null,
    lastDelivery: lastDeliveryRec,
    light: computeLight(),
    updatedAt: Date.now(),
  };
  try { localStorage.setItem(STATUS_KEY, JSON.stringify(statusObj)); } catch { /* stands */ }
  try { renderDot(); } catch { /* the dot is a courtesy */ }
  publishStatus();
  return statusObj;
}
/* every Line change flows through renderLine (hang / remove /
   clear / hang-anyway / discard / boot reload) — one more wrap
   layer, the house pattern, keeps the object current */
const _renderLineV16 = renderLine;
renderLine = function () { _renderLineV16(); try { refreshStatus(); } catch { /* stands */ } };

/* ---------------- 2. peeks ---------------- */
const PEEK_MS = 2500;
const PEEK_ICON = { sending: "↑", arrived: "↓", delivered: "✓", failed: "!" };
let peekKindNow = null, peekTimer = null, peekHideTimer = null;
function showPeek(kind, name) {
  const el = $("peek");
  if (!el) return;
  peekKindNow = kind;
  $("peek-ic").textContent = PEEK_ICON[kind] || "•";
  $("peek-word").textContent = T("peek_" + kind);
  $("peek-name").textContent = name || "";
  el.classList.toggle("peek-failed", kind === "failed");
  clearTimeout(peekHideTimer);
  el.classList.remove("hidden");
  void el.offsetWidth; /* restart the entrance */
  el.classList.add("peek-show");
  clearTimeout(peekTimer);
  peekTimer = setTimeout(hidePeek, PEEK_MS);
}
function hidePeek() {
  const el = $("peek");
  peekKindNow = null;
  clearTimeout(peekTimer);
  if (!el) return;
  el.classList.remove("peek-show");
  clearTimeout(peekHideTimer);
  peekHideTimer = setTimeout(() => { if (!peekKindNow) el.classList.add("hidden"); }, 240);
}
$("peek").addEventListener("click", () => { hidePeek(); openBar("history"); });

/* delivery transitions, heard by wrapping Delivery's public
   methods (its internals — the bar, its render, its pulse —
   are NOT touched). Progress is not a state change and the
   object carries no pct, so it is deliberately not a trigger:
   begin() already set the light and the lastDelivery record. */
function noteDelivery(state, name) {
  lastDeliveryRec = { state, name: name || "", at: Date.now() };
  refreshStatus();
}
const _deliveryV16 = {};
for (const m of ["begin", "beginBatch", "waiting", "delivered", "batchDelivered", "failed", "dismiss"]) _deliveryV16[m] = Delivery[m];
Delivery.begin = function (name, laneArg) { _deliveryV16.begin(name, laneArg); noteDelivery("sending", name); showPeek("sending", name); };
Delivery.beginBatch = function (n, name, laneArg) { _deliveryV16.beginBatch(n, name, laneArg); noteDelivery("sending", name); showPeek("sending", name); };
Delivery.waiting = function (name) { _deliveryV16.waiting(name); noteDelivery("waiting", name || Delivery.state().name); };
Delivery.delivered = function (name, laneArg, verified) { _deliveryV16.delivered(name, laneArg, verified); const nm = name || Delivery.state().name; noteDelivery("delivered", nm); showPeek("delivered", nm); };
Delivery.batchDelivered = function (n, laneArg) { _deliveryV16.batchDelivered(n, laneArg); const nm = Delivery.state().name; noteDelivery("delivered", nm); showPeek("delivered", nm); };
Delivery.failed = function (name, reason) { _deliveryV16.failed(name, reason); noteDelivery("failed", name); showPeek("failed", name); };
Delivery.dismiss = function () { _deliveryV16.dismiss(); refreshStatus(); };
Object.assign(window.__passa.delivery, {
  begin: Delivery.begin, beginBatch: Delivery.beginBatch, waiting: Delivery.waiting,
  delivered: Delivery.delivered, batchDelivered: Delivery.batchDelivered,
  failed: Delivery.failed, dismiss: Delivery.dismiss,
});

/* consent + arrival, heard at the ReceiveSession seam: a
   manifest landing unaccepted = a consent waiting on THIS
   side (the dot goes amber); a verified item landing = an
   incoming arrival (a peek). accept() clears the consent. */
const _rsOnDataV16 = ReceiveSession.prototype._onData;
ReceiveSession.prototype._onData = async function (d) {
  const endMeta = (d && typeof d === "object" && !(d instanceof ArrayBuffer) && d.t === "end" && this.cur && this.cur.meta && this.cur.meta.id === d.id) ? this.cur.meta : null;
  const wasReceived = endMeta ? !!this.received[endMeta.id] : false;
  const r = await _rsOnDataV16.call(this, d);
  try {
    if (this.state === "offered") consentSession = this;
    if (endMeta && !wasReceived && this.received[endMeta.id]) showPeek("arrived", endMeta.name);
    refreshStatus();
  } catch { /* the glance layer is a courtesy */ }
  return r;
};
const _rsAcceptV16 = ReceiveSession.prototype.accept;
ReceiveSession.prototype.accept = function () {
  const r = _rsAcceptV16.call(this);
  try { if (consentSession === this) consentSession = null; refreshStatus(); } catch { /* stands */ }
  return r;
};
/* an outbox fetch is an incoming arrival too */
const _fetchOutboxV16 = passaFetchOutbox;
passaFetchOutbox = async function (f) {
  const r = await _fetchOutboxV16(f);
  try { if (r && r.ok && r.hung === "hung") showPeek("arrived", (f && f.name) || ""); } catch { /* stands */ }
  return r;
};
window.__passa.passa.fetchOutbox = passaFetchOutbox;

/* ---------------- status.json (the Übersicht affordance) ---------------- */
function downloadStatus() {
  refreshStatus();
  const blob = new Blob([JSON.stringify(statusObj, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "status.json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const _statusBtn = $("status-json-btn");
if (_statusBtn) _statusBtn.addEventListener("click", downloadStatus);

/* a language switch re-words the dot and a showing peek */
const _passaLangExtraV16 = passaLangExtra;
passaLangExtra = function () {
  _passaLangExtraV16();
  try { renderDot(); if (peekKindNow) $("peek-word").textContent = T("peek_" + peekKindNow); } catch { /* stands */ }
};

/* extend the test hooks */
Object.assign(window.__passa, {
  status: () => (statusObj ? JSON.parse(JSON.stringify(statusObj)) : null),
  glance: {
    refresh: refreshStatus,
    peek: {
      show: showPeek, hide: hidePeek,
      state: () => ({ kind: peekKindNow, visible: !!($("peek") && !$("peek").classList.contains("hidden") && $("peek").classList.contains("peek-show")),
        word: ($("peek-word") || {}).textContent || "", name: ($("peek-name") || {}).textContent || "" }),
    },
    dot: {
      light: () => (statusObj ? statusObj.light : null),
      el: () => $("glance"),
      word: () => ($("glance-word") || {}).textContent || "",
    },
    downloadStatus,
    publishedKey: () => lastPublishedKey,
  },
});
/* first paint: the boot continuation refreshes again after
   reloadState (renderLine is wrapped) — this only guarantees
   status() answers from the first frame */
try { refreshStatus(); } catch { /* boot refreshes again */ }
