/* Projetos do portfólio.
   Cada cliente tem uma lista de projetos; cada projeto aponta para uma pasta em assets/
   com os slides em ordem (01.webp, 02.mp4...). Vídeo usa a imagem de mesmo número como capa.
   handle: @ no mockup   ·   ratio: proporção dos cards do cliente (o projeto pode ter a sua: encaixa no card sem cortar)   ·   cats: social | video | email | ads | 3d   ·   featured: aparece antes do "Ver todos" */
const WORK = [
  {"name": "Looke", "handle": "looke", "ratio": "4/5", "tag": "Social Media · Streaming", "period": "2025 — atualmente", projects: [
    {"title": "Cópia de Segurança", "dir": "assets/looke/copia-de-seguranca", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": true},
    {"title": "Do Universo de GTA para o Cinema", "dir": "assets/looke/do-universo-de-gta-para-o-cinema", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp"], "cats": ["social"], "featured": true},
    {"title": "Cinema Brasileiro", "dir": "assets/looke/cinema-brasileiro", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": true},
    {"title": "Trapaceando em Latim", "dir": "assets/looke/trapaceando-em-latim", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp"], "cats": ["social"], "featured": true},
    {"title": "Retrospectiva 2026", "dir": "assets/looke/retrospectiva-2026", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp"], "cats": ["social"], "featured": true},
    {"title": "Revista Looke", "dir": "assets/looke/revista-looke", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": true},
    {"title": "Clair de Lune", "dir": "assets/looke/clair-de-lune", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.mp4", "06.mp4", "07.mp4"], "cats": ["social", "video"], "featured": true},
    {"title": "Rainha dos Meus Sonhos", "dir": "assets/looke/rainha-dos-meus-sonhos", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": true},
    {"title": "Ano Novo Looke", "dir": "assets/looke/ano-novo-looke", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp"], "cats": ["social"], "featured": false},
    {"title": "Chapeuzinho", "dir": "assets/looke/chapeuzinho", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": false},
    {"title": "Departamento Q", "dir": "assets/looke/departamento-q", "slides": ["01.webp", "02.mp4", "03.mp4", "04.mp4", "05.mp4", "06.mp4", "07.webp"], "cats": ["social", "video"], "featured": false},
    {"title": "Destruição Iminente", "dir": "assets/looke/destruicao-iminente", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": false},
    {"title": "Filmes para Perder o Sono", "dir": "assets/looke/filmes-para-perder-o-sono", "slides": ["01.webp", "02.mp4", "03.mp4", "04.mp4", "05.webp"], "cats": ["social", "video"], "featured": false},
    {"title": "Filmes para se Apaixonar", "dir": "assets/looke/filmes-para-se-apaixonar", "slides": ["01.webp", "02.mp4", "03.mp4", "04.mp4", "05.mp4", "06.mp4"], "cats": ["social", "video"], "featured": false},
    {"title": "Indicações de Filmes Muito Específicas", "dir": "assets/looke/indicacoes-muito-especificas", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp"], "cats": ["social"], "featured": false},
    {"title": "Mês do Orgulho LGBT", "dir": "assets/looke/mes-do-orgulho-lgbt", "slides": ["01.webp", "02.mp4", "03.mp4", "04.webp"], "cats": ["social", "video"], "featured": false},
    {"title": "O Destino de Layla", "dir": "assets/looke/o-destino-de-layla", "slides": ["01.webp", "02.mp4", "03.webp"], "cats": ["social", "video"], "featured": false},
    {"title": "Pipoca", "dir": "assets/looke/pipoca", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": false},
    {"title": "Plano de Aposentadoria", "dir": "assets/looke/plano-de-aposentadoria", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"], "cats": ["social"], "featured": false},
    {"title": "Revista Looke 6 — Chad Michael Murray", "dir": "assets/looke/revista-looke-6-chad-michael-murray", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp"], "cats": ["social"], "featured": false},
    {"title": "Tacada de Mestre", "dir": "assets/looke/tacada-de-mestre", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp"], "cats": ["social"], "featured": false}
  ]},
  {"name": "Cazé TV", "handle": "cazetv", "ratio": "4/5", "tag": "Social Media · Esporte", "period": "2025 — Freelancer", projects: [
    {"title": "Copa do Mundo Feminina — Ingressos", "dir": "assets/cazetv/copa-feminina-ingressos", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Alysson tá voando", "dir": "assets/cazetv/alisson-gol-chelsea", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Flamengo x Vasco", "dir": "assets/cazetv/flamengo-x-vasco", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Fiorentina Campeã", "dir": "assets/cazetv/fiorentina-campea", "slides": ["01.webp"], "cats": ["social"]}
  ]},
  {"name": "Cicatricure", "handle": "cicatricure", "ratio": "1/1", "tag": "Social Media · Skincare", "period": "2024 — 2025", projects: [
    {"title": "Sérum Vitamina C", "dir": "assets/cicatricure/serum-vit-c", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Bio-Regenext", "dir": "assets/cicatricure/bio-regenext", "slides": ["01.webp", "02.webp", "03.webp"], "cats": ["social"]},
    {"title": "Seguidores", "dir": "assets/cicatricure/seguidores", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Carrossel 1", "dir": "assets/cicatricure/carrossel-1", "slides": ["01.webp", "02.webp", "03.webp", "04.webp"], "cats": ["social"]},
    {"title": "Carrossel 2", "dir": "assets/cicatricure/carrossel-2", "slides": ["01.webp", "02.webp", "03.webp", "04.webp"], "cats": ["social"]},
    {"title": "Carrossel 3", "dir": "assets/cicatricure/carrossel-3", "slides": ["01.webp", "02.webp", "03.webp", "04.webp"], "cats": ["social"]},
    {"title": "Protetor Solar", "dir": "assets/cicatricure/protetor-solar", "ratio": "4/5", "slides": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp"], "cats": ["social"]},
    {"title": "Menos sinais, mais você", "dir": "assets/cicatricure/menos-sinais", "ratio": "4/5", "slides": ["01.webp"], "cats": ["social"]}
  ]},
  {"name": "Tío Nacho", "handle": "tionacho", "ratio": "4/5", "tag": "Social Media · Haircare", "period": "2022 — 2023", projects: [
    {"title": "Quem usa, ama", "dir": "assets/tionacho/quem-usa-ama", "slides": ["01.webp", "02.webp", "03.webp"], "cats": ["social"]},
    {"title": "Engrossador", "dir": "assets/tionacho/engrossador", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Ginseng", "dir": "assets/tionacho/ginseng", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Os favoritos de vocês", "dir": "assets/tionacho/favoritos", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Queda", "dir": "assets/tionacho/queda", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Carrossel", "dir": "assets/tionacho/carrossel", "ratio": "1/1", "slides": ["01.webp", "02.webp", "03.webp"], "cats": ["social"]},
    {"title": "Anti-idade", "dir": "assets/tionacho/anti-idade", "ratio": "1/1", "slides": ["01.webp"], "cats": ["social"]},
    {"title": "Clareador", "dir": "assets/tionacho/clareador", "ratio": "1/1", "slides": ["01.webp"], "cats": ["social"]}
  ]}
];
