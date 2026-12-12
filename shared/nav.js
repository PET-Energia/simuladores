/* Barra de navegação, rodapé fino e logos compartilhados.
   O visual (cores, tamanhos) fica em shared/estilo.css.
   Para adicionar um simulador novo, inclua uma linha em ROTAS. */
(() => {
  const base = document.currentScript.dataset.base || "./";

  /* ---- Tema claro/escuro ----
     Vale o tema que a pessoa escolheu no botão da barra (fica salvo no navegador);
     se nunca escolheu, segue o tema do sistema. O CSS lê html[data-tema="dark"]. */
  const CHAVE = "tema-simuladores";
  const valido = t => t === "dark" || t === "light" ? t : null;
  /* Alguns navegadores bloqueiam o localStorage (arquivo aberto direto do disco, modo restrito).
     Nesse caso o tema viaja na URL (?tema=dark) de uma página para outra. */
  const armazenamentoOk = (() => { try { localStorage.setItem(CHAVE + "-t", "1"); localStorage.removeItem(CHAVE + "-t"); return true; } catch { return false; } })();
  const daURL = valido(new URLSearchParams(location.search).get("tema"));
  const guardado = () => { if (!armazenamentoOk) return daURL; try { return valido(localStorage.getItem(CHAVE)); } catch { return null; } };
  const escuroSistema = matchMedia("(prefers-color-scheme: dark)");
  const temaInicial = () => guardado() || (escuroSistema.matches ? "dark" : "light");
  document.documentElement.dataset.tema = temaInicial();
  const ROTAS = [
    { nome: "Início", href: "" },
    { nome: "Solar", href: "solar/" },
    { nome: "Eólico", href: "eolico/" },
    { nome: "Hidrelétrico", href: "hidreletrico/" },
    { nome: "Caldeira", href: "caldeira/" },
    { nome: "Laudo (PDF)", href: "laudo/laudo-simuladores.pdf" }
  ];
  const AVISO = "Desenvolvido com auxílio de inteligência artificial (Claude, da Anthropic). Modelos simplificados, para fins didáticos.";
  const ALT = { pet: "Logo do PET", unifei: "UNIFEI – Universidade Federal de Itajubá" };
  const caminho = location.pathname;
  const dentro = r => r.href && caminho.includes("/" + r.href.split("/")[0] + "/");
  const emSimulador = ROTAS.some(dentro);
  const ehSimulador = document.documentElement.hasAttribute("data-sim");

  /* Logos (shared/img): a do PET é uma só (pet.png, com contorno branco, serve nos dois temas).
     A da UNIFEI tem a versão colorida (unifei.png) e a branca para o tema escuro (unifei-branco.png);
     o CSS mostra a certa. O tamanho vem do CSS. */
  const logo = nome => nome === "pet"
    ? `<img class="logo" src="${base}shared/img/pet.png?v=6" alt="${ALT[nome]}">`
    : `<img class="logo logo-claro" src="${base}shared/img/${nome}.png?v=6" alt="${ALT[nome]}">` +
      `<img class="logo logo-escuro" src="${base}shared/img/${nome}-branco.png?v=6" alt="${ALT[nome]}">`;

  const icone = document.createElement("link");
  icone.rel = "icon"; icone.href = base + "shared/img/pet.png";
  document.head.append(icone);

  const nav = document.createElement("nav");
  nav.className = "sim-nav";
  nav.innerHTML = `<a class="brand" href="${base}" title="PET-Energia">${logo("pet")}</a>` +
    ROTAS.map(r => {
      const ativo = r.href ? dentro(r) : !emSimulador;
      return `<a href="${base}${r.href}"${ativo ? ' class="on"' : ""}>${r.nome}</a>`;
    }).join("") + `<button type="button" class="tema"></button>`;
  document.body.prepend(nav);

  /* Sem localStorage: os links internos levam o tema escolhido na URL */
  const religar = t => {
    if (armazenamentoOk) return;
    document.querySelectorAll("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (!h || /^([a-z]+:|#)/i.test(h) || /\.pdf($|\?)/i.test(h)) return;
      const u = new URL(h, location.href); u.searchParams.set("tema", t); a.setAttribute("href", u.pathname + u.search + u.hash);
    });
  };
  religar(document.documentElement.dataset.tema);

  /* Botão de tema (à direita da barra): mostra para qual tema vai mudar */
  const botao = nav.querySelector(".tema");
  const mostrar = () => {
    const escuro = document.documentElement.dataset.tema === "dark";
    botao.innerHTML = escuro ? '☀️<span class="tx"> Claro</span>' : '🌙<span class="tx"> Escuro</span>';
    botao.title = botao.ariaLabel = escuro ? "Mudar para o tema claro" : "Mudar para o tema escuro";
  };
  const aplicar = t => {
    document.documentElement.dataset.tema = t;
    mostrar();
    dispatchEvent(new Event("resize"));   /* os simuladores redesenham os gráficos com as cores novas */
  };
  botao.addEventListener("click", () => {
    const novo = document.documentElement.dataset.tema === "dark" ? "light" : "dark";
    try { localStorage.setItem(CHAVE, novo); } catch {}
    aplicar(novo);
    if (!armazenamentoOk) { religar(novo); const u = new URL(location.href); u.searchParams.set("tema", novo); history.replaceState(null, "", u); }
  });
  escuroSistema.addEventListener("change", () => { if (!guardado()) aplicar(temaInicial()); });
  mostrar();

  document.addEventListener("DOMContentLoaded", () => {
    /* Marcadores <span data-logo="pet"> ou "unifei" viram logos */
    document.querySelectorAll("[data-logo]").forEach(el => { el.outerHTML = logo(el.dataset.logo); });
    religar(document.documentElement.dataset.tema);   /* links do corpo da página (cartões do Início) */
    if (ehSimulador) {
      const f = document.createElement("footer");
      f.className = "sim-foot";
      f.innerHTML = logo("unifei") + logo("pet") +
        `<span class="t" title="${AVISO}">PET-Energia · UNIFEI · ${AVISO}</span>`;
      document.body.append(f);
    }
  });
})();
