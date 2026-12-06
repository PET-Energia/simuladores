# Simuladores de energia

Site estático com simuladores interativos (solar, eólico e hidrelétrico) e o laudo técnico com as equações.

## Estrutura
```
index.html                     página inicial
solar/ eolico/ hidreletrico/ caldeira/   um simulador por pasta (index.html)
laudo/                         laudo em PDF e código-fonte LaTeX
shared/nav.js                  barra de navegação e rodapé (com o aviso de IA)
shared/img/                    logos do PET e da UNIFEI
```

## Testar localmente
```bash
python -m http.server 8000   # depois abra http://localhost:8000
```

## Publicar (GitHub Pages)
Settings → Pages → Deploy from a branch → main → / (root).

## Adicionar um simulador
1. Crie uma pasta `nome/` com um `index.html`.
2. Logo depois de `<body>`, inclua `<script src="../shared/nav.js" data-base="../"></script>`.
3. Na regra `main{height:calc(100vh ...)}`, desconte a barra: `calc(100vh - var(--nav-h,0px) - ...)`.
4. Adicione uma linha em `ROTAS` (em `shared/nav.js`) e um cartão em `index.html`.

Use sempre links relativos (`solar/`, `../shared/nav.js`), nunca começando com `/`.
