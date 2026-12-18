# Almanaque das Datas Raras

Site estático interativo pronto para **GitHub Pages** reunindo todas as **366 datas do ano** (incluindo 29 de fevereiro), divididas em **7 níveis de raridade**, com **sorteador ponderado**, simulação em lote (`1x`, `5x`, `10x`, `100x`, `1.000x`), tabela oficial de probabilidades e coleção salva localmente no navegador (`localStorage`).

## Destaque Supremo
A data **15 de junho** é a única representante da raridade **Única (Suprema)**, com peso `1` em `460.491` (**0,000217%** / **1 em 460.491 sorteios**).

## Tabela de Raridades

| Raridade | Quantidade | Peso por data | Chance por data | 1 em ~X | Chance da categoria |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Comum | 176 | 2.000 | 0,4343% | 230 | 76,44% |
| Incomum | 95 | 900 | 0,1954% | 512 | 18,57% |
| Rara | 52 | 360 | 0,0782% | 1.279 | 4,07% |
| Épica | 26 | 140 | 0,0304% | 3.289 | 0,79% |
| Lendária | 11 | 50 | 0,0109% | 9.210 | 0,119% |
| Mítica | 5 | 16 | 0,00347% | 28.781 | 0,0174% |
| **Única (15 de junho)** | **1** | **1** | **0,000217%** | **460.491** | **0,000217%** |

## Arquivos do Projeto
- `index.html` — estrutura da página, sorteador, filtros e janela de detalhes
- `style.css` — visual escuro responsivo com bordas por raridade e efeito prismático para `15 de junho`
- `script.js` — geração das 366 datas, cálculo real das probabilidades, sorteador com `crypto.getRandomValues` e `localStorage`
- `README.md` — documentação do repositório

## Como publicar no GitHub Pages
1. Crie um repositório público no GitHub (sugestão: `almanaque-datas-raras`).
2. Envie `index.html`, `style.css`, `script.js` e `README.md` para a raiz do repositório.
3. Acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)` e clique em **Save**.
5. Aguarde cerca de 1 minuto e abra o link `https://SEU-USUARIO.github.io/almanaque-datas-raras/`.

## Como ajustar a dificuldade
No arquivo `script.js`, altere os valores de `peso` dentro de `const RARIDADES`. Todas as porcentagens da tabela e do catálogo se recalculam automaticamente.
