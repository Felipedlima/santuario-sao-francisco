// Contas de datas e horários. Nada aqui mexe na tela, então dá para testar em testes.html.
const Calendario = (() => {
  const DURACAO = 60; // minutos em que a missa conta como "acontecendo agora"

  // Hora de Curitiba, mesmo que o aparelho esteja em outro fuso.
  const agora = () => new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));

  const dois = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
  const minutos = hora => { const [h, m] = hora.split(":").map(Number); return h * 60 + m; };
  const somaDias = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const porHora = (a, b) => minutos(a.hora) - minutos(b.hora);

  // Uma data especial substitui a programação normal do dia.
  function missasDoDia(data, dados) {
    const especial = dados.especiais.find(e => e.data === iso(data));
    if (especial) return { titulo: especial.titulo, missas: [...(especial.missas || [])].sort(porHora), confirmar: !especial.missas };
    const semanaDoMes = Math.ceil(data.getDate() / 7);
    return { missas: dados.missas.filter(m => m.dia === data.getDay() && (!m.mensal || m.mensal === semanaDoMes)).sort(porHora) };
  }

  const proximosDias = (inicio, quantos, dados) =>
    Array.from({ length: quantos }, (_, i) => { const data = somaDias(inicio, i); return { i, data, ...missasDoDia(data, dados) }; });

  // Dias que ainda têm missa por vir, cada missa com a espera em minutos (negativa = já começou).
  function porVir(ref, quantos, dados) {
    const passou = ref.getHours() * 60 + ref.getMinutes();
    return proximosDias(ref, quantos, dados)
      .map(dia => ({ ...dia, missas: dia.missas.map(m => ({ ...m, espera: dia.i * 1440 + minutos(m.hora) - passou })).filter(m => m.espera > -DURACAO) }))
      .filter(dia => dia.missas.length);
  }

  function secretariaAberta(ref, dados) {
    const { dias, turnos } = dados.secretaria, m = ref.getHours() * 60 + ref.getMinutes();
    if (dados.especiais.some(e => e.data === iso(ref))) return false;
    return dias.includes(ref.getDay()) && turnos.some(([de, ate]) => m >= minutos(de) && m < minutos(ate));
  }

  // Depois de dois meses sem conferir, o app avisa que os horários podem ter mudado.
  const desatualizado = (ref, dados) => ref - new Date(dados.conferido + "T00:00") > 60 * 86400000;

  // Junta horários da mesma celebração: 9h, 10h30 e 19h de "Santa Missa" viram um grupo só.
  function agrupar(missas) {
    const grupos = new Map();
    for (const m of missas) grupos.set(m.nome, [...(grupos.get(m.nome) || []), m]);
    return [...grupos].map(([nome, lista]) => ({ nome, horas: lista.map(m => m.hora) }));
  }

  function linkAgenda(data, missa, dados) {
    const [h, m] = missa.hora.split(":").map(Number);
    const carimbo = d => iso(d).replace(/-/g, "") + "T" + dois(d.getHours()) + dois(d.getMinutes()) + "00";
    const de = new Date(data.getFullYear(), data.getMonth(), data.getDate(), h, m);
    const ate = new Date(de.getTime() + DURACAO * 60000);
    return "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: `Missa: ${dados.nome}`, details: missa.nome,
      dates: `${carimbo(de)}/${carimbo(ate)}`, ctz: "America/Sao_Paulo", location: dados.endereco
    });
  }

  const horaBR = hora => { const [h, m] = hora.split(":"); return Number(h) + "h" + (m === "00" ? "" : m); };
  const espera = min => {
    const h = Math.floor(min / 60), m = min % 60;
    return [h && `${h} hora${h > 1 ? "s" : ""}`, m && `${m} min`].filter(Boolean).join(" e ");
  };

  return { agora, iso, missasDoDia, proximosDias, porVir, secretariaAberta, desatualizado, agrupar, linkAgenda, horaBR, espera, porHora };
})();
