# Livro 7 ANO — Expedição Bem-Estar

**Versão 1.1.3 — aula integrada de Atividade Física, com 23 missões em 4 estações e os podcasts dos capítulos 1 a 4 (Estação 1 completa).**

## Publicado

**https://fernandopassoni.github.io/aula-livro-7-ano/**

Repositório: <https://github.com/fernandopassoni/aula-livro-7-ano>

Aula-mãe mobile-first e offline com **23 capítulos do LIVRO 7 ANO — Atividade Física**, em quatro estações: Movimento e saúde; Sistemas em movimento; Cuidado, corpo e rotina; Segurança e saúde no cotidiano.

## O que o site contém

- mapa clicável com os 23 capítulos e 69 desafios;
- uma missão aprofundada por capítulo: 2 objetivos, leitura ampliada, glossário, **três desafios** (69 no total), feedback, BNCC em foco e plano de cuidado;
- leitura em duas seções por missão; o capítulo 23 tem quatro seções (álcool, tabaco e outras drogas, segurança no trânsito e plano de exercícios);
- progresso local, sem notas, ranking ou cadastro;
- passaporte do livro, com opção de imprimir/salvar PDF;
- guia do professor com plano de 8 encontros, curadoria de temas sensíveis, acessibilidade e gabarito comentado dos 69 desafios;
- BNCC conferida no documento oficial do MEC (2018): competências gerais 2, 5, 7, 8 e 10; habilidades de Ciências e Educação Física;
- 23 aulas em PDF, com capa, leitura, desafios, glossário, plano de cuidado, BNCC e gabarito — **arquivos-base dos podcasts**. [Baixar o pacote de PDFs (23 aulas)](https://github.com/fernandopassoni/aula-livro-7-ano/releases/latest/download/Aulas_Livro_7_ANO_pdfs.zip).

**Nesta versão há 4 de 23 podcasts, todos os capítulos da Estação 1:** “Qual a importância da atividade física para a boa saúde?” (capítulo 1, 5 min 28 s), “Os benefícios mentais da atividade física para os adolescentes” (capítulo 2, 5 min 45 s), “A diferença entre atividade física e exercício físico?” (capítulo 3, 5 min 22 s) e “Nunca é tarde ou cedo demais para praticar atividades físicas” (capítulo 4, 5 min 38 s), todos com player de áudio, capa quadrada, transcrição em 9 parágrafos e nota de curadoria. Os outros 19 áudios serão inseridos quando fornecidos. As 23 aulas em PDF serviram de roteiro-base a esses episódios.

A página foi testada em celular e computador, sem rede. Usa caminhos relativos, portanto funciona também em subpasta do GitHub Pages.

## Como atualizar

Edite os arquivos e envie o commit:

```bash
git add -A
git commit -m "Atualizar aula"
git push
```

O GitHub Pages refaz o deploy a cada push na branch `main`. A configuração usada é **Settings → Pages → Deploy from a branch → main → / (root)**. O arquivo `.nojekyll` evita o processamento como Jekyll.

Se for necessário recriar a publicação: crie um repositório público vazio, adicione o remoto, envie `main` e ative o Pages nessa configuração.

## Observação

A hospedagem é estática e pública: qualquer pessoa com a URL pode abrir. O progresso fica apenas no `localStorage` do navegador de cada dispositivo. O livro-base e o PDF original não são redistribuídos; consulte `CREDITOS.md`.
