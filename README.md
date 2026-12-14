# Simuladores de energia

Site estático com simuladores interativos (solar, eólico, hidrelétrico, caldeira com ciclo Rankine, usina nuclear PWR (em desenvolvimento) e dispersão de poluentes) e o laudo técnico com as equações.

## Estrutura
```
index.html                              página inicial
solar/ eolico/ hidreletrico/ caldeira/ nuclear/ poluentes/  um simulador por pasta (index.html)
laudo/                                  laudo em PDF e código-fonte LaTeX (linkado só no rodapé da página inicial)
shared/estilo.css                       estilo comum a todas as páginas (cores na Seção 1)
shared/nav.js                           barra de navegação, rodapé e logos
shared/img/                             logos do PET e da UNIFEI
```

## Mudar cores
Edite só a **Seção 1** de `shared/estilo.css`:
- fundos, textos e bordas (`:root`);
- cor de destaque de cada simulador (`html[data-sim="..."]`);
- cor da identidade do site (`--marca`, azul da UNIFEI).

A paleta é clara de propósito: as logos originais do PET (preto) e da UNIFEI (azul-marinho) têm o maior contraste sobre fundos brancos ou muito claros.

## Testar localmente
```bash
python -m http.server 8000   # depois abra http://localhost:8000
```

## Publicar (GitHub Pages)
Settings → Pages → Deploy from a branch → main → / (root).

## Adicionar um simulador
1. Crie uma pasta `nome/` com um `index.html`.
2. Na tag `<html>`, inclua `data-sim="nome"`; no `<head>`, `<link rel="stylesheet" href="../shared/estilo.css">`.
3. Logo depois de `<body>`, inclua `<script src="../shared/nav.js" data-base="../"></script>`.
4. Em `shared/estilo.css`, defina a cor `html[data-sim="nome"]{--ac:...}` (modo claro e escuro).
5. Adicione uma linha em `ROTAS` (em `shared/nav.js`) e um cartão em `index.html`.

Use sempre links relativos (`solar/`, `../shared/nav.js`), nunca começando com `/`.
