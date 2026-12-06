/* Barra de navegação e rodapé compartilhados.
   Para adicionar um simulador novo, inclua uma linha em ROTAS. */
(() => {
  const base = document.currentScript.dataset.base || "./";
  const ROTAS = [
    { nome: "Início", href: "" },
    { nome: "Solar", href: "solar/" },
    { nome: "Eólico", href: "eolico/" },
    { nome: "Hidrelétrico", href: "hidreletrico/" },
    { nome: "Caldeira", href: "caldeira/" },
    { nome: "Laudo (PDF)", href: "laudo/laudo-simuladores.pdf" }
  ];
  const AVISO = "Desenvolvido com auxílio de inteligência artificial (Claude, da Anthropic). Modelos simplificados, para fins didáticos.";
  const caminho = location.pathname;
  const dentro = r => r.href && caminho.includes("/" + r.href.split("/")[0] + "/");
  const emSimulador = ROTAS.some(dentro);
  const naRaiz = base === "./";
  const logo = (nome, alt) => `<picture><source media="(prefers-color-scheme: dark)" srcset="${base}shared/img/${nome}-dark.png"><img src="${base}shared/img/${nome}.png" alt="${alt}"></picture>`;

  const icone = document.createElement("link");
  icone.rel = "icon"; icone.href = base + "shared/img/pet.png";
  document.head.append(icone);

  const nav = document.createElement("nav");
  nav.className = "sim-nav";
  nav.innerHTML = `<a class="brand" href="${base}" title="PET-Energia"><span class="sim-chip">${logo("pet", "Logo do PET")}</span></a>` +
    ROTAS.map(r => {
      const ativo = r.href ? dentro(r) : !emSimulador;
      return `<a href="${base}${r.href}"${ativo ? ' class="on"' : ""}>${r.nome}</a>`;
    }).join("");

  const css = document.createElement("style");
  css.textContent = `
    :root{--nav-h:40px${naRaiz ? "" : ";--foot-h:34px"}}
    .sim-chip{display:inline-flex;align-items:center}.sim-chip picture{display:flex}
    .sim-nav{height:var(--nav-h);display:flex;gap:4px;align-items:center;padding:0 14px;
      background:var(--card);border-bottom:1px solid var(--bd);font:14px system-ui,sans-serif;
      overflow-x:auto;white-space:nowrap}
    .sim-nav a{color:var(--mut);text-decoration:none;padding:5px 12px;border-radius:8px}
    .sim-nav a:hover{color:var(--tx)}
    .sim-nav a.on{background:var(--ac);color:#fff}
    .sim-nav a.brand{padding:0 10px 0 0}.sim-nav a.brand:hover{background:none}
    .sim-nav .brand img{height:28px;display:block}
    .sim-foot{min-height:var(--foot-h,34px);display:flex;align-items:center;gap:12px;padding:3px 14px;
      background:var(--card);border-top:1px solid var(--bd);font:12px system-ui,sans-serif;color:var(--mut)}
    .sim-foot img{height:22px;display:block}
    .sim-foot span.t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    @media (max-width:900px){.sim-foot{flex-wrap:wrap;padding:8px 14px}.sim-foot span.t{white-space:normal}}
    @media (prefers-color-scheme:dark){.sim-nav a.on{color:#111}}`;
  document.head.append(css);
  document.body.prepend(nav);

  if (!naRaiz) {
    document.addEventListener("DOMContentLoaded", () => {
      const f = document.createElement("footer");
      f.className = "sim-foot";
      f.innerHTML = `<span class="sim-chip">${logo("unifei", "UNIFEI – Universidade Federal de Itajubá")}</span>` +
        `<span class="sim-chip">${logo("pet", "Logo do PET")}</span>` +
        `<span class="t" title="${AVISO}">PET-Energia · UNIFEI · ${AVISO}</span>`;
      document.body.append(f);
    });
  }
})();
