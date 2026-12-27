const P = PAROQUIA, C = Calendario;
const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const ICONES = {
  lembrete: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15ZM10 20.500h4"/>',
  convidar: '<path d="M20 4L10 14M20 4l-6 16-4-6-6-4Z"/>',
  inicio: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4Z"/>',
  missas: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
  agenda: '<rect x="4" y="5.500" width="16" height="14.500" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  tijolinho: '<path d="M3.500 6h17v12h-17ZM3.500 12h17M9 6v6M15 12v6"/>',
  vivo: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3Z"/>',
  oracoes: '<path d="M12 4v16M7.500 9h9"/>',
  secretaria: '<circle cx="12" cy="8" r="3.500"/><path d="M5 20c.5-4 3-6 7-6s6.500 2 7 6"/>',
  mais: '<path d="M5 7h14M5 12h14M5 17h14"/>',
  mapa: '<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
  whatsapp: '<path d="M3.500 20.500l1.300-4.300a8.500 8.500 0 1 1 3.200 3.100Z"/><path d="M8.500 10.500h7M8.500 13.500h4.500"/>',
  telefone: '<path d="M5 4h4l1.500 5-2.300 1.500a12 12 0 0 0 5.300 5.300L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.500 1.500A15 15 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4Z"/>',
  instagram: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>'
};
// id, nome na aba, ícone, título, subtítulo, só no menu Mais (no celular)
const PAGINAS = [
  ["inicio", "Início", "inicio"],
  ["missas", "Missas", "missas", "Missas e confissões", "Todos os horários do santuário."],
  ["agenda", "Agenda", "agenda", "Agenda", "O que acontece nas próximas duas semanas."],
  ["tijolinho", "Tijolinho", "tijolinho", "Campanha do Tijolinho", "Ajude nas obras do santuário."],
  ["ao-vivo", "Ao vivo", "vivo", "Missa ao vivo", "Acompanhe de casa pelo YouTube.", true],
  ["oracoes", "Orações", "oracoes", "Orações", "Para rezar em casa ou na igreja.", true],
  ["secretaria", "Secretaria", "secretaria", "Secretaria", "Pároco, atendimento e contatos.", true],
  ["mais", "Mais", "mais", "Mais", ""]
];

// ---- utilitários ----
const $ = id => document.getElementById(id);
const todos = seletor => document.querySelectorAll(seletor);
function el(tag, classe, ...dentro) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  e.append(...dentro.filter(Boolean));
  return e;
}
function icone(nome) {
  const t = document.createElement("template");
  t.innerHTML = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome]}</svg>`;
  return t.content;
}
function ligar(a, href) {
  a.href = href;
  if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}
const link = (href, classe, ...dentro) => ligar(el("a", classe, ...dentro), href);
const dataLonga = d => d.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
const nomeDia = c => c.i === 0 ? "Hoje" : c.i === 1 ? "Amanhã" : DIAS[c.data.getDay()];
const pilula = hora => el("span", "pilula", C.horaBR(hora));

const LINKS = {
  telefone: "tel:+55" + P.telefone.replace(/\D/g, ""),
  instagram: `https://www.instagram.com/${P.instagram}/`,
  mapa: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${P.nome}, ${P.endereco}`),
  whats: texto => `https://wa.me/${P.whatsapp}` + (texto ? "?text=" + encodeURIComponent(texto) : "")
};

// ---- partes que mudam com o relógio ----
const linhaDia = (c, ...corpo) => el("li", "", el("p", "dia", nomeDia(c), el("span", "", dataLonga(c.data))), el("div", "", ...corpo));
const grupos = missas => C.agrupar(missas).map(g => el("div", "grupo", el("div", "pilulas", ...g.horas.map(pilula)), el("p", "", g.nome)));

function mostrarInicio(ref) {
  const dias = C.porVir(ref, 15, P), hoje = dias[0];
  if (!hoje) { $("rotulo").textContent = "Horários em breve"; $("botoes").hidden = true; return; }
  const [m, ...outras] = hoje.missas, agora = m.espera <= 0;
  $("rotulo").textContent = agora ? "Acontecendo agora" : "Próxima missa";
  $("hora").textContent = C.horaBR(m.hora);
  $("quando").textContent = hoje.i < 2 ? nomeDia(hoje) : `${nomeDia(hoje)}, ${dataLonga(hoje.data)}`;
  $("falta").textContent = m.nome + (agora || m.espera >= 1440 ? "" : `, daqui a ${C.espera(m.espera)}`);
  $("lembrar").hidden = agora;
  $("lembrar").href = C.linkAgenda(hoje.data, m, P);
  const quando = hoje.i < 2 ? nomeDia(hoje).toLowerCase() : `${nomeDia(hoje).toLowerCase()}, ${dataLonga(hoje.data)}`;
  $("convidar").href = "https://wa.me/?text=" + encodeURIComponent(`Vamos à missa? ${quando[0].toUpperCase() + quando.slice(1)}, às ${C.horaBR(m.hora)}, no ${P.nome}.\n${P.endereco}\n${P.site}`);
  $("proximas").replaceChildren(...[{ ...hoje, missas: outras }, ...dias.slice(1)].filter(c => c.missas.length).slice(0, 3).map(c => linhaDia(c, ...grupos(c.missas))));
}

function mostrarAgenda(ref) {
  const dias = C.proximosDias(ref, 15, P).filter(c => c.missas.length || c.confirmar);
  $("lista-agenda").replaceChildren(...dias.map(c => linhaDia(c,
    c.titulo && el("h3", "", c.titulo),
    c.confirmar && el("p", "", "Horário a confirmar. ", link(LINKS.whats(`Paz e bem! Quais são os horários de missa em ${dataLonga(c.data)}?`), "", "Perguntar no WhatsApp")),
    ...c.missas.map(m => {
      const sino = link(C.linkAgenda(c.data, m, P), "sino", icone("lembrete"));
      sino.setAttribute("aria-label", `Lembrar da missa de ${dataLonga(c.data)}, ${C.horaBR(m.hora)}`);
      return el("div", "missa", pilula(m.hora), el("p", "", m.nome), sino);
    }))));
}

let minutoAnterior;
function atualizar() {
  const ref = C.agora(), minuto = ref.toString().slice(0, 21);
  if (minuto === minutoAnterior) return; // evita redesenhar (e perder o foco) à toa
  minutoAnterior = minuto;
  mostrarInicio(ref);
  mostrarAgenda(ref);
  $("aviso").hidden = !C.desatualizado(ref, P);
  const aberta = C.secretariaAberta(ref, P);
  for (const e of todos("[data-aberta]")) {
    e.textContent = aberta ? "Costuma estar aberta agora" : "Fechada agora";
    e.classList.toggle("aberta", aberta);
  }
}

// ---- partes fixas ----
function montar() {
  $("nome").textContent = P.nome;
  $("atalhos").append(...[["Como chegar", "mapa", LINKS.mapa], ["WhatsApp", "whatsapp", LINKS.whats()], ["Ligar", "telefone", LINKS.telefone], ["Instagram", "instagram", LINKS.instagram]]
    .map(([texto, ic, href]) => link(href, "", icone(ic), el("span", "", texto))));
  for (const a of todos("[data-whats]")) ligar(a, LINKS.whats(a.dataset.whats));
  for (const a of todos("[data-icone]")) a.prepend(icone(a.dataset.icone));

  const semanais = P.missas.filter(m => !m.mensal).sort(C.porHora);
  $("semana").append(...DIAS.map((nome, dia) => {
    const missas = semanais.filter(m => m.dia === dia);
    return missas.length ? el("li", "", el("p", "dia", nome), el("div", "", ...grupos(missas))) : "";
  }).filter(Boolean));
  $("mensal").append(...P.missas.filter(m => m.mensal).map(m =>
    el("li", "", el("p", "dia", `${m.mensal}ª ${DIAS[m.dia].toLowerCase()}`, el("span", "", "do mês")), el("div", "", ...grupos([m])))));
  $("lives").append(el("li", "", el("p", "dia", "Domingo"), el("div", "", ...grupos(semanais.filter(m => m.dia === 0 && m.hora < "12:00")))));

  $("pedidos").append(...P.pedidos.map(([nome, texto]) => el("li", "", link(LINKS.whats(texto), "", nome))));
  $("youtube").href = P.youtube;
  $("conferido").textContent = new Date(P.conferido + "T12:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  $("confissoes").textContent = P.confissoes || "Os horários de confissão são informados pela secretaria.";
  $("tijolinho-como").textContent = P.tijolinho.como || "A secretaria informa o valor do tijolinho e as formas de doar. Chame no WhatsApp ou passe lá de terça a sábado.";
  if (P.tijolinho.pix) {
    $("pix").hidden = false;
    $("chave").textContent = P.tijolinho.pix;
    $("favorecido").textContent = P.tijolinho.favorecido;
    $("copiar").onclick = async () => {
      try { await navigator.clipboard.writeText(P.tijolinho.pix); $("copiar").textContent = "Chave copiada"; }
      catch { $("copiar").textContent = "Selecione a chave e copie"; }
    };
  }
  const estado = el("dd", "estado"); estado.dataset.aberta = "";
  const celular = P.whatsapp.replace(/^55(\d\d)(\d{5})(\d{4})$/, "($1) $2-$3");
  for (const [titulo, ...linhas] of [
    ["Pároco", P.paroco], ["Horário", ...P.secretaria.texto, estado],
    ["Endereço", link(LINKS.mapa, "", P.endereco)], ["Telefone", link(LINKS.telefone, "", P.telefone)],
    ["WhatsApp", link(LINKS.whats(), "", celular)], ["Instagram", link(LINKS.instagram, "", "@" + P.instagram)]
  ]) $("info").append(el("div", "", el("dt", "", titulo), ...linhas.map(x => x.tagName === "DD" ? x : el("dd", "", x))));

  // dados estruturados para os buscadores
  const ld = el("script"); ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "CatholicChurch", name: P.nome, address: P.endereco, telephone: P.telefone, sameAs: [LINKS.instagram, P.youtube] });
  document.head.append(ld);
}

// ---- tamanho da letra ----
function prepararLetra() {
  const TAMANHOS = ["", "grande", "enorme"], NOMES = ["normal", "grande", "muito grande"];
  let n = 0;
  try { n = Number(localStorage.getItem("letra")) || 0; } catch {}
  const aplicar = () => {
    document.documentElement.dataset.letra = TAMANHOS[n] || "";
    $("letra").setAttribute("aria-label", `Tamanho da letra: ${NOMES[n] || NOMES[0]}. Toque para mudar`);
  };
  $("letra").onclick = () => { n = (n + 1) % TAMANHOS.length; aplicar(); try { localStorage.setItem("letra", n); } catch {} };
  aplicar();
}

// ---- abas ----
function montarAbas() {
  for (const [id, nome, ic, titulo, sub, extra] of PAGINAS) {
    $("abas").append(link("#" + id, extra ? "extra" : id === "mais" ? "so-celular" : "", icone(ic), el("span", "", nome)));
    if (extra) $("lista-mais").append(el("li", "", link("#" + id, "", icone(ic), el("div", "", el("strong", "", titulo), el("span", "", sub)))));
  }
}
function abrir(mudou) {
  const [id, , , titulo = "", sub = "", extra] = PAGINAS.find(p => "#" + p[0] === location.hash) || PAGINAS[0];
  for (const s of todos("[data-pagina]")) s.hidden = s.dataset.pagina !== id;
  document.querySelector("[data-interna]").hidden = id === "inicio";
  $("titulo").textContent = titulo;
  $("subtitulo").textContent = sub;
  document.title = (id === "inicio" ? "" : titulo + " | ") + P.nome;
  document.querySelector(".capa").classList.toggle("tijolos", id === "tijolinho");
  $("fundo-capa").setAttribute("fill", id === "tijolinho" ? "url(#tijolos)" : "url(#azulejo)");
  for (const a of $("abas").children) {
    if (a.hash === "#" + id || (extra && a.hash === "#mais")) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  if (mudou) { scrollTo(0, 0); if (id !== "inicio") $("titulo").focus({ preventScroll: true }); }
}

montar();
prepararLetra();
montarAbas();
abrir();
atualizar();
addEventListener("hashchange", () => abrir(true));
setInterval(atualizar, 5000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) atualizar(); });

// funciona sem internet quando aberto por um site (não vale para o arquivo local)
if (document.querySelector("link[rel=manifest]") && location.protocol.startsWith("http"))
  navigator.serviceWorker?.register("sw.js").catch(() => {});
