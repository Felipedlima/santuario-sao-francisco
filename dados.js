// Tudo que muda no app está aqui. Depois de editar, atualize a data em "conferido".
const PAROQUIA = {
  nome: "Santuário São Francisco de Assis",
  paroco: "Padre Luiz Alberto Kleina",
  endereco: "Rua Francisco Derosso, 715, Xaxim, Curitiba/PR",
  telefone: "(41) 3275-1213",
  whatsapp: "5541992900270",                  // só números, com 55 e DDD
  instagram: "santuariosaofranciscodeassis",  // sem o arroba
  youtube: "https://www.youtube.com/@santuariosaofranciscodeass6010/streams",
  site: "https://felipedlima.github.io/santuario-sao-francisco/",  // endereço que vai nos convites
  conferido: "2026-12-27",                    // última vez que os horários foram conferidos
  secretaria: { dias: [2, 3, 4, 5, 6], turnos: [["08:00", "12:00"], ["13:30", "18:00"]], texto: ["Terça a sábado", "8h às 12h e 13h30 às 18h"] },

  // dia: 0 = domingo, 1 = segunda ... 6 = sábado
  // mensal: 1 = só na primeira vez que esse dia cai no mês
  missas: [
    { dia: 0, hora: "09:00", nome: "Santa Missa" },
    { dia: 0, hora: "10:30", nome: "Santa Missa" },
    { dia: 0, hora: "19:00", nome: "Santa Missa" },
    { dia: 3, hora: "19:30", nome: "Quarta-feira da Intercessão" },
    { dia: 6, hora: "18:00", nome: "Santa Missa" },
    { dia: 5, hora: "15:00", nome: "Missa do Sagrado Coração de Jesus", mensal: 1 }
  ],

  // Datas especiais trocam os horários normais do dia. Depois que passam, somem sozinhas.
  // Sem a lista "missas", o dia aparece como "horário a confirmar".
  especiais: [
    { data: "2026-12-27", titulo: "Sagrada Família", missas: [
      { hora: "09:00", nome: "Pe. Kleina" }, { hora: "10:30", nome: "Pe. Kleina" },
      { hora: "12:00", nome: "Pe. Kleina" }, { hora: "19:00", nome: "Frei Cleidimar" } ] },
    { data: "2026-12-31", titulo: "Véspera de Ano-Novo" },
    { data: "2027-01-01", titulo: "Ano-Novo" }
  ],

  // Botões da aba Secretaria. Cada um abre o WhatsApp com a mensagem pronta.
  pedidos: [
    ["Batismo", "Paz e bem! Gostaria de saber como marcar um batismo e quais documentos levar."],
    ["Casamento", "Paz e bem! Gostaria de informações para casar no santuário."],
    ["Confissão", "Paz e bem! Gostaria de saber os horários de confissão."],
    ["Intenção de missa", "Paz e bem! Gostaria de colocar uma intenção na missa."],
    ["Pedido de oração", "Paz e bem! Gostaria de fazer um pedido de oração."],
    ["Outro assunto", "Paz e bem! Gostaria de uma informação."]
  ],

  confissoes: "",   // ex.: "Quinta, das 17h às 19h". Vazio = pede para confirmar
  tijolinho: {
    como: "",       // ex.: "Cada tijolinho custa R$ 00." Vazio = pede para falar com a secretaria
    pix: "",        // a chave só aparece no app se for preenchida
    favorecido: ""
  }
};
