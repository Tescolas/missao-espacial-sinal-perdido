# Missão Espacial: O Sinal Perdido

Protótipo digital integrante do trabalho **Narrativa transmídia e o hiperfoco autista: um protótipo digital**, de Clayton Chaves, no Curso de Especialização em Mídias Integradas na Educação do Instituto Federal de Santa Catarina (IFSC).

## Proposta pedagógica

Recurso demonstrativo para a sequência didática “Uma missão no Sistema Solar”, no componente de Ciências do 4º ano do Ensino Fundamental. O jogo propõe uma investigação narrativa em equipe, com mediação docente, rotas alternativas, registro das descobertas e continuidade autoral da história.

A proposta considera o hiperfoco e os interesses específicos de estudantes autistas sem pressupor que o mesmo interesse esteja presente em todos. O protótipo não foi aplicado nem avaliado empiricamente; não constitui evidência de eficácia pedagógica ou de acessibilidade validada.

## Autoria e uso de inteligência artificial

- **Concepção da proposta pedagógica, ideia do jogo e elaboração das perguntas:** Clayton Chaves, pesquisador.
- **Apoio técnico:** ChatGPT (plano Plus), utilizado no auxílio à arquitetura e à implementação da interface visual e das funcionalidades sonoras. A ferramenta foi usada como recurso auxiliar no desenvolvimento tecnológico, não como autora das questões.

## Como executar

Abra `index.html` em um navegador moderno, mantendo os demais arquivos e a pasta `assets` na mesma estrutura. Não é necessária instalação. O som ambiente é opcional e é sintetizado localmente pelo navegador; o protótipo não depende de arquivos de áudio externos. O diário de bordo utiliza o armazenamento local do navegador para guardar as respostas quando solicitado.

## Estrutura dos arquivos

- `index.html` — estrutura da interface e créditos do protótipo.
- `style.css` — estilos visuais.
- `game.js` — roteiro, ilustrações vetoriais, interações, percursos e diário de bordo.
- `audio.js` — funções do ambiente sonoro.
- `assets/aurora.png` — imagem original extraída do HTML, usada nas duas ocorrências da arte do personagem.

## Publicar com GitHub Pages

1. Crie um repositório público no GitHub, por exemplo, `missao-espacial-sinal-perdido`.
2. Envie o conteúdo deste pacote para a raiz do repositório, preservando a pasta `assets`.
3. Vá a Settings > Pages. Em Build and deployment, escolha Deploy from a branch, selecione `main` e `/(root)`, e salve.
4. Aguarde o endereço publicado nas configurações de Pages. Teste o jogo antes de inserir o link no artigo.

Este pacote preserva as perguntas, os percursos, os recursos visuais e as funções sonoras da versão HTML fornecida pelo pesquisador. Os arquivos foram separados para facilitar a consulta ao código e a publicação.
