// Receitas da página do QR code (casadocamaraoam1.com.br/receitas/).
//
// Para cadastrar uma receita, copie o MODELO abaixo para dentro da lista
// RECEITAS (entre os colchetes), tire as barras de comentário e preencha.
// Fotos e vídeos vão na pasta receitas/midia/.
//
// MODELO:
// {
//   id: 'camarao-alho-e-oleo',              // vira o link da receita: só letras minúsculas, números e hífen
//   titulo: 'Camarão ao Alho e Óleo',
//   produto: 'camarao',                      // uma das chaves de PRODUTOS (lá embaixo); várias: ['camarao', 'lula']
//   foto: 'midia/camarao-alho-e-oleo.jpg',   // opcional
//   video: 'midia/camarao-alho-e-oleo.mp4',  // opcional (vertical, 9:16)
//   tempo: '20 min',                         // opcional
//   porcoes: '2 pessoas',                    // opcional
//   ingredientes: [
//     '500 g de camarão limpo',
//     '4 dentes de alho'
//   ],
//   preparo: [
//     'Primeiro passo.',
//     'Segundo passo.'
//   ]
// },

window.RECEITAS = [
];

// Produtos que viram os botões de filtro, nesta ordem. Só aparecem os que
// tiverem pelo menos uma receita.
window.PRODUTOS = {
  camarao: 'Camarão',
  lagosta: 'Lagosta',
  polvo: 'Polvo',
  lula: 'Lula',
  vieira: 'Vieira',
  bacalhau: 'Bacalhau',
  salmao: 'Salmão',
  peixes: 'Peixes',
  caranguejo: 'Caranguejo e Siri',
  mexilhao: 'Mexilhão'
};
