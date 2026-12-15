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
    { nome: "Poluentes", href: "poluentes/" },
    { nome: "Nuclear 🚧", href: "nuclear/" }
    
  ];
  /* Links externos (ícones à direita da barra). Para trocar o endereço, edite aqui. */
  const REDES = [
    { nome: "GitHub", href: "https://github.com/PET-Energia/simuladores",
      d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" },
    { nome: "Instagram", href: "https://www.instagram.com/pet_energia/",
      d: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" }
  ];
  const iconeRede = r => `<a class="rede" href="${r.href}" target="_blank" rel="noopener noreferrer" title="${r.nome} do PET-Energia" aria-label="${r.nome} do PET-Energia">` +
    `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="${r.d}"/></svg></a>`;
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
    ? `<img class="logo" src="${base}shared/img/pet.png?v=10" alt="${ALT[nome]}">`
    : `<img class="logo logo-claro" src="${base}shared/img/${nome}.png?v=10" alt="${ALT[nome]}">` +
      `<img class="logo logo-escuro" src="${base}shared/img/${nome}-branco.png?v=10" alt="${ALT[nome]}">`;

  const icone = document.createElement("link");
  icone.rel = "icon"; icone.href = base + "shared/img/pet.png";
  document.head.append(icone);

  const nav = document.createElement("nav");
  nav.className = "sim-nav";
  nav.innerHTML = `<a class="brand" href="${base}" title="PET-Energia">${logo("pet")}</a>` +
    ROTAS.map(r => {
      const ativo = r.href ? dentro(r) : !emSimulador;
      return `<a href="${base}${r.href}"${ativo ? ' class="on"' : ""}>${r.nome}</a>`;
    }).join("") + `<span class="redes">${REDES.map(iconeRede).join("")}</span><button type="button" class="tema"></button>`;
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
