// Receitas da página do QR code (casadocamaraoam1.com.br/receitas/).
//
// Para cadastrar uma receita, copie o MODELO abaixo para dentro da lista
// RECEITAS (entre os colchetes), tire as barras de comentário e preencha.
// Fotos e vídeos vão na pasta receitas/midia/.
// Depois de cadastrar, rode: python3 receitas/gerar-compartilhamento.py
// (cria o link de compartilhar de cada receita, com foto e título na prévia do WhatsApp).
//
// MODELO:
// {
//   id: 'camarao-alho-e-oleo',              // vira o link da receita: só letras minúsculas, números e hífen
//   titulo: 'Camarão ao Alho e Óleo',
//   produto: 'camarao',                      // uma das chaves de PRODUTOS (lá embaixo); várias: ['camarao', 'lula']
//   foto: 'midia/camarao-alho-e-oleo.jpg',   // opcional: foto do prato (lista e versão em texto)
//   ficha: 'midia/camarao-alho-e-oleo-ficha.jpg', // opcional: arte completa da receita, mostrada no topo
//   video: 'midia/camarao-alho-e-oleo.mp4',  // opcional (vertical, 9:16)
//   descricao: 'Frase curta abaixo do título', // opcional
//   tempo: '20 min',                         // opcional
//   porcoes: '2 pessoas',                    // opcional (aparece como "Rende")
//   autor: 'Receita da chef Fulana',         // opcional
//   ingredientes: [
//     '500 g de camarão limpo',
//     '4 dentes de alho',
//     { grupo: 'Molho', itens: ['200 g de creme de leite'] }   // subgrupo opcional
//   ],
//   preparo: [
//     'Primeiro passo.',
//     { titulo: 'Faça o molho', texto: 'Passo com título.' },  // título opcional
//     { grupo: 'Preparo do arroz', itens: ['Passo 1.', 'Passo 2.'] } // subgrupo opcional (numeração recomeça)
//   ],
//   dicaTitulo: 'Dica da chef',              // opcional (padrão: "Dica importante")
//   dica: 'Dica importante.'                 // opcional
// },

window.RECEITAS = [
  {
    id: 'camarao-internacional',
    titulo: 'Camarão Internacional',
    produto: 'camarao',
    foto: 'midia/camarao-internacional.jpg',
    ficha: 'midia/camarao-internacional-ficha.jpg',
    ingredientes: [
      '1 fio de azeite',
      '1 colher de sopa de manteiga',
      '10 g de alho picado',
      '50 g de cebola picada',
      '150 g de ervilha fresca',
      '50 g de presunto picado',
      '400 g de creme de leite',
      '400 g de requeijão cremoso',
      '400 g de arroz branco cozido',
      '200 g de muçarela picada ou ralada, mais muçarela para gratinar',
      'Pimenta-do-reino ralada a gosto',
      '600 g de camarão refogado',
      'Batata palha caseira ou industrializada',
      'Camarões descascados, com a ponta do rabo, para decorar'
    ],
    preparo: [
      'Aqueça o azeite e a manteiga em uma panela.',
      'Refogue o alho e a cebola até dourarem levemente.',
      'Acrescente a ervilha fresca.',
      'Junte o presunto e mexa por cerca de 1 minuto.',
      'Acrescente o creme de leite e o requeijão. Mexa até o creme ficar homogêneo.',
      'Adicione o arroz cozido e misture bem.',
      'Junte a muçarela e mexa até começar a derreter.',
      'Tempere com pimenta-do-reino a gosto.',
      'Acrescente o camarão refogado e misture delicadamente.',
      'Transfira para um refratário.',
      'Cubra com muçarela. Leve ao forno preaquecido a 200 °C por 15 a 20 minutos, ou até gratinar.',
      'Retire do forno e finalize com batata palha.',
      'Decore com os camarões com a ponta do rabo e sirva em seguida.'
    ]
  },
  {
    id: 'salpicao-de-camarao',
    titulo: 'Salpicão de Camarão',
    produto: 'camarao',
    foto: 'midia/salpicao-de-camarao.jpg',
    ficha: 'midia/salpicao-de-camarao-ficha.jpg',
    porcoes: '2 kg',
    autor: 'Receita da chef Danielle Gomide',
    ingredientes: [
      '500 g de camarão',
      '200 g de batata palha',
      '100 g de azeitonas',
      '300 g de milho in natura ou em conserva',
      '100 g de ervilha',
      '200 g de cenoura ralada',
      '200 g de uvas-passas',
      '300 g de maçã verde em cubos',
      '100 g de cebola roxa picada',
      '20 g de salsinha picada',
      '10 g de cebolinha picada',
      'Azeite e sal a gosto',
      'Manteiga para refogar',
      '200 ml de água, se usar milho in natura',
      { grupo: 'Molho', itens: [
        '160 g de requeijão',
        '240 g de maionese',
        '200 g de creme de leite'
      ] }
    ],
    preparo: [
      { titulo: 'Refogue os camarões', texto: 'Seque bem, tempere com sal e refogue rapidamente em azeite. Retire da frigideira assim que ficarem rosados e opacos. Reserve 8 para decorar.' },
      { titulo: 'Refogue a cenoura e a ervilha', texto: 'Refogue separadamente em azeite e manteiga, usando 2 colheres de sobremesa de manteiga e sal a gosto.' },
      { titulo: 'Prepare o milho', texto: 'Refogue o milho in natura com azeite, 2 colheres de sopa de manteiga e sal. Junte 200 ml de água e cozinhe até ficar macio. Se usar milho em conserva, escorra.' },
      { titulo: 'Faça o molho', texto: 'Misture o requeijão, a maionese e o creme de leite até obter um creme homogêneo.' },
      { titulo: 'Monte o salpicão', texto: 'Deixe os refogados esfriarem. Junte o milho, a cenoura, a ervilha, as azeitonas, a maçã, as uvas-passas, a cebola, as ervas e os camarões. Misture com o molho.' },
      { titulo: 'Leve à geladeira', texto: 'Transfira para uma travessa e leve à geladeira para firmar e apurar o sabor.' },
      { titulo: 'Finalize na hora de servir', texto: 'Distribua a batata palha nas bordas e coloque os camarões reservados no centro.' }
    ]
  },
  {
    id: 'vatapa-de-camarao',
    titulo: 'Vatapá de Camarão',
    produto: 'camarao',
    foto: 'midia/vatapa-de-camarao.jpg',
    ficha: 'midia/vatapa-de-camarao-ficha.jpg',
    descricao: 'Uma receita simples e sofisticada para qualquer ocasião.',
    ingredientes: [
      '500 g de camarão',
      '1 cebola',
      '2 pimentas-de-cheiro',
      'Azeite de dendê',
      'Sal a gosto',
      '200 ml de leite de coco',
      '1 caixinha de creme de leite',
      '1 xícara de farinha de trigo ou maisena',
      '600 ml de água',
      'Jambu a gosto',
      { grupo: 'Para o caldo', itens: [
        'Cabeças do camarão',
        '1 litro de água',
        '1 cebola',
        '1 pimentinha-de-cheiro'
      ] }
    ],
    preparo: [
      'Bata as cabeças do camarão com 1 litro de água, 1 cebola e 1 pimentinha-de-cheiro. Coe e reserve.',
      'Refogue a cebola e as pimentas-de-cheiro no azeite de dendê. Junte o camarão e tempere com sal.',
      'Acrescente o leite de coco, o creme de leite e o caldo reservado.',
      'Bata a farinha de trigo ou a maisena com 600 ml de água no liquidificador. Junte ao vatapá e mexa até engrossar e ficar cremoso.',
      'Misture o jambu já cozido e sirva quente.'
    ]
  },
  {
    id: 'pao-de-alho-com-camarao',
    titulo: 'Pão de Alho com Camarão',
    produto: 'camarao',
    foto: 'midia/pao-de-alho-com-camarao.jpg',
    ficha: 'midia/pao-de-alho-com-camarao-ficha.jpg',
    descricao: 'Cremoso e irresistível.',
    ingredientes: [
      'Pão tipo baguete',
      'Maionese',
      'Queijo muçarela',
      'Salsinha',
      'Alho',
      'Sal a gosto',
      'Camarão eviscerado (M)'
    ],
    preparo: [
      'Corte a baguete ao meio, no sentido do comprimento.',
      'Misture a maionese, a muçarela ralada, o alho, a salsinha e o sal.',
      'Espalhe a pasta sobre o pão.',
      'Distribua os camarões por cima da pasta.',
      'Leve ao forno preaquecido até gratinar e os camarões estarem cozidos.',
      'Corte em porções e sirva quente.'
    ],
    dica: 'Descongele e seque bem os camarões antes de montar o pão.'
  },
  {
    id: 'camarao-refogado',
    titulo: 'Camarão Refogado',
    produto: 'camarao',
    foto: 'midia/camarao-refogado.jpg',
    ficha: 'midia/camarao-refogado-ficha.jpg',
    ingredientes: [
      'Camarão descongelado',
      'Azeite de oliva',
      'Sal a gosto',
      'Pimenta-do-reino a gosto'
    ],
    preparo: [
      'Depois de descongelar, seque bem o camarão com papel-toalha.',
      'Tempere com sal e pimenta-do-reino somente na hora de ir para a frigideira.',
      'Aqueça bem uma frigideira com azeite. Ela precisa estar bem quente.',
      'Coloque poucos camarões por vez, sem amontoar, para que eles selem e não cozinhem.',
      'Sele até ficar rosado de um lado; vire e sele rapidamente o outro lado. Retire da frigideira.'
    ],
    dica: 'O camarão tem proteína sensível: não deixe tempo demais na frigideira, para não ficar borrachudo.'
  },
  {
    id: 'creme-de-camarao',
    titulo: 'Creme de Camarão',
    produto: 'camarao',
    foto: 'midia/creme-de-camarao.jpg',
    ficha: 'midia/creme-de-camarao-ficha.jpg',
    ingredientes: [
      '1 kg de camarão rosa',
      '1 cebola grande',
      '2 tomates',
      '1 lata de creme de leite',
      '2 copos de leite',
      '2 colheres de Maizena',
      '3 colheres de requeijão',
      'Cheiro-verde, sal e pimenta-do-reino a gosto',
      'Azeite para refogar'
    ],
    preparo: [
      'Seque os camarões com papel-toalha. Tempere na hora com sal e pimenta-do-reino.',
      'Aqueça o azeite na frigideira. Refogue poucos camarões por vez, bem rapidamente dos dois lados, e reserve.',
      'Na mesma frigideira, refogue a cebola até dourar. Junte os tomates e o cheiro-verde.',
      'Adicione o leite com a Maizena diluída, mexa até engrossar e misture o requeijão.',
      'Junte o creme de leite e devolva os camarões ao creme quente para terminarem de cozinhar. Sirva.'
    ]
  },
  {
    id: 'salada-de-bacalhau',
    titulo: 'Salada de Bacalhau',
    produto: 'bacalhau',
    foto: 'midia/salada-de-bacalhau.jpg',
    ficha: 'midia/salada-de-bacalhau-ficha.jpg',
    porcoes: '1 kg',
    autor: 'Receita da chef Danielle Gomide · @chefdaniellegomide',
    ingredientes: [
      '500 g de bacalhau desfiado',
      '250 g de batata cortada em palitos',
      '250 g de cebola em meia-lua (rodelas cortadas ao meio)',
      '120 g de pimentão amarelo',
      '120 g de pimentão vermelho',
      '70 g de azeitonas pretas',
      '120 ml de azeite de oliva extravirgem',
      'Cebolinha e cheiro-verde a gosto',
      'Sal a gosto'
    ],
    preparo: [
      'Se utilizar bacalhau salgado, dessalgue-o previamente. Afervente o bacalhau, escorra e reserve a água do cozimento.',
      'Na mesma água, cozinhe as batatas cortadas em palitos de espessura média. Se forem muito compridos, corte-os ao meio. Deixe al dente, escorra e tempere com azeite e um pouco de sal.',
      'Refogue a cebola no azeite até ficar transparente. Retire e reserve.',
      'No mesmo azeite, refogue os pimentões vermelho e amarelo. Acrescente sal a gosto.',
      'Misture o bacalhau em lascas, a cebola, os pimentões, as azeitonas pretas, a cebolinha e o cheiro-verde.',
      'Acrescente as batatas, misture delicadamente para não quebrá-las e regue generosamente com azeite.'
    ],
    dicaTitulo: 'Dica da chef',
    dica: 'Utilize um azeite de boa qualidade. Ele faz toda a diferença no sabor.'
  },
  {
    id: 'bacalhoada',
    titulo: 'Bacalhoada',
    produto: 'bacalhau',
    foto: 'midia/bacalhoada.jpg',
    ficha: 'midia/bacalhoada-ficha.jpg',
    descricao: 'Com lombo de bacalhau (800 g).',
    porcoes: '4 a 5 pessoas',
    ingredientes: [
      '1 lombo de bacalhau dessalgado (800 g)',
      '500 ml de leite',
      '500 g de batatas em rodelas, pré-cozidas',
      '1 cebola grande em rodelas',
      '300 g de tomates-cereja inteiros',
      '½ pimentão vermelho em tiras',
      '½ pimentão amarelo em tiras',
      '10 a 12 ovos de codorna cozidos',
      'Azeitonas pretas a gosto (opcional)',
      'Azeite extravirgem a gosto',
      'Salsinha picada para finalizar',
      'Pimenta-do-reino a gosto (opcional)'
    ],
    preparo: [
      'Ferva o lombo de bacalhau no leite por cerca de 5 minutos. Retire do leite e reserve.',
      'Pré-cozinhe as batatas até ficarem levemente macias.',
      'Faça uma camada de batatas na travessa.',
      'Disponha o lombo de bacalhau sobre as batatas.',
      'Acrescente a cebola, os tomates-cereja inteiros e os pimentões.',
      'Distribua os ovos de codorna e as azeitonas.',
      'Regue com bastante azeite e, se quiser, tempere com pimenta-do-reino.',
      'Leve ao forno preaquecido a 180 °C por 30 a 35 minutos, até os legumes ficarem cozidos.',
      'Finalize com salsinha picada e sirva.'
    ]
  },
  {
    id: 'paella-de-frutos-do-mar',
    titulo: 'Paella de Frutos do Mar',
    produto: 'frutos-do-mar',
    foto: 'midia/paella-de-frutos-do-mar.jpg',
    ficha: 'midia/paella-de-frutos-do-mar-ficha.jpg',
    ingredientes: [
      '500 g de lula em anéis',
      '500 g de camarão sem casca',
      '500 g de mexilhões',
      '6 xícaras de água quente',
      '½ xícara de vinho branco',
      '½ pimentão vermelho',
      '½ pimentão amarelo',
      '3 xícaras de arroz parboilizado',
      '2 tomates ralados',
      '1 colher de sopa de páprica',
      '2 dentes de alho',
      '0,5 g de açafrão',
      '1 colher de sopa de azeite de oliva',
      'Sal e pimenta a gosto'
    ],
    preparo: [
      'Embrulhe o açafrão em papel-alumínio e aqueça no fogão por 4 a 5 minutos. Faça uma infusão com a água quente.',
      'Refogue o alho, os tomates e os pimentões no azeite.',
      'Junte a páprica, a lula e os mexilhões. Tempere com sal e pimenta.',
      'Adicione o arroz, o vinho e a infusão. Cozinhe em fogo brando.',
      'Grelhe os camarões em uma frigideira com azeite. Tempere com sal e pimenta.',
      'Misture os camarões ao arroz e finalize com um fio de azeite.'
    ]
  },
  {
    id: 'polvo-panela-pressao',
    titulo: 'Polvo Macio na Pressão',
    produto: 'polvo',
    foto: 'midia/polvo-panela-pressao.jpg',
    ficha: 'midia/polvo-panela-pressao-ficha.jpg',
    ingredientes: [
      '1 polvo de aproximadamente 800 g',
      '1 cebola grande em rodelas',
      'Sal a gosto',
      'Água conforme o manual da panela',
      'Azeite ou manteiga para dourar'
    ],
    preparo: [
      'Forre o fundo da panela com a cebola. Coloque o polvo por cima e tempere com sal.',
      'Adicione o volume mínimo de água indicado no manual da sua panela.',
      'Cozinhe por cerca de 15 minutos a partir do momento em que pegar pressão. Desligue e espere a pressão sair naturalmente antes de abrir.',
      { titulo: 'Finalização', texto: 'Doure os tentáculos em uma frigideira bem quente com azeite ou manteiga. Fatie e sirva.' }
    ],
    dicaTitulo: 'Como saber se está no ponto?',
    dica: 'Espete a parte mais grossa de um tentáculo com um palito. Se entrar com facilidade, está pronto. O tempo pode variar conforme o tamanho do polvo.'
  },
  {
    id: 'vieira-grelhada',
    titulo: 'Vieiras Grelhadas',
    produto: 'vieira',
    foto: 'midia/vieira-grelhada.jpg',
    ficha: 'midia/vieira-grelhada-ficha.jpg',
    descricao: 'Simples e sofisticadas.',
    ingredientes: [
      'Vieiras (quantidade desejada)',
      'Azeite de oliva',
      'Sal a gosto'
    ],
    preparo: [
      'Descongele completamente as vieiras na geladeira.',
      'Seque bem cada vieira com papel-toalha para garantir uma boa selagem.',
      'Aqueça uma frigideira com azeite até ficar bem quente.',
      'Adicione as vieiras e deixe dourar sem mexer.',
      'Vire e deixe dourar do outro lado, até estarem cozidas.',
      'Finalize com uma pitada de sal e sirva imediatamente.'
    ],
    dica: 'Evite cozinhar demais para preservar o sabor delicado e a textura das vieiras.'
  },
  {
    id: 'cauda-lagosta-mostarda-limao',
    titulo: 'Cauda de Lagosta com Molho de Mostarda e Limão',
    produto: 'lagosta',
    foto: 'midia/cauda-lagosta-mostarda-limao.jpg',
    ficha: 'midia/cauda-lagosta-mostarda-limao-ficha.jpg',
    descricao: 'Uma receita simples e sofisticada para qualquer ocasião.',
    ingredientes: [
      { grupo: 'Para a lagosta', itens: ['1 cauda de lagosta'] },
      { grupo: 'Para o molho', itens: [
        '2 dentes de alho',
        'Chicória a gosto',
        'Pimenta-do-reino a gosto',
        '1 colher de sopa de manteiga',
        'Azeite a gosto',
        '2 colheres de sopa de mostarda',
        'Suco de 1 limão'
      ] }
    ],
    preparo: [
      'Misture o alho picado, a chicória, a pimenta-do-reino, a manteiga, o azeite, a mostarda e o suco de limão até formar um molho homogêneo.',
      'Reserve uma parte do molho para servir. Abra a cauda ao meio e pincele o restante sobre a carne.',
      'Leve à churrasqueira ou ao forno preaquecido até a carne ficar opaca, macia e levemente dourada.',
      'Finalize com o molho reservado e sirva imediatamente.'
    ]
  },
  {
    id: 'carne-de-caranguejo',
    titulo: 'Carne de Caranguejo',
    produto: 'caranguejo',
    foto: 'midia/carne-de-caranguejo.jpg',
    ficha: 'midia/carne-de-caranguejo-ficha.jpg',
    ingredientes: [
      '1 kg de carne de caranguejo',
      '150 ml de azeite',
      '1 cebola grande picada',
      '4 pimentinhas-de-cheiro picadas',
      '2 dentes de alho picados',
      'Sal a gosto',
      'Cheiro-verde a gosto'
    ],
    preparo: [
      'Aqueça o azeite e refogue a cebola até ficar transparente.',
      'Adicione as pimentinhas-de-cheiro e refogue por mais alguns minutos. Acrescente o alho e mexa rapidamente para não queimar.',
      'Adicione a carne de caranguejo e misture bem.',
      'Ajuste o sal e cozinhe por 5 a 10 minutos.',
      'Finalize com o cheiro-verde e sirva.'
    ]
  },
  {
    id: 'arroz-de-caranguejo-leite-de-coco',
    titulo: 'Arroz de Caranguejo no Leite de Coco',
    produto: 'caranguejo',
    foto: 'midia/arroz-de-caranguejo-leite-de-coco.jpg',
    ficha: 'midia/arroz-de-caranguejo-leite-de-coco-ficha.jpg',
    descricao: 'Caranguejo Society',
    ingredientes: [
      '1 kg de carne de caranguejo',
      '200 g de arroz cru (aprox. 1 xícara de chá)',
      '500 ml de leite de coco',
      '150 ml de azeite',
      '1 cebola grande picada',
      '4 pimentinhas-de-cheiro picadas',
      '2 dentes de alho picados',
      'Sal a gosto',
      'Cheiro-verde a gosto'
    ],
    preparo: [
      { grupo: 'Preparo do caranguejo', itens: [
        'Aqueça o azeite e refogue a cebola até ficar transparente.',
        'Acrescente as pimentinhas-de-cheiro e, em seguida, o alho.',
        'Adicione a carne de caranguejo, ajuste o sal e refogue por 5 a 10 minutos.',
        'Acrescente 250 ml de leite de coco, deixe apurar por alguns minutos e reserve.'
      ] },
      { grupo: 'Preparo do arroz', itens: [
        'Prepare o arroz utilizando menos água do que de costume.',
        'Quando a água estiver quase secando, acrescente os 250 ml restantes de leite de coco e finalize o cozimento, mantendo o arroz úmido e cremoso.'
      ] },
      { grupo: 'Finalização', itens: [
        'Misture delicadamente o caranguejo refogado ao arroz e finalize com cheiro-verde a gosto.'
      ] }
    ],
    dica: 'A maior proporção de caranguejo valoriza o sabor. Caso queira, acrescente mais arroz de acordo com sua preferência.'
  }
];

// Produtos que viram os botões de filtro, nesta ordem. Só aparecem os que
// tiverem pelo menos uma receita.
window.PRODUTOS = {
  camarao: 'Camarão',
  'frutos-do-mar': 'Frutos do Mar',
  lagosta: 'Lagosta',
  polvo: 'Polvo',
  lula: 'Lula',
  vieira: 'Vieira',
  bacalhau: 'Bacalhau',
  salmao: 'Salmão',
  peixes: 'Peixes',
  caranguejo: 'Caranguejo',
  mexilhao: 'Mexilhão'
};
