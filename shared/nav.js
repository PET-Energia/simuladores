/* Barra de navegação, rodapé fino e logos compartilhados.
   O visual (cores, tamanhos) fica em shared/estilo.css.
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
  const ALT = { pet: "Logo do PET", unifei: "UNIFEI – Universidade Federal de Itajubá" };
  const caminho = location.pathname;
  const dentro = r => r.href && caminho.includes("/" + r.href.split("/")[0] + "/");
  const emSimulador = ROTAS.some(dentro);
  const ehSimulador = document.documentElement.hasAttribute("data-sim");

  /* Logos originais (shared/img/pet.png e unifei.png); o tamanho vem do CSS */
  const logo = nome => `<img class="logo" src="${base}shared/img/${nome}.png" alt="${ALT[nome]}">`;

  const icone = document.createElement("link");
  icone.rel = "icon"; icone.href = base + "shared/img/pet.png";
  document.head.append(icone);

  const nav = document.createElement("nav");
  nav.className = "sim-nav";
  nav.innerHTML = `<a class="brand" href="${base}" title="PET-Energia">${logo("pet")}</a>` +
    ROTAS.map(r => {
      const ativo = r.href ? dentro(r) : !emSimulador;
      return `<a href="${base}${r.href}"${ativo ? ' class="on"' : ""}>${r.nome}</a>`;
    }).join("");
  document.body.prepend(nav);

  document.addEventListener("DOMContentLoaded", () => {
    /* Marcadores <span data-logo="pet"> ou "unifei" viram logos */
    document.querySelectorAll("[data-logo]").forEach(el => { el.outerHTML = logo(el.dataset.logo); });
    if (ehSimulador) {
      const f = document.createElement("footer");
      f.className = "sim-foot";
      f.innerHTML = logo("unifei") + logo("pet") +
        `<span class="t" title="${AVISO}">PET-Energia · UNIFEI · ${AVISO}</span>`;
      document.body.append(f);
    }
  });
})();
