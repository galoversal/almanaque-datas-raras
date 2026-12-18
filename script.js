(() => {
  "use strict";

  const STORAGE_KEY = "almanaque_datas_raras_v1";

  const MESES = [
    { nome: "janeiro", dias: 31, estacao: "Verão no Hemisfério Sul" },
    { nome: "fevereiro", dias: 29, estacao: "Verão no Hemisfério Sul" },
    { nome: "março", dias: 31, estacao: "Transição verão/outono" },
    { nome: "abril", dias: 30, estacao: "Outono no Hemisfério Sul" },
    { nome: "maio", dias: 31, estacao: "Outono no Hemisfério Sul" },
    { nome: "junho", dias: 30, estacao: "Transição outono/inverno" },
    { nome: "julho", dias: 31, estacao: "Inverno no Hemisfério Sul" },
    { nome: "agosto", dias: 31, estacao: "Inverno no Hemisfério Sul" },
    { nome: "setembro", dias: 30, estacao: "Transição inverno/primavera" },
    { nome: "outubro", dias: 31, estacao: "Primavera no Hemisfério Sul" },
    { nome: "novembro", dias: 30, estacao: "Primavera no Hemisfério Sul" },
    { nome: "dezembro", dias: 31, estacao: "Transição primavera/verão" }
  ];

  // Pesos inteiros exatos: 15 de junho (Única) tem peso 1 contra 2.000 de cada data Comum.
  const RARIDADES = {
    comum: { id: "comum", nome: "Comum", ordem: 1, peso: 2000, qtdAlvo: 176, cor: "#94a3b8" },
    incomum: { id: "incomum", nome: "Incomum", ordem: 2, peso: 900, qtdAlvo: 95, cor: "#10b981" },
    rara: { id: "rara", nome: "Rara", ordem: 3, peso: 360, qtdAlvo: 52, cor: "#3b82f6" },
    epica: { id: "epica", nome: "Épica", ordem: 4, peso: 140, qtdAlvo: 26, cor: "#a855f7" },
    lendaria: { id: "lendaria", nome: "Lendária", ordem: 5, peso: 50, qtdAlvo: 11, cor: "#f59e0b" },
    mitica: { id: "mitica", nome: "Mítica", ordem: 6, peso: 16, qtdAlvo: 5, cor: "#f43f5e" },
    unica: { id: "unica", nome: "Única (Suprema)", ordem: 7, peso: 1, qtdAlvo: 1, cor: "#fde047" }
  };

  const ORDEM_RARIDADES = ["comum", "incomum", "rara", "epica", "lendaria", "mitica", "unica"];

  // Datas com raridade fixa (1 Única + 5 Míticas + 11 Lendárias + 26 Épicas = 43 datas fixas).
  const DATAS_FIXAS = {
    // ÚNICA (1) — obrigatoriamente a mais rara e difícil de cair
    "15/06": {
      raridade: "unica",
      nota: "A relíquia suprema do calendário! É a única data nesta raridade e a mais difícil de cair em todo o sorteador."
    },

    // MÍTICAS (5)
    "01/01": { raridade: "mitica", nota: "Ano Novo: o início simbólico de cada novo ciclo." },
    "29/02": { raridade: "mitica", nota: "Dia bissexto: só surge no calendário uma vez a cada quatro anos." },
    "21/12": { raridade: "mitica", nota: "Solstício de dezembro: extremo astronômico do ano." },
    "25/12": { raridade: "mitica", nota: "Natal: uma das datas mais celebradas do mundo." },
    "31/12": { raridade: "mitica", nota: "Réveillon: o encerramento de todo o ciclo anual." },

    // LENDÁRIAS (11)
    "20/03": { raridade: "lendaria", nota: "Equinócio de março: equilíbrio entre dia e noite." },
    "25/03": { raridade: "lendaria", nota: "Data de destaque do catálogo no início do outono consolidado." },
    "21/04": { raridade: "lendaria", nota: "Dia de Tiradentes." },
    "01/05": { raridade: "lendaria", nota: "Dia Internacional do Trabalho." },
    "12/06": { raridade: "lendaria", nota: "Dia dos Namorados no Brasil." },
    "21/06": { raridade: "lendaria", nota: "Solstício de junho: virada oficial do inverno no Sul." },
    "07/09": { raridade: "lendaria", nota: "Independência do Brasil." },
    "22/09": { raridade: "lendaria", nota: "Equinócio de setembro: início da primavera no Sul." },
    "12/10": { raridade: "lendaria", nota: "Nossa Senhora Aparecida e Dia das Crianças." },
    "31/10": { raridade: "lendaria", nota: "Halloween e Dia do Saci." },
    "15/11": { raridade: "lendaria", nota: "Proclamação da República." },

    // ÉPICAS (26)
    "02/02": { raridade: "epica", nota: "Data espelhada (02/02)." },
    "14/02": { raridade: "epica", nota: "Valentine's Day celebrado em vários países." },
    "03/03": { raridade: "epica", nota: "Data espelhada (03/03)." },
    "08/03": { raridade: "epica", nota: "Dia Internacional da Mulher." },
    "14/03": { raridade: "epica", nota: "Dia do Pi (3,14)." },
    "01/04": { raridade: "epica", nota: "Dia da Mentira." },
    "04/04": { raridade: "epica", nota: "Data espelhada (04/04)." },
    "22/04": { raridade: "epica", nota: "Dia da Terra e marco histórico de 1500 no Brasil." },
    "05/05": { raridade: "epica", nota: "Data espelhada (05/05)." },
    "13/05": { raridade: "epica", nota: "Data histórica da Abolição da Escravatura no Brasil." },
    "06/06": { raridade: "epica", nota: "Data espelhada (06/06)." },
    "24/06": { raridade: "epica", nota: "Dia de São João." },
    "29/06": { raridade: "epica", nota: "Dia de São Pedro." },
    "07/07": { raridade: "epica", nota: "Data espelhada (07/07)." },
    "20/07": { raridade: "epica", nota: "Dia do Amigo e aniversário da chegada à Lua (1969)." },
    "08/08": { raridade: "epica", nota: "Data espelhada (08/08)." },
    "15/08": { raridade: "epica", nota: "Dia da Assunção e data tradicional de celebrações em agosto." },
    "09/09": { raridade: "epica", nota: "Data espelhada (09/09)." },
    "21/09": { raridade: "epica", nota: "Dia da Árvore no Brasil." },
    "10/10": { raridade: "epica", nota: "Data espelhada (10/10)." },
    "15/10": { raridade: "epica", nota: "Dia dos Professores no Brasil." },
    "02/11": { raridade: "epica", nota: "Dia de Finados." },
    "11/11": { raridade: "epica", nota: "Data espelhada (11/11)." },
    "20/11": { raridade: "epica", nota: "Dia da Consciência Negra." },
    "12/12": { raridade: "epica", nota: "Data espelhada (12/12)." },
    "24/12": { raridade: "epica", nota: "Véspera de Natal." }
  };

  function normalizarTexto(texto) {
    return String(texto)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/º/g, "");
  }

  function scoreDeterministico(dia, mes) {
    // Score fixo para distribuir exatamente 52 Raras, 95 Incomuns e 176 Comuns.
    let s = 0;
    if (dia === 1 || dia === MESES[mes - 1].dias) s += 40;
    if (dia === 15) s += 28;
    if (dia % 10 === 0) s += 22;
    if (dia % 5 === 0) s += 10;
    if (dia === mes * 2 || dia === mes + 10) s += 15;
    if ([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31].includes(dia)) s += 12;
    const hash = ((dia * 37 + mes * 97 + dia * mes * 13) % 100);
    return s * 100 + hash;
  }

  function construirDatas() {
    const todas = [];
    const restantes = [];
    let ordemAno = 0;

    MESES.forEach((mesObj, idx) => {
      const mes = idx + 1;
      for (let dia = 1; dia <= mesObj.dias; dia++) {
        ordemAno++;
        const chave = `${String(dia).padStart(2, "0")}/${String(mes).padStart(2, "0")}`;
        const diaTexto = dia === 1 ? "1º" : String(dia);
        const nome = `${diaTexto} de ${mesObj.nome}`;
        const fixa = DATAS_FIXAS[chave];

        const item = {
          chave,
          dia,
          mes,
          mesNome: mesObj.nome,
          ordemAno,
          nome,
          raridade: fixa ? fixa.raridade : null,
          nota: fixa
            ? fixa.nota
            : `Data de ${mesObj.nome} (${mesObj.estacao.toLowerCase()}).`,
          score: scoreDeterministico(dia, mes)
        };

        todas.push(item);
        if (!fixa) restantes.push(item);
      }
    });

    restantes.sort((a, b) => b.score - a.score || a.ordemAno - b.ordemAno);

    restantes.forEach((item, i) => {
      if (i < RARIDADES.rara.qtdAlvo) {
        item.raridade = "rara";
      } else if (i < RARIDADES.rara.qtdAlvo + RARIDADES.incomum.qtdAlvo) {
        item.raridade = "incomum";
      } else {
        item.raridade = "comum";
      }
    });

    let acumulado = 0;
    todas.forEach((item) => {
      const rInfo = RARIDADES[item.raridade];
      item.peso = rInfo.peso;
      item.ordemRaridade = rInfo.ordem;
      item.raridadeNome = rInfo.nome;
      item.cor = rInfo.cor;
      acumulado += item.peso;
      item.pesoAcumulado = acumulado;
      item.busca = normalizarTexto(`${item.nome} ${item.chave} ${item.dia}/${item.mes} ${item.mesNome} ${item.raridadeNome} ${item.nota}`);
    });

    const totalPeso = acumulado;
    todas.forEach((item) => {
      item.prob = item.peso / totalPeso;
      item.umEm = totalPeso / item.peso;
    });

    return { datas: todas, totalPeso };
  }

  const { datas: DATAS, totalPeso: TOTAL_PESO } = construirDatas();
  const DATAS_MAP = new Map(DATAS.map((d) => [d.chave, d]));

  function formatarPorcentagem(prob) {
    const pct = prob * 100;
    if (pct >= 1) return `${pct.toFixed(2).replace(".", ",")}%`;
    if (pct >= 0.01) return `${pct.toFixed(4).replace(".", ",")}%`;
    if (pct >= 0.001) return `${pct.toFixed(5).replace(".", ",")}%`;
    return `${pct.toFixed(6).replace(".", ",")}%`;
  }

  function formatarInteiro(num) {
    return Math.round(num).toLocaleString("pt-BR");
  }

  function numeroAleatorio(maxExclusivo) {
    if (window.crypto && window.crypto.getRandomValues) {
      const limite = Math.floor(0x100000000 / maxExclusivo) * maxExclusivo;
      const buf = new Uint32Array(1);
      let val;
      do {
        window.crypto.getRandomValues(buf);
        val = buf[0];
      } while (val >= limite);
      return val % maxExclusivo;
    }
    return Math.floor(Math.random() * maxExclusivo);
  }

  function sortearUmaData() {
    const r = numeroAleatorio(TOTAL_PESO);
    for (let i = 0; i < DATAS.length; i++) {
      if (r < DATAS[i].pesoAcumulado) {
        return DATAS[i];
      }
    }
    return DATAS[0];
  }

  // Estado salvo localmente
  function carregarEstado() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          totalSorteios: Number(parsed.totalSorteios) || 0,
          contagem: parsed.contagem && typeof parsed.contagem === "object" ? parsed.contagem : {},
          historico: Array.isArray(parsed.historico) ? parsed.historico.slice(0, 24) : [],
          maisRaraOrdem: Number(parsed.maisRaraOrdem) || 0,
          maisRaraChave: typeof parsed.maisRaraChave === "string" ? parsed.maisRaraChave : null
        };
      }
    } catch (_) {}
    return {
      totalSorteios: 0,
      contagem: {},
      historico: [],
      maisRaraOrdem: 0,
      maisRaraChave: null
    };
  }

  function salvarEstado() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    } catch (_) {}
  }

  let estado = carregarEstado();
  let sorteando = false;

  // Referências DOM
  const el = {
    btnDestaqueSupremo: document.getElementById("btnDestaqueSupremo"),
    destaqueChance: document.getElementById("destaqueChance"),
    statTotalDatas: document.getElementById("statTotalDatas"),
    statDescobertas: document.getElementById("statDescobertas"),
    statProgressoBar: document.getElementById("statProgressoBar"),
    statTotalSorteios: document.getElementById("statTotalSorteios"),
    statMaisRara: document.getElementById("statMaisRara"),

    resultadoBox: document.getElementById("resultadoBox"),
    resultadoBadge: document.getElementById("resultadoBadge"),
    resultadoData: document.getElementById("resultadoData"),
    resultadoSub: document.getElementById("resultadoSub"),
    resultadoChance: document.getElementById("resultadoChance"),
    resultadoNota: document.getElementById("resultadoNota"),

    btnSortear1: document.getElementById("btnSortear1"),
    btnSortear5: document.getElementById("btnSortear5"),
    btnSortear10: document.getElementById("btnSortear10"),
    btnSortear100: document.getElementById("btnSortear100"),
    btnSortear1000: document.getElementById("btnSortear1000"),
    btnReset: document.getElementById("btnReset"),

    loteArea: document.getElementById("loteArea"),
    loteTitulo: document.getElementById("loteTitulo"),
    loteResumo: document.getElementById("loteResumo"),
    loteCards: document.getElementById("loteCards"),

    historicoLista: document.getElementById("historicoLista"),
    tabelaRaridadesBody: document.getElementById("tabelaRaridadesBody"),
    barrasRaridades: document.getElementById("barrasRaridades"),

    filtroBusca: document.getElementById("filtroBusca"),
    filtroRaridade: document.getElementById("filtroRaridade"),
    filtroMes: document.getElementById("filtroMes"),
    filtroColecao: document.getElementById("filtroColecao"),
    filtroOrdem: document.getElementById("filtroOrdem"),
    contadorCatalogo: document.getElementById("contadorCatalogo"),
    catalogoGrid: document.getElementById("catalogoGrid"),

    modalOverlay: document.getElementById("modalOverlay"),
    modalCard: document.getElementById("modalCard"),
    modalFechar: document.getElementById("modalFechar"),
    modalBadge: document.getElementById("modalBadge"),
    modalData: document.getElementById("modalData"),
    modalNota: document.getElementById("modalNota"),
    modalCodigo: document.getElementById("modalCodigo"),
    modalPeso: document.getElementById("modalPeso"),
    modalChance: document.getElementById("modalChance"),
    modalUmEm: document.getElementById("modalUmEm"),
    modalComparativo: document.getElementById("modalComparativo"),
    modalVezes: document.getElementById("modalVezes"),

    confettiLayer: document.getElementById("confettiLayer")
  };

  function registrarData(item) {
    estado.totalSorteios += 1;
    estado.contagem[item.chave] = (estado.contagem[item.chave] || 0) + 1;
    estado.historico.unshift(item.chave);
    if (estado.historico.length > 24) estado.historico.pop();

    if (item.ordemRaridade > estado.maisRaraOrdem) {
      estado.maisRaraOrdem = item.ordemRaridade;
      estado.maisRaraChave = item.chave;
    }
  }

  function atualizarEstatisticas() {
    const descobertas = Object.keys(estado.contagem).length;
    el.statTotalDatas.textContent = DATAS.length;
    el.statDescobertas.textContent = `${descobertas} / ${DATAS.length}`;
    el.statProgressoBar.style.width = `${(descobertas / DATAS.length) * 100}%`;
    el.statTotalSorteios.textContent = estado.totalSorteios.toLocaleString("pt-BR");

    if (estado.maisRaraChave && DATAS_MAP.has(estado.maisRaraChave)) {
      const mr = DATAS_MAP.get(estado.maisRaraChave);
      el.statMaisRara.textContent = `${mr.nome} (${mr.raridadeNome})`;
      el.statMaisRara.style.color = mr.cor;
    } else {
      el.statMaisRara.textContent = "Nenhuma ainda";
      el.statMaisRara.style.color = "";
    }
  }

  function exibirResultadoPrincipal(item, subtituloExtra) {
    el.resultadoBox.className = `resultado-box raridade-${item.raridade}`;
    el.resultadoBadge.className = `badge badge-${item.raridade}`;
    el.resultadoBadge.textContent = item.raridadeNome;
    el.resultadoData.textContent = item.nome;
    el.resultadoSub.textContent = subtituloExtra || `Código ${item.chave} • Já saiu ${estado.contagem[item.chave] || 0}x`;
    el.resultadoChance.textContent = `Chance: ${formatarPorcentagem(item.prob)} (1 em ${formatarInteiro(item.umEm)} sorteios)`;
    el.resultadoNota.textContent = item.nota;
  }

  function dispararConfete() {
    const cores = ["#fde047", "#f472b6", "#38bdf8", "#a855f7", "#34d399", "#fb923c"];
    for (let i = 0; i < 65; i++) {
      const p = document.createElement("span");
      p.className = "confetti-piece";
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = cores[i % cores.length];
      p.style.animationDelay = `${Math.random() * 0.8}s`;
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      el.confettiLayer.appendChild(p);
      setTimeout(() => p.remove(), 4600);
    }
  }

  function renderizarHistorico() {
    el.historicoLista.innerHTML = "";
    if (estado.historico.length === 0) {
      const span = document.createElement("span");
      span.className = "texto-muted";
      span.textContent = "Nenhum sorteio realizado ainda nesta sessão.";
      el.historicoLista.appendChild(span);
      return;
    }

    estado.historico.forEach((chave) => {
      const item = DATAS_MAP.get(chave);
      if (!item) return;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "hist-chip";
      chip.innerHTML = `<span class="hist-dot" style="background:${item.cor}"></span>${item.nome}`;
      chip.addEventListener("click", () => abrirModal(item));
      el.historicoLista.appendChild(chip);
    });
  }

  function renderizarTabelaRaridades() {
    el.tabelaRaridadesBody.innerHTML = "";
    el.barrasRaridades.innerHTML = "";

    ORDEM_RARIDADES.forEach((id) => {
      const info = RARIDADES[id];
      const lista = DATAS.filter((d) => d.raridade === id);
      const pesoCat = lista.length * info.peso;
      const probCat = pesoCat / TOTAL_PESO;
      const probInd = info.peso / TOTAL_PESO;
      const umEm = TOTAL_PESO / info.peso;

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><span class="badge badge-${id}">${info.nome}</span></td>
        <td class="mono">${lista.length}</td>
        <td class="mono">${info.peso.toLocaleString("pt-BR")}</td>
        <td class="mono">${formatarPorcentagem(probInd)}</td>
        <td class="mono">1 em ${formatarInteiro(umEm)}</td>
        <td class="mono">${formatarPorcentagem(probCat)}</td>
      `;
      el.tabelaRaridadesBody.appendChild(tr);

      const bar = document.createElement("div");
      bar.className = "barra-row";
      const larguraVisual = Math.max(probCat * 100, 0.8);
      bar.innerHTML = `
        <span>${info.nome}</span>
        <div class="barra-track">
          <div class="barra-fill" style="width:${larguraVisual}%; background:${info.cor}"></div>
        </div>
        <span class="mono" style="text-align:right">${formatarPorcentagem(probCat)}</span>
      `;
      el.barrasRaridades.appendChild(bar);
    });

    const suprema = DATAS_MAP.get("15/06");
    if (suprema) {
      el.destaqueChance.textContent = `${formatarPorcentagem(suprema.prob)} (1 em ${formatarInteiro(suprema.umEm)})`;
    }
  }

  function renderizarCatalogo() {
    const termo = normalizarTexto(el.filtroBusca.value.trim());
    const raridadeFiltro = el.filtroRaridade.value;
    const mesFiltro = el.filtroMes.value;
    const colecaoFiltro = el.filtroColecao.value;
    const ordem = el.filtroOrdem.value;

    const filtradas = DATAS.filter((item) => {
      if (raridadeFiltro !== "todas" && item.raridade !== raridadeFiltro) return false;
      if (mesFiltro !== "todos" && item.mes !== Number(mesFiltro)) return false;
      const qtd = estado.contagem[item.chave] || 0;
      if (colecaoFiltro === "descobertas" && qtd === 0) return false;
      if (colecaoFiltro === "faltando" && qtd > 0) return false;
      if (termo && !item.busca.includes(termo)) return false;
      return true;
    });

    filtradas.sort((a, b) => {
      if (ordem === "mais_rara") return b.ordemRaridade - a.ordemRaridade || a.ordemAno - b.ordemAno;
      if (ordem === "mais_comum") return a.ordemRaridade - b.ordemRaridade || a.ordemAno - b.ordemAno;
      if (ordem === "mais_sorteada") {
        return (estado.contagem[b.chave] || 0) - (estado.contagem[a.chave] || 0) || a.ordemAno - b.ordemAno;
      }
      return a.ordemAno - b.ordemAno;
    });

    el.contadorCatalogo.textContent = `Mostrando ${filtradas.length} ${filtradas.length === 1 ? "data" : "datas"}`;
    el.catalogoGrid.innerHTML = "";

    const frag = document.createDocumentFragment();
    filtradas.forEach((item) => {
      const qtd = estado.contagem[item.chave] || 0;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `data-card raridade-${item.raridade}`;
      card.innerHTML = `
        <div class="data-card-topo">
          <span class="badge badge-${item.raridade}">${item.raridade === "unica" ? "Única" : item.raridadeNome}</span>
          <span class="data-codigo">${item.chave}</span>
        </div>
        <div class="data-nome">${item.nome}</div>
        <div class="data-chance">${formatarPorcentagem(item.prob)}</div>
        <div class="data-rodape">
          <span>1 em ${formatarInteiro(item.umEm)}</span>
          ${qtd > 0 ? `<span class="data-descoberta-pill">✓ ${qtd}x</span>` : "<span>—</span>"}
        </div>
      `;
      card.addEventListener("click", () => abrirModal(item));
      frag.appendChild(card);
    });

    el.catalogoGrid.appendChild(frag);
  }

  function abrirModal(item) {
    el.modalCard.className = `modal-card raridade-${item.raridade}`;
    el.modalBadge.className = `badge badge-${item.raridade}`;
    el.modalBadge.textContent = item.raridadeNome;
    el.modalData.textContent = item.nome;
    el.modalNota.textContent = item.nota;
    el.modalCodigo.textContent = item.chave;
    el.modalPeso.textContent = `${item.peso.toLocaleString("pt-BR")} / ${TOTAL_PESO.toLocaleString("pt-BR")}`;
    el.modalChance.textContent = formatarPorcentagem(item.prob);
    el.modalUmEm.textContent = `1 em ${formatarInteiro(item.umEm)}`;
    el.modalComparativo.textContent =
      item.chave === "15/06"
        ? "É a mais rara (1x)"
        : `${item.peso.toLocaleString("pt-BR")}x mais provável`;
    el.modalVezes.textContent = `${estado.contagem[item.chave] || 0}x`;
    el.modalOverlay.classList.remove("hidden");
  }

  function fecharModal() {
    el.modalOverlay.classList.add("hidden");
  }

  function definirBotoesTravados(travar) {
    el.btnSortear1.disabled = travar;
    el.btnSortear5.disabled = travar;
    el.btnSortear10.disabled = travar;
    el.btnSortear100.disabled = travar;
    el.btnSortear1000.disabled = travar;
  }

  function sortearUnicoAnimado() {
    if (sorteando) return;
    sorteando = true;
    definirBotoesTravados(true);
    el.loteArea.classList.add("hidden");
    el.resultadoBox.classList.add("rolando");

    let quadros = 0;
    const totalQuadros = 14;
    const intervalo = setInterval(() => {
      const previa = DATAS[numeroAleatorio(DATAS.length)];
      el.resultadoBox.className = `resultado-box rolando raridade-${previa.raridade}`;
      el.resultadoBadge.className = `badge badge-${previa.raridade}`;
      el.resultadoBadge.textContent = "Sorteando...";
      el.resultadoData.textContent = previa.nome;
      el.resultadoSub.textContent = "Girando entre as 366 datas do ano...";
      el.resultadoChance.textContent = "";
      el.resultadoNota.textContent = "";

      quadros++;
      if (quadros >= totalQuadros) {
        clearInterval(intervalo);
        const escolhida = sortearUmaData();
        registrarData(escolhida);
        salvarEstado();
        el.resultadoBox.classList.remove("rolando");
        exibirResultadoPrincipal(escolhida);
        if (escolhida.chave === "15/06") {
          dispararConfete();
          el.resultadoSub.textContent = "LENDÁRIO! VOCÊ SORTEOU 15 DE JUNHO — A DATA MAIS RARA DO ANO!";
        }
        atualizarEstatisticas();
        renderizarHistorico();
        renderizarCatalogo();
        sorteando = false;
        definirBotoesTravados(false);
      }
    }, 50);
  }

  function sortearEmLote(quantidade) {
    if (sorteando) return;
    const resultados = [];
    const contagemPorTier = {};
    let saiuSuprema = false;

    for (let i = 0; i < quantidade; i++) {
      const item = sortearUmaData();
      resultados.push(item);
      contagemPorTier[item.raridade] = (contagemPorTier[item.raridade] || 0) + 1;
      registrarData(item);
      if (item.chave === "15/06") saiuSuprema = true;
    }

    salvarEstado();

    resultados.sort((a, b) => b.ordemRaridade - a.ordemRaridade || a.ordemAno - b.ordemAno);
    const destaque = resultados[0];

    exibirResultadoPrincipal(
      destaque,
      saiuSuprema
        ? `INCRÍVEL! 15 de junho caiu neste lote de ${quantidade.toLocaleString("pt-BR")} sorteios!`
        : `Melhor data obtida em ${quantidade.toLocaleString("pt-BR")} sorteios`
    );

    if (saiuSuprema) dispararConfete();

    el.loteArea.classList.remove("hidden");
    el.loteTitulo.textContent =
      quantidade <= 10
        ? `Datas sorteadas neste lote (${quantidade}x)`
        : `Top 12 mais raras da simulação (${quantidade.toLocaleString("pt-BR")}x)`;

    const resumoPartes = ORDEM_RARIDADES.slice()
      .reverse()
      .filter((id) => contagemPorTier[id])
      .map((id) => `${RARIDADES[id].nome}: ${contagemPorTier[id]}`);
    el.loteResumo.textContent = resumoPartes.join(" • ");

    el.loteCards.innerHTML = "";
    const limiteExibicao = quantidade <= 10 ? quantidade : 12;
    resultados.slice(0, limiteExibicao).forEach((item) => {
      const card = document.createElement("div");
      card.className = `mini-card raridade-${item.raridade}`;
      card.innerHTML = `
        <span class="badge badge-${item.raridade}">${item.raridade === "unica" ? "Única" : item.raridadeNome}</span>
        <strong>${item.nome}</strong>
        <small>${formatarPorcentagem(item.prob)}</small>
      `;
      card.addEventListener("click", () => abrirModal(item));
      el.loteCards.appendChild(card);
    });

    atualizarEstatisticas();
    renderizarHistorico();
    renderizarCatalogo();
  }

  function resetarProgresso() {
    if (!confirm("Deseja zerar o contador de sorteios, histórico e coleção salva?")) return;
    estado = {
      totalSorteios: 0,
      contagem: {},
      historico: [],
      maisRaraOrdem: 0,
      maisRaraChave: null
    };
    salvarEstado();
    el.loteArea.classList.add("hidden");
    el.resultadoBox.className = "resultado-box raridade-neutra";
    el.resultadoBadge.className = "badge badge-neutra";
    el.resultadoBadge.textContent = "Progresso zerado";
    el.resultadoData.textContent = "Pronto para recomeçar";
    el.resultadoSub.textContent = "Clique em um botão abaixo para sortear novamente.";
    el.resultadoChance.textContent = "";
    el.resultadoNota.textContent = "";
    atualizarEstatisticas();
    renderizarHistorico();
    renderizarCatalogo();
  }

  // Eventos
  if (el.btnDestaqueSupremo) {
    el.btnDestaqueSupremo.addEventListener("click", () => {
      const suprema = DATAS_MAP.get("15/06");
      if (suprema) abrirModal(suprema);
    });
  }
  el.btnSortear1.addEventListener("click", sortearUnicoAnimado);
  el.btnSortear5.addEventListener("click", () => sortearEmLote(5));
  el.btnSortear10.addEventListener("click", () => sortearEmLote(10));
  el.btnSortear100.addEventListener("click", () => sortearEmLote(100));
  el.btnSortear1000.addEventListener("click", () => sortearEmLote(1000));
  el.btnReset.addEventListener("click", resetarProgresso);

  [el.filtroBusca, el.filtroRaridade, el.filtroMes, el.filtroColecao, el.filtroOrdem].forEach((ctrl) => {
    ctrl.addEventListener("input", renderizarCatalogo);
    ctrl.addEventListener("change", renderizarCatalogo);
  });

  el.modalFechar.addEventListener("click", fecharModal);
  el.modalOverlay.addEventListener("click", (e) => {
    if (e.target === el.modalOverlay) fecharModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharModal();
  });

  // Inicialização
  renderizarTabelaRaridades();
  atualizarEstatisticas();
  renderizarHistorico();
  renderizarCatalogo();
})();
