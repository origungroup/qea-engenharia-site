# Site da QEA Engenharia

Página única em [Astro](https://astro.build), com HTML estático.

```
npm install
npm run dev      # desenvolvimento, http://localhost:4321
npm run build    # gera a pasta dist/
npm run preview  # confere o resultado, http://localhost:4322
```

## Onde mexer

| O quê | Onde |
|---|---|
| Textos da página | `src/data/conteudo.ts` |
| Obras, fichas e fotos dos cartões | `src/data/obras.ts` |
| Endereço, e-mail, link do formulário, título e descrição do Google | `src/data/site.ts` |
| Fotos | `src/assets/obras/<obra>/` e `src/assets/pessoas/` |
| Cores e fontes da marca | `src/styles/global.css` |

**Incluir a Cosmos:** criar `src/assets/obras/cosmos/` com as fotos (`01.jpg`, `02.jpg`…) e acrescentar um item no fim de `destaques`, em `src/data/obras.ts`. Bloco, ficha e galeria são montados sozinhos.

**Trocar as fotos provisórias** (Giovanni Vespe e Jessica Perez): substituir os arquivos de mesmo nome em `src/assets/pessoas/`.

## Prévia para o cliente

```
npm run previa
```

Gera o site e atualiza https://origungroup.github.io/qea-engenharia-site/ (branch `gh-pages`, só com arquivos gerados; o código fica na `main`).

## Publicação

Por padrão o site sai como prévia, bloqueado para o Google (`noindex`). Só na publicação oficial, gerar com a variável `PUBLIC_PUBLICADO=sim`.

O código de medição e de campanha da Pilon entra em `src/layouts/Base.astro`, no lugar marcado. Os botões já repassam `gclid`, `gbraid`, `wbraid`, `fbclid` e `utm_*` para o formulário e não sobrescrevem o que já estiver no link.
