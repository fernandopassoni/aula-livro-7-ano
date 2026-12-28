# Expedição Bem-Estar — Livro 7 ANO

**Aula-mãe mobile-first e offline com todos os capítulos do Livro 7 ANO — Atividade Física.**

Esta é a aula integrada do livro inteiro: **23 capítulos** do sumário organizados em **4 estações**. Cada missão tem objetivos, leitura ampliada em duas seções (quatro seções no capítulo 23), glossário, **três desafios** (69 no total), plano de cuidado e **BNCC em foco para o estudante**.

O material foi criado a partir de `LIVRO 7 ANO.pdf`. O conteúdo é autoral, inspirado nos 23 capítulos do livro, com atualização científica e revisão de linguagem para temas sensíveis.

## Como abrir

1. Abra `index.html` em um navegador atualizado (Chrome, Edge, Firefox ou Safari).
2. Não é necessário instalar nada, iniciar servidor ou estar conectado à internet.
3. Para levar ao celular como um arquivo, use **`Aula_Livro_7_ANO_mobile.html`** (na pasta `aulas/7ano/`) ou o ZIP de aulas.
4. O progresso fica salvo no armazenamento local do navegador usado. Não há cadastro, ranking, nota ou envio de dados.

## O que tem dentro

- **Home sempre disponível:** o botão Home fica no cabeçalho fixo, visível ao rolar qualquer missão.
- **Mapa do livro:** 23 cartões clicáveis em quatro estações — Movimento e saúde; Sistemas em movimento; Cuidado, corpo e rotina; Segurança e saúde no cotidiano.
- **23 missões aprofundadas:** cada capítulo tem 2 objetivos, leitura ampliada, glossário, três desafios de três alternativas, feedback explicativo, frase “Para guardar”, BNCC em foco e plano de cuidado. O capítulo 23 tem quatro seções de leitura.
- **BNCC em foco:** quadro visível na área do aluno em cada missão, com o código, a origem curricular e o texto da habilidade/competência. Há também um panorama de BNCC no mapa do livro.
- **Passaporte:** lista dos capítulos visitados e uma versão para imprimir ou salvar em PDF.
- **Progresso local:** 3 acertos por capítulo; sem ranking, sem notas. O botão de reiniciar apaga apenas este percurso.
- **Plano de cuidado:** 4 sugestões por capítulo; o estudante escolhe até 2, de forma opcional e mutável, sem caráter de prescrição.
- **Guia do professor:** proposta de 8 encontros, critérios de curadoria para temas sensíveis, adaptações de acessibilidade, gabarito comentado dos 69 desafios e fontes.
- **Podcasts:** nesta versão há 23 episódios, os capítulos 1 a 23 — as quatro estações completas. Da Estação 1: “Qual a importância da atividade física para a boa saúde?” (capítulo 1, 5 min 28 s), “Os benefícios mentais da atividade física para os adolescentes” (capítulo 2, 5 min 45 s), “A diferença entre atividade física e exercício físico?” (capítulo 3, 5 min 22 s) e “Nunca é tarde ou cedo demais para praticar atividades físicas” (capítulo 4, 5 min 38 s). Da Estação 2: “Músculos” (capítulo 5, 6 min 07 s), “O sistema musculoesquelético” (capítulo 6, 5 min 57 s), “Entendendo o metabolismo” (capítulo 7, 5 min 53 s), “Sistema cardiovascular” (capítulo 8, 5 min 40 s), “Sistema cardiorrespiratório e sistema cardiovascular” (capítulo 9, 5 min 46 s), “A importância da frequência cardíaca” (capítulo 10, 5 min 21 s), “Exercícios cardiovasculares ou aeróbicos” (capítulo 11, 5 min 45 s), “Flexibilidade” (capítulo 12, 5 min 44 s), “Atividade de força muscular” (capítulo 13, 5 min 36 s) e “O estímulo dos hormônios pela atividade física” (capítulo 14, 6 min 08 s). Da Estação 3: “Causas da obesidade na adolescência” (capítulo 15, 5 min 28 s) e “Lesões mais comuns na prática esportiva” (capítulo 16, 5 min 53 s) e “Uso de suplementos alimentares na adolescência” (capítulo 17, 6 min 02 s) e “Como manter uma boa postura?” (capítulo 18, 5 min 11 s) e “Rotina tecnológica e familiar” (capítulo 19, 5 min 16 s). Da Estação 4: “Primeiros socorros podem salvar vidas!” (capítulo 20, 5 min 53 s) e “Hipertensão arterial” (capítulo 21, 5 min 42 s) e “O que é diabetes?” (capítulo 22, 5 min 33 s) e “O uso de álcool e de substâncias tóxicas dentro de casa” (capítulo 23, 5 min 41 s). Todos têm player de áudio, capa quadrada, transcrição em 9 parágrafos e nota de curadoria. Os 23 áudios fornecidos estão integrados. As 23 aulas em PDF de `aulas/7ano/aulas_pdf/` serviram de roteiro-base; o pacote também está no [GitHub Releases do Livro 7 ANO](https://github.com/fernandopassoni/aula-livro-7-ano/releases/latest/download/Aulas_Livro_7_ANO_pdfs.zip).
- **Capa do livro** e identidade visual desta coleção, com fontes locais. A capa foi renderizada do PDF fornecido e recortada.

## Curadoria

O livro é o ponto de partida, não um roteiro para ensinar sem mediação. A aula adapta a linguagem e evita transformar trechos sobre peso, desempenho, corpo, suplementos, álcool ou outras drogas em regras ou diagnósticos. Leia a seção **Cuidados com o conteúdo** na aba Professor(a) antes de aplicar.

## Estrutura

```text
aulas/7ano/
├── Aula_Livro_7_ANO_mobile.html        # arquivo único offline
├── Aula_Livro_7_ANO_completo.pdf        # 23 aulas em PDF, 116 páginas
├── Aulas_Livro_7_ANO_pdfs.zip           # 23 PDFs individuais + 4 por estação
├── LEIA-ME_AULAS_7ANO.md                # mapa e nome dos PDFs
├── mapa_das_aulas_7ANO.csv
└── livro-7-ano/
    ├── index.html                       # aplicação web da aula
    ├── assets/
    │   ├── css/aula.css
    │   ├── js/app.js                    # dados das 23 missões, estações e BNCC
    │   ├── fonts/                       # Fredoka e Nunito Sans, com licenças
    │   └── img/capa-livro-7-ano.webp
    ├── src/
    │   ├── estilo.css
    │   └── gerar-html-unico.mjs         # gera o arquivo único
    ├── LEIA-ME.md
    ├── CREDITOS.md
    ├── mapa-do-livro.md
    └── package.json
```

## Editar e regenerar

Os dados das 23 missões ficam no início de `assets/js/app.js` (`STATIONS`, `MISSIONS` e `BNCC_CODES`). A aplicação não usa CDNs. Para regenerar o arquivo único:

```bash
node src/gerar-html-unico.mjs
```

O comando gera `../Aula_Livro_7_ANO_mobile.html`. Para recompilar o CSS (opcional; é preciso ter as dependências locais):

```bash
npm install
npm run css
```

O progresso desta versão usa a chave `expedicao-bem-estar-livro7-v1`, separada da chave do Livro 6 ANO.

## Publicação

**Publicado em:** <https://fernandopassoni.github.io/aula-livro-7-ano/> — repositório <https://github.com/fernandopassoni/aula-livro-7-ano>.

O site é um produto independente, em `aula-livro-7-ano`, e não altera o Livro 6 ANO. A página usa GitHub Pages a partir da branch `main`, na raiz. O arquivo único tem 163,71 MiB, com a capa e os 16 podcasts embutidos.

**Versão 1.3.0 — 28 de dezembro de 2026.** Livro 7 ANO: 23 missões, 4 estações, 69 desafios, BNCC do 7º ano e os 23 podcasts (capítulos 1 a 23). Série completa.
