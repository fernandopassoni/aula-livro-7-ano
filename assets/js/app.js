/* Expedição Bem-Estar — Livro 7 ANO. Versão aprofundada, offline, sem dependências externas. */
(() => {
  'use strict';

  const STATIONS = 
[
  {
    "id": 1,
    "kicker": "Estação 1",
    "title": "Movimento e saúde",
    "summary": "Por que se mover e como diferentes formas de atividade física cabem na vida e na escola.",
    "color": "#F3CA62",
    "soft": "#FFF1BD",
    "ink": "#173F35"
  },
  {
    "id": 2,
    "kicker": "Estação 2",
    "title": "Sistemas em movimento",
    "summary": "Músculos, ossos, metabolismo, circulação, respiração e as capacidades físicas em ação.",
    "color": "#EF8D6D",
    "soft": "#FEE5DA",
    "ink": "#173F35"
  },
  {
    "id": 3,
    "kicker": "Estação 3",
    "title": "Cuidado, corpo e rotina",
    "summary": "Obesidade, lesões, suplementos, postura e o uso das tecnologias: cuidar é compreender e ajustar.",
    "color": "#CBB7F5",
    "soft": "#F0E8FF",
    "ink": "#173F35"
  },
  {
    "id": 4,
    "kicker": "Estação 4",
    "title": "Segurança e saúde no cotidiano",
    "summary": "Primeiros socorros, hipertensão, diabetes, álcool, trânsito seguro e um plano de movimento possível.",
    "color": "#7CC3DC",
    "soft": "#E2F4F8",
    "ink": "#173F35"
  }
];
  const MISSIONS = 
[
  {
    "id": 1,
    "station": 1,
    "lesson": 1,
    "pages": "8–11",
    "pdfPages": "5–7",
    "title": "Qual a importância da atividade física para a boa saúde?",
    "objectives": [
      "Explicar como a atividade física regular contribui para a saúde do corpo, da mente e das relações sociais.",
      "Valorizar diferentes formas de movimento, sem comparar desempenhos nem transformar saúde em prova."
    ],
    "reading": [
      {
        "title": "Muito além da academia",
        "paras": [
          "Atividade física é qualquer movimento feito pelos músculos que exige energia: brincar, caminhar até a escola, pedalar, dançar, arrumar a casa, fazer educação física ou jogar bola. Ela está no lazer, no estudo, no transporte e nas tarefas do dia a dia. Por isso, não se resume a treinos, competições ou ao que acontece dentro de uma academia.",
          "Quando o corpo se move com regularidade, o coração fica mais forte e bombeia sangue com mais eficiência. Músculos, ossos, equilíbrio e mobilidade também se beneficiam. Para jovens de 5 a 17 anos, a Organização Mundial da Saúde (OMS) recomenda, em média, 60 minutos por dia de atividade moderada a vigorosa e fortalecimento de músculos e ossos ao menos três dias por semana. Esse tempo pode ser acumulado ao longo do dia."
        ]
      },
      {
        "title": "Saúde é um conjunto",
        "paras": [
          "Saúde não é só não estar doente: envolve bem-estar físico, mental e social, além de condições de vida e acesso a cuidados. A atividade física regular pode reduzir o risco de doenças cardiovasculares e de diabetes tipo 2 e contribuir para o humor, o sono, a concentração e a convivência. Ela ajuda, mas não faz tudo sozinha.",
          "Cada pessoa tem um corpo, um tempo e uma história. Cobrar o mesmo desempenho de todos ou prometer resultados milagrosos não combina com ciência nem com cuidado. O que ajuda é encontrar movimentos possíveis e prazerosos, respeitar os limites e pedir orientação quando necessário, lembrando que qualquer movimento conta."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Atividade física",
        "definition": "Qualquer movimento feito pelos músculos que exige energia, como brincar, caminhar, dançar ou cuidar da casa."
      },
      {
        "term": "Saúde",
        "definition": "Estado de bem-estar físico, mental e social, que depende de condições de vida, cuidados e relações de apoio."
      },
      {
        "term": "Doenças cardiovasculares",
        "definition": "Condições que afetam o coração e os vasos sanguíneos, como infarto e derrame."
      },
      {
        "term": "Diabetes tipo 2",
        "definition": "Doença crônica em que o corpo não usa bem a insulina, hormônio que ajuda a controlar o açúcar no sangue."
      }
    ],
    "quiz": [
      {
        "question": "Qual das situações abaixo conta como atividade física?",
        "choices": [
          "Apenas a musculação feita na academia.",
          "Somente esportes competitivos, como futebol ou vôlei.",
          "Caminhar até a escola, brincar ou varrer o quintal."
        ],
        "answer": 2,
        "feedback": "Atividade física é qualquer movimento dos músculos que exige energia. Por isso, ela está também nas tarefas domésticas, nas brincadeiras e nos deslocamentos, não só no esporte ou na academia."
      },
      {
        "question": "O que a atividade física regular pode fazer pela saúde de um adolescente?",
        "choices": [
          "Fortalecer o coração, os músculos e os ossos e favorecer o sono, o humor e a concentração.",
          "Garantir que a pessoa nunca fique doente.",
          "Substituir a alimentação variada e o acompanhamento de saúde."
        ],
        "answer": 0,
        "feedback": "O movimento regular traz benefícios a vários sistemas do corpo e ao bem-estar, mas não é uma garantia contra todas as doenças nem substitui outros cuidados e condições de vida."
      },
      {
        "question": "Uma escola quer incentivar a atividade física de todo o 7º ano. Qual proposta é mais inclusiva?",
        "choices": [
          "Premiar quem correr mais rápido e divulgar o desempenho de todos.",
          "Oferecer opções variadas de movimento, adaptadas aos gostos e às possibilidades de cada pessoa.",
          "Pedir que todos façam o mesmo teste físico e comparem os resultados publicamente."
        ],
        "answer": 1,
        "feedback": "Opções variadas e adaptadas ampliam a participação e acolhem diferentes corpos e histórias. Rankings e exposição pública de resultados podem excluir e constranger quem não se encaixa em um padrão."
      }
    ],
    "care": [
      "Experimentar um movimento de que você goste, como dançar, caminhar, pedalar ou brincar.",
      "Observar como você se sente depois de se mover, sem avaliar seu corpo como nota.",
      "Levantar e alongar o corpo por alguns minutos entre uma tarefa e outra, quando fizer sentido.",
      "Convidar alguém para se movimentar com você, sem competição; se sentir dor ou mal-estar, avisar um adulto."
    ],
    "takeaway": "Mover-se de diferentes maneiras, no ritmo possível, cuida do corpo, da mente e das relações.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "CG10",
      "EF67EF10"
    ]
  },
  {
    "id": 2,
    "station": 1,
    "lesson": 2,
    "pages": "12–15",
    "pdfPages": "8–10",
    "title": "Os benefícios mentais da atividade física para os adolescentes",
    "objectives": [
      "Descrever como a atividade física pode influenciar o humor, o sono, a concentração e a convivência dos adolescentes.",
      "Reconhecer que o movimento é parte de um cuidado amplo da saúde mental, sem substituir ajuda profissional."
    ],
    "reading": [
      {
        "title": "Cérebro em movimento",
        "paras": [
          "Quando você se move, o cérebro também trabalha. A atividade física favorece o fluxo de sangue para o cérebro e a liberação de substâncias, como a endorfina, que participam da sensação de prazer, da motivação e do controle do estresse. Em adolescentes, isso pode aparecer como mais disposição, melhor humor e mais recursos para lidar com as pressões da idade.",
          "A ciência ainda investiga os detalhes, mas há boas evidências de que o movimento regular contribui para a saúde mental. Atividades aeróbicas, como caminhar, pedalar ou dançar, parecem estimular a produção de fatores que ajudam os neurônios a formar novas conexões. Essa neuroplasticidade é gradual e diferente para cada pessoa: não existe fórmula mágica."
        ]
      },
      {
        "title": "Foco, sono e relações",
        "paras": [
          "Depois de se movimentar, muita gente relata mais foco nos estudos e sono de melhor qualidade. Dormir bem também favorece a memória, a atenção e a regulação das emoções. Já jogos, danças e esportes coletivos criam oportunidades de conviver, cooperar e desenvolver autoconfiança. O movimento, assim, também é uma forma de expressão e de pertencimento.",
          "A atividade física pode ajudar a aliviar sintomas de ansiedade e de depressão, mas não é cura e não substitui terapia, medicação ou acompanhamento. Se a tristeza, a preocupação ou o desânimo persistirem, procure um adulto de confiança e um profissional de saúde. E não é preciso gostar de suar ou de competir: cada pessoa encontra seu jeito de se mover. Cobranças e comparações podem fazer mal e não ajudam a cuidar da saúde mental."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Endorfina",
        "definition": "Substância produzida pelo corpo que participa da sensação de bem-estar e da modulação da dor."
      },
      {
        "term": "Neuroplasticidade",
        "definition": "Capacidade do cérebro de mudar e formar novas conexões ao longo da vida."
      },
      {
        "term": "Ansiedade",
        "definition": "Sensação de preocupação ou medo que pode ser passageira, mas atrapalha a rotina quando é intensa e persistente."
      },
      {
        "term": "Saúde mental",
        "definition": "Bem-estar emocional, psicológico e social que influencia como pensamos, sentimos e convivemos."
      }
    ],
    "quiz": [
      {
        "question": "De que modo a atividade física pode contribuir para a saúde mental de adolescentes?",
        "choices": [
          "Pode favorecer o humor, o sono e a concentração, como parte de um cuidado amplo.",
          "Funciona como cura para qualquer problema de saúde mental.",
          "Só ajuda quem pratica esportes competitivos."
        ],
        "answer": 0,
        "feedback": "O movimento pode beneficiar humor, sono, atenção e convivência, mas não funciona como cura nem substitui terapia ou acompanhamento profissional. Ele é uma parte possível do cuidado."
      },
      {
        "question": "Qual afirmação sobre atividade física e saúde mental é mais adequada?",
        "choices": [
          "Quem se sente triste precisa apenas se exercitar para ficar bem.",
          "O movimento pode ajudar, e sintomas persistentes pedem apoio de um adulto e de um profissional de saúde.",
          "Quem não gosta de competir não pode ter benefícios com o movimento."
        ],
        "answer": 1,
        "feedback": "A atividade física pode colaborar com o bem-estar, mas não é suficiente sozinha. Quando tristeza, ansiedade ou desânimo persistem, é importante buscar escuta e apoio profissional."
      },
      {
        "question": "Uma estudante está ansiosa com as provas. Qual atitude combina com o que você leu?",
        "choices": [
          "Trocar a orientação do profissional de saúde por uma caminhada e parar o acompanhamento.",
          "Evitar qualquer atividade física, porque ela não interfere nas emoções.",
          "Escolher um movimento possível, observar como se sente e conversar com um adulto de confiança se a ansiedade continuar."
        ],
        "answer": 2,
        "feedback": "Um movimento possível pode ajudar no dia a dia, mas não substitui apoio profissional. Se a ansiedade continuar atrapalhando a rotina, conversar com um adulto de confiança é um passo importante."
      }
    ],
    "care": [
      "Escolher um movimento que ajude a aliviar o estresse, como dançar, caminhar ou jogar com amigos.",
      "Observar seu humor e sua concentração depois de se mover, sem transformar bom humor em cobrança.",
      "Contar a um adulto de confiança se a tristeza ou a preocupação estiverem atrapalhando sua rotina.",
      "Fazer uma pausa para se movimentar durante os estudos, se isso ajudar você a se concentrar."
    ],
    "takeaway": "Mover-se pode dar força ao corpo e à mente, mas cuidar da saúde mental também envolve apoio e escuta.",
    "bncc": [
      "CG8",
      "CG10",
      "EF67EF09",
      "EF67EF10"
    ]
  },
  {
    "id": 3,
    "station": 1,
    "lesson": 3,
    "pages": "16–19",
    "pdfPages": "11–14",
    "title": "A diferença entre atividade física e exercício físico?",
    "objectives": [
      "Diferenciar atividade física de exercício físico, com exemplos do cotidiano.",
      "Valorizar diferentes formas de se movimentar, sem hierarquizar quem treina e quem não treina."
    ],
    "reading": [
      {
        "title": "Duas ideias que se cruzam",
        "paras": [
          "Atividade física é qualquer movimento feito pelos músculos que gasta energia. Ela está no caminho até a escola, nas brincadeiras, nas tarefas domésticas, no trabalho, nas aulas de educação física e nos esportes. Pode ser espontânea ou organizada. Quando você varre o quintal ou sobe escadas, por exemplo, já está fazendo atividade física.",
          "O exercício físico é uma parte da atividade física: é planejado, estruturado e repetido, com o objetivo de melhorar ou manter a aptidão física, como força, resistência, flexibilidade e equilíbrio. Musculação, natação e corrida com treino são exemplos. Todo exercício é atividade física, mas nem toda atividade física é exercício."
        ]
      },
      {
        "title": "O que conta para a saúde",
        "paras": [
          "O corpo não separa o movimento em caixas. Deslocamentos a pé, trabalho em casa e uma caminhada feita de propósito somam atividade ao longo do dia e trazem benefícios. Academia ou aula particular podem ajudar, mas não são o único caminho. Escolher algo que caiba na rotina e dê prazer é uma boa forma de começar e manter a constância.",
          "Qualquer movimento já conta, inclusive em pequenos momentos do dia. Com regularidade e mais tempo, os benefícios tendem a crescer. Aumentar aos poucos o tempo e a intensidade é geralmente mais seguro do que começar com tudo. Vale respeitar o próprio ritmo e procurar orientação profissional se houver dor, condição de saúde ou dúvida. E não há mérito em sentir dor: desconforto forte pede pausa e atenção."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Atividade física",
        "definition": "Qualquer movimento feito pelos músculos que exige energia, inclusive nas tarefas do dia a dia."
      },
      {
        "term": "Exercício físico",
        "definition": "Atividade planejada, estruturada e repetida para melhorar ou manter a aptidão física."
      },
      {
        "term": "Aptidão física",
        "definition": "Conjunto de capacidades relacionadas ao movimento, como força, resistência, flexibilidade e equilíbrio."
      },
      {
        "term": "Regularidade",
        "definition": "Constância com que uma atividade é realizada ao longo do tempo."
      }
    ],
    "quiz": [
      {
        "question": "Qual das situações é exemplo de exercício físico?",
        "choices": [
          "Caminhar até a padaria para comprar pão.",
          "Fazer uma série de musculação planejada, repetida e com objetivo de fortalecer os músculos.",
          "Varrer o quintal em um dia de faxina."
        ],
        "answer": 1,
        "feedback": "O exercício é uma atividade planejada, estruturada e repetida com um objetivo, como fortalecer músculos. Caminhar para comprar pão ou varrer o quintal são atividades físicas do dia a dia, mesmo sem treino."
      },
      {
        "question": "Qual frase diferencia corretamente atividade física e exercício físico?",
        "choices": [
          "Todo exercício é atividade física, mas nem toda atividade física é exercício.",
          "Toda atividade física é exercício, porque qualquer movimento exige planejamento.",
          "Exercício e atividade física são a mesma coisa, pois os dois gastam energia."
        ],
        "answer": 0,
        "feedback": "O exercício é uma parte da atividade física: todo exercício é atividade física, mas uma caminhada até a escola, por exemplo, não é um exercício planejado e repetido."
      },
      {
        "question": "Uma pessoa não tem tempo para academia. O que a leitura sugere?",
        "choices": [
          "Que ela deve abandonar a ideia de se movimentar, pois poucos minutos não contam.",
          "Que só existe benefício se houver treino estruturado diário.",
          "Que movimentos do dia a dia, como deslocamentos e tarefas domésticas, já contam e podem fazer parte de uma rotina mais ativa."
        ],
        "answer": 2,
        "feedback": "Qualquer movimento conta, inclusive os do dia a dia. Academia é uma opção, não a única. Aumentar aos poucos o tempo e a regularidade tende a ampliar os benefícios, sem exigir que todo mundo treine do mesmo jeito."
      }
    ],
    "care": [
      "Observar quais movimentos você já faz no dia, como ir à escola, cuidar da casa ou brincar.",
      "Testar um exercício que faça sentido para você e começar com o tempo que é possível.",
      "Escolher um movimento prazeroso que dê para manter com certa regularidade.",
      "Procurar orientação profissional antes de aumentar o ritmo se houver dor ou alguma condição de saúde."
    ],
    "takeaway": "Todo exercício é atividade física, mas nem toda atividade física é exercício; diferentes formas de movimento podem cuidar da saúde.",
    "bncc": [
      "CG2",
      "CG8",
      "EF67EF08",
      "EF67EF10"
    ]
  },
  {
    "id": 4,
    "station": 1,
    "lesson": 4,
    "pages": "20–23",
    "pdfPages": "15–16",
    "title": "Nunca é tarde ou cedo demais para praticar atividades físicas",
    "objectives": [
      "Conhecer as recomendações da Organização Mundial da Saúde (OMS) sobre atividade física para crianças, adolescentes, adultos e pessoas idosas.",
      "Reconhecer que é possível começar em qualquer idade, adaptando o movimento às próprias possibilidades e buscando apoio quando necessário."
    ],
    "reading": [
      {
        "title": "Recomendações para cada idade",
        "paras": [
          "Dos 5 aos 17 anos, a Organização Mundial da Saúde (OMS) recomenda acumular, em média, 60 minutos por dia de atividade física moderada a vigorosa. Também é recomendado incluir atividades que fortaleçam músculos e ossos ao menos três dias por semana e reduzir o tempo sentado, principalmente diante das telas. Para quem se move pouco, a sugestão é começar com o possível e aumentar aos poucos.",
          "Dos 18 aos 64 anos, a referência é de 150 a 300 minutos semanais de atividade moderada, ou de 75 a 150 minutos de atividade vigorosa, com fortalecimento muscular em dois ou mais dias. A partir dos 65 anos, entram também exercícios de equilíbrio para reduzir o risco de quedas. Condições de saúde, deficiências e outras necessidades pedem adaptação com apoio profissional."
        ]
      },
      {
        "title": "Começar de onde é possível",
        "paras": [
          "Nunca é cedo demais: o movimento na infância e na adolescência contribui para ossos, músculos, coração, aprendizado e convivência. Nunca é tarde também: pessoas idosas que passam a se movimentar podem ganhar força, equilíbrio e disposição. O corpo responde ao que lhe é oferecido com regularidade, mas o ritmo e os limites mudam de pessoa para pessoa.",
          "Falta de tempo, de dinheiro, de segurança ou de espaços acessíveis são barreiras reais, não falhas de caráter. Caminhar, dançar, brincar, cuidar da casa, fazer educação física ou praticar um esporte adaptado podem caber no dia a dia. Vale escolher algo possível, usar proteção quando necessário e buscar apoio, sem promessas de cura nem metas de corpo perfeito."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Atividade moderada",
        "definition": "Movimento que aumenta a respiração e os batimentos do coração, mas ainda permite conversar."
      },
      {
        "term": "Atividade vigorosa",
        "definition": "Movimento intenso, que faz respirar rápido e dificulta manter uma conversa."
      },
      {
        "term": "Fortalecimento muscular",
        "definition": "Atividades que exigem dos músculos trabalho contra alguma resistência, como subir escadas ou carregar peso."
      },
      {
        "term": "Equilíbrio",
        "definition": "Capacidade de manter o corpo estável em diferentes posições e movimentos, ajudando a prevenir quedas."
      }
    ],
    "quiz": [
      {
        "question": "Segundo as orientações da OMS apresentadas na leitura, quanto tempo de atividade física moderada a vigorosa é recomendado, em média, para adolescentes?",
        "choices": [
          "Cerca de 60 minutos por dia, incluindo fortalecimento de músculos e ossos ao menos três vezes por semana.",
          "Cerca de 60 minutos por semana, apenas em dias de aula.",
          "Cerca de 30 minutos por dia, sem necessidade de atividades de fortalecimento."
        ],
        "answer": 0,
        "feedback": "A recomendação para 5 a 17 anos é acumular, em média, 60 minutos diários de atividade moderada a vigorosa. Esse tempo pode ser distribuído ao longo do dia, e o fortalecimento muscular e ósseo entra ao menos três dias por semana."
      },
      {
        "question": "Uma pessoa de 70 anos quer começar a se movimentar. Qual orientação está alinhada à leitura?",
        "choices": [
          "Ela não deve começar, pois o corpo em idade avançada já não responde ao movimento.",
          "Ela deve começar direto com exercícios vigorosos todos os dias.",
          "Ela pode começar com o movimento possível e, com apoio profissional, incluir equilíbrio e fortalecimento."
        ],
        "answer": 2,
        "feedback": "Nunca é tarde: adultos mais velhos podem ganhar força, equilíbrio e disposição. Começar do possível e contar com apoio profissional é mais adequado do que impor metas ou desistir por causa da idade."
      },
      {
        "question": "Qual afirmação combina com a ideia de que nunca é cedo ou tarde demais para se movimentar?",
        "choices": [
          "Só vale começar a se movimentar na infância, porque depois o corpo não se adapta.",
          "Diferentes idades e condições pedem formas adaptadas de movimento; a regularidade importa mais que a perfeição.",
          "Pessoas idosas devem evitar atividade física para não cair."
        ],
        "answer": 1,
        "feedback": "O corpo responde ao movimento em idades diferentes, desde que a atividade seja ajustada às possibilidades e, quando preciso, orientada por profissional. Começar pequeno já é um começo."
      }
    ],
    "care": [
      "Escolher uma atividade leve e prazerosa para começar e aumentar aos poucos, se quiser.",
      "Fazer pausas para levantar e se movimentar durante os períodos de tela.",
      "Convidar alguém de outra idade, como irmão, avô ou vizinho, para se movimentar junto.",
      "Pedir orientação profissional se tiver uma condição de saúde, dores frequentes ou alguma deficiência."
    ],
    "takeaway": "O corpo responde ao movimento em qualquer idade; começar com o que é possível já é um ganho.",
    "bncc": [
      "CG8",
      "CG10",
      "EF67EF08",
      "EF67EF09"
    ]
  },
  {
    "id": 5,
    "station": 2,
    "lesson": 1,
    "pages": "24–25",
    "pdfPages": "17–18",
    "title": "Músculos",
    "objectives": [
      "Descrever os principais tipos de músculo e como a contração muscular produz movimento.",
      "Reconhecer que a força muscular se adapta ao uso e que o cuidado inclui movimento, descanso e respeito aos limites."
    ],
    "reading": [
      {
        "title": "Tecido que se contrai",
        "paras": [
          "Os músculos são tecidos formados por células capazes de se contrair. Há três tipos principais: o músculo esquelético, preso aos ossos, que em geral movemos de forma voluntária; o músculo cardíaco, exclusivo do coração; e o músculo liso, presente em órgãos e vasos e que funciona sem controle consciente. Quando um músculo esquelético se contrai, ele encurta e puxa o osso por meio do tendão. É esse trabalho com as articulações que permite andar, escrever, dançar ou carregar a mochila.",
          "Músculos também ajudam a manter a postura, estabilizar articulações e produzir calor. Para se contrair, o tecido muscular gasta energia química obtida dos nutrientes; para sustentar o esforço, precisa de oxigênio; por isso, durante uma corrida, a respiração e as batidas do coração aumentam. O sangue leva oxigênio e nutrientes e retira gás carbônico. O músculo não trabalha sozinho."
        ]
      },
      {
        "title": "Força que se adapta",
        "paras": [
          "A força e a resistência dos músculos mudam conforme o uso. Exercícios que exigem contrações repetidas ou contra resistências estimulam adaptações: o músculo passa a usar melhor suas fibras, fica mais resistente e, com o tempo, pode aumentar de tamanho. Esse processo é gradual e não acontece em poucos dias. Inatividade prolongada, por sua vez, tende a reduzir a força e a massa muscular.",
          "Por isso, o cuidado inclui movimento, alimentação variada, hidratação e sono. Também é importante respeitar os limites: dor forte, estalos com dor ou inchaço pedem pausa e conversa com um adulto. Depois de um esforço incomum, é normal sentir dor muscular tardia, que costuma melhorar em alguns dias. Comparar o próprio corpo com o de colegas não ajuda: cada pessoa tem constituição, história e ritmo diferentes."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Contração muscular",
        "definition": "Encurtamento ou enrijecimento ativo do músculo, que gera força e movimento."
      },
      {
        "term": "Músculo esquelético",
        "definition": "Músculo ligado aos ossos por tendões; na maioria das vezes, movido de forma voluntária."
      },
      {
        "term": "Músculo liso",
        "definition": "Músculo involuntário presente nas paredes de órgãos e vasos sanguíneos."
      },
      {
        "term": "Tendão",
        "definition": "Estrutura resistente que liga um músculo a um osso e transmite a força da contração."
      }
    ],
    "quiz": [
      {
        "question": "O que caracteriza a contração de um músculo esquelético?",
        "choices": [
          "O músculo relaxa e afasta o osso, sem precisar de tendão.",
          "O músculo encurta e puxa o osso por meio do tendão.",
          "O músculo produz osso novo para movimentar a articulação."
        ],
        "answer": 1,
        "feedback": "A contração encurta o músculo e, como ele está preso ao osso pelo tendão, puxa o osso e movimenta a articulação. O músculo não empurra o osso nem fabrica osso."
      },
      {
        "question": "Durante uma atividade física, por que a respiração e o coração aceleram?",
        "choices": [
          "Porque os músculos param de usar energia e passam a produzir oxigênio.",
          "Porque o coração precisa esfriar o sangue antes de enviá-lo aos ossos.",
          "Porque os músculos em ação precisam de mais oxigênio e nutrientes e produzem mais gás carbônico."
        ],
        "answer": 2,
        "feedback": "A atividade aumenta a demanda de oxigênio e nutrientes e a produção de gás carbônico; a respiração e a circulação se intensificam para atender a essa demanda."
      },
      {
        "question": "Uma pessoa quer aumentar a força muscular. Qual ideia está mais adequada?",
        "choices": [
          "O estímulo pode ser gradual, com tempo para o corpo se adaptar; descanso e alimentação variada fazem parte do processo.",
          "Quanto mais treinos seguidos sem descanso, mais rápido o músculo cresce.",
          "Basta consumir muita proteína em pó para ganhar força sem treinar."
        ],
        "answer": 0,
        "feedback": "A força aumenta com estímulo progressivo e recuperação. Treinar sem descanso atrapalha a adaptação, e suplemento não substitui treino nem alimentação variada."
      }
    ],
    "care": [
      "Observar no dia a dia quais músculos entram em ação ao andar, escrever, dançar ou carregar algo.",
      "Experimentar uma atividade que movimente vários grupos musculares e caiba no seu tempo.",
      "Incluir pausas e noites de sono na rotina, que também fazem parte da recuperação.",
      "Respeitar dores e limitações: se algo doer muito ou persistir, avisar a um adulto de confiança."
    ],
    "takeaway": "Músculos são tecidos que se contraem e puxam ossos; eles se adaptam ao uso e precisam de movimento, descanso e cuidado.",
    "bncc": [
      "CG2",
      "EF06CI06",
      "EF06CI07",
      "EF67EF08"
    ]
  },
  {
    "id": 6,
    "station": 2,
    "lesson": 2,
    "pages": "26–27",
    "pdfPages": "19–20",
    "title": "O sistema musculoesquelético",
    "objectives": [
      "Relacionar ossos, articulações, ligamentos, tendões e músculos à sustentação, proteção e movimentação do corpo.",
      "Valorizar o cuidado com o sistema musculoesquelético, respeitando os limites e a recuperação do próprio corpo."
    ],
    "reading": [
      {
        "title": "Ossos, articulações e alavancas",
        "paras": [
          "O sistema musculoesquelético reúne ossos, cartilagens, articulações, ligamentos, tendões e músculos esqueléticos. Os ossos formam o esqueleto: sustentam o corpo, protegem órgãos (como o crânio protege o encéfalo e as costelas protegem o coração e os pulmões) e servem de alavanca para os movimentos. Nas articulações, os ossos se encontram. A cartilagem reduz o atrito, e os ligamentos unem um osso a outro, dando estabilidade.",
          "O movimento resulta da ação dos músculos sobre os ossos. O tendão prende o músculo ao osso; quando o músculo se contrai, puxa o osso e gira a articulação. Nenhum osso se move sozinho: é o sistema nervoso que envia os comandos, e os músculos respondem. Por isso, o sistema musculoesquelético também é chamado de sistema locomotor, embora atue em muito mais do que apenas na locomoção."
        ]
      },
      {
        "title": "Tecido vivo em constante renovação",
        "paras": [
          "Os ossos são tecidos vivos. Ao longo da vida, são remodelados: parte do tecido ósseo é reabsorvida e parte é formada de novo, conforme as necessidades do corpo. Eles armazenam minerais, sobretudo cálcio e fósforo, e abrigam a medula óssea, onde são produzidas células do sangue. Por isso, a saúde óssea depende de alimentação variada, movimento e outros hábitos ao longo de toda a vida.",
          "O esqueleto também sente o que fazemos. Atividades que colocam carga nos ossos, como caminhar, correr, pular e treinar força, estimulam sua manutenção. Já a imobilidade prolongada, alguns medicamentos e certas doenças podem enfraquecê-los. Fraturas e lesões em ligamentos ou tendões precisam de avaliação profissional; cuidar bem do corpo inclui evitar comparações e respeitar o tempo de recuperação."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Articulação",
        "definition": "Ponto de encontro entre dois ou mais ossos, que permite movimento ou dá estabilidade."
      },
      {
        "term": "Cartilagem",
        "definition": "Tecido resistente e flexível que reveste as superfícies das articulações e reduz o atrito."
      },
      {
        "term": "Ligamento",
        "definition": "Estrutura resistente que une um osso a outro e ajuda a estabilizar a articulação."
      },
      {
        "term": "Medula óssea",
        "definition": "Tecido presente no interior de alguns ossos, onde são produzidas as células do sangue."
      }
    ],
    "quiz": [
      {
        "question": "Qual estrutura liga um músculo a um osso?",
        "choices": [
          "Ligamento.",
          "Cartilagem.",
          "Tendão."
        ],
        "answer": 2,
        "feedback": "O tendão liga músculo a osso; o ligamento liga osso a osso; a cartilagem recobre superfícies articulares e reduz o atrito."
      },
      {
        "question": "Qual afirmação sobre os ossos está correta?",
        "choices": [
          "São tecidos vivos, armazenam minerais e ajudam a produzir células do sangue pela medula óssea.",
          "São estruturas inertes, que não mudam depois da infância.",
          "Têm a função exclusiva de receber os comandos do sistema nervoso."
        ],
        "answer": 0,
        "feedback": "Ossos são vivos e se remodelam; armazenam cálcio e fósforo e abrigam a medula óssea, onde há produção de células do sangue. Eles também protegem e sustentam."
      },
      {
        "question": "Qual é a diferença entre ligamento e tendão?",
        "choices": [
          "O ligamento une músculo a músculo; o tendão une órgão ao esqueleto.",
          "O ligamento une osso a osso; o tendão une músculo a osso.",
          "Os dois unem ossos a ossos, mas o tendão só existe no crânio."
        ],
        "answer": 1,
        "feedback": "Ligamentos ligam ossos e ajudam a estabilizar a articulação; tendões ligam músculos a ossos e transmitem a força da contração."
      }
    ],
    "care": [
      "Reparar nas articulações que participam de ações comuns, como subir escadas, agachar ou dançar.",
      "Escolher uma atividade que movimente o corpo de formas variadas e seja prazerosa.",
      "Cuidar da alimentação e do movimento ao longo do dia, sem transformar isso em regra rígida.",
      "Diante de dor persistente, estalos com dor ou inchaço, avisar a um adulto e buscar orientação."
    ],
    "takeaway": "Ossos, articulações, ligamentos, tendões e músculos formam um sistema vivo que sustenta, protege e move o corpo, adaptando-se ao uso.",
    "bncc": [
      "CG2",
      "EF06CI06",
      "EF67EF08"
    ]
  },
  {
    "id": 7,
    "station": 2,
    "lesson": 3,
    "pages": "28–31",
    "pdfPages": "21–24",
    "title": "Entendendo o metabolismo",
    "objectives": [
      "Explicar que o metabolismo é o conjunto de reações que transformam substâncias e usam ou liberam energia.",
      "Avaliar promessas de 'acelerar o metabolismo', reconhecendo que ele depende de muitos fatores e não de truques isolados."
    ],
    "reading": [
      {
        "title": "Muito além de calorias",
        "paras": [
          "Metabolismo é o conjunto de reações químicas que acontecem nas células o tempo todo. Nelas, substâncias dos alimentos são transformadas e a energia é liberada ou usada. Uma parte dessas reações quebra moléculas para obter energia (catabolismo); outra usa energia para construir moléculas e manter tecidos (anabolismo). O corpo não para: mesmo dormindo, respira, mantém a temperatura e faz o coração bater.",
          "A energia química usada pelas células fica armazenada em uma molécula chamada ATP, que funciona como uma 'moeda energética'. O organismo produz ATP a partir de carboidratos, gorduras e, em menor quantidade, proteínas. As calorias são apenas uma forma de medir a energia dos alimentos; conhecer esse valor não diz tudo sobre como cada corpo aproveita o que come."
        ]
      },
      {
        "title": "Cada corpo tem seu ritmo",
        "paras": [
          "A taxa metabólica basal é a energia que o corpo gasta em repouso para manter funções essenciais, como respirar, circular o sangue e manter a temperatura. Essa taxa varia com o tamanho do corpo, a composição corporal, a idade, os genes, os hormônios e outras condições de saúde. Mais massa muscular tende a aumentar o gasto em repouso, mas o efeito é modesto — não é um botão que se aperta para 'acelerar o metabolismo'.",
          "Atividade física, crescimento, sono, alimentação e estresse também influenciam o gasto de energia. Não há alimento, água gelada ou suplemento que prometa resultados milagrosos. Cuidar do metabolismo é cuidar de um conjunto: movimentar-se do jeito que gosta, variar a alimentação, dormir bem e buscar orientação quando algo parece errado. Cansaço intenso ou mudanças de peso sem explicação merecem conversa com um profissional."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Metabolismo",
        "definition": "Conjunto de reações químicas que transformam substâncias e usam ou liberam energia nas células."
      },
      {
        "term": "Taxa metabólica basal",
        "definition": "Energia gasta em repouso para manter funções vitais, como respirar e circular o sangue."
      },
      {
        "term": "ATP",
        "definition": "Molécula que armazena e fornece energia de forma rápida para as atividades das células."
      },
      {
        "term": "Anabolismo",
        "definition": "Conjunto de reações que usam energia para construir moléculas e tecidos do corpo."
      }
    ],
    "quiz": [
      {
        "question": "O que é o metabolismo?",
        "choices": [
          "O conjunto de reações químicas das células que transformam substâncias e usam ou liberam energia.",
          "A quantidade de calorias presente em um alimento.",
          "O calor produzido apenas durante a prática de exercícios."
        ],
        "answer": 0,
        "feedback": "O metabolismo inclui reações de quebra (catabolismo) e de construção (anabolismo); acontece o tempo todo, não só no exercício, e não é a mesma coisa que as calorias do alimento."
      },
      {
        "question": "A taxa metabólica basal corresponde, principalmente, à energia gasta para...",
        "choices": [
          "realizar exercícios aeróbicos de alta intensidade.",
          "manter funções essenciais em repouso, como respirar, circular o sangue e controlar a temperatura.",
          "digerir apenas a última refeição."
        ],
        "answer": 1,
        "feedback": "É o gasto em repouso para manter funções vitais; pode variar com tamanho, composição corporal, idade, genes e saúde, e não deve ser tratada como valor fixo."
      },
      {
        "question": "Uma pessoa ouve que beber água gelada 'acelera o metabolismo' e emagrece. Como avaliar essa afirmação?",
        "choices": [
          "É verdadeira: o corpo gasta muita energia para aquecer a água e elimina gordura.",
          "É verdadeira para adolescentes, que têm o metabolismo sempre mais rápido.",
          "É uma simplificação: aquecer a água gasta alguma energia, mas o efeito é pequeno e não existe truque mágico para mudar o metabolismo."
        ],
        "answer": 2,
        "feedback": "O corpo gasta energia para aquecer a água, mas isso não leva a uma mudança relevante no peso nem substitui hábitos de cuidado. O metabolismo é influenciado por muitos fatores e não se controla com um único alimento ou bebida."
      }
    ],
    "care": [
      "Observar funções automáticas do corpo que seguem trabalhando, como respirar e manter a temperatura.",
      "Incluir na rotina um movimento de que goste, além de sono e refeições em horários possíveis.",
      "Desconfiar de produtos e promessas que dizem 'acelerar o metabolismo' ou 'queimar gordura'.",
      "Procurar um adulto e orientação de saúde diante de cansaço intenso ou mudanças de peso sem explicação."
    ],
    "takeaway": "Metabolismo é o conjunto de reações que transforma e usa energia o tempo todo; ele varia entre pessoas e não se resume a calorias.",
    "bncc": [
      "CG2",
      "CG8",
      "EF06CI06",
      "EF67EF08"
    ]
  },
  {
    "id": 8,
    "station": 2,
    "lesson": 4,
    "pages": "32–33",
    "pdfPages": "25–26",
    "title": "Sistema cardiovascular",
    "objectives": [
      "Identificar os principais componentes do sistema cardiovascular e suas funções no transporte de substâncias.",
      "Adotar uma postura de atenção aos sinais do próprio corpo cardiovascular, sem comparações ou autodiagnóstico."
    ],
    "reading": [
      {
        "title": "Coração, artérias e veias",
        "paras": [
          "O sistema cardiovascular, também chamado de circulatório, é formado pelo coração e pelos vasos sanguíneos. O coração é um músculo que bombeia sangue: o lado direito o envia aos pulmões, e o lado esquerdo o impulsiona para o resto do corpo. O sangue, por sua vez, transporta oxigênio, nutrientes, hormônios e defesas do organismo, além de recolher gás carbônico e outros resíduos.",
          "As artérias levam sangue do coração para os tecidos; as veias o trazem de volta. Entre elas, os capilares são vasos muito finos que trocam substâncias com as células. O coração também precisa receber oxigênio e nutrientes: as artérias coronárias levam sangue ao próprio músculo cardíaco. Quando esse fornecimento é reduzido, pode surgir angina ou infarto, situações que exigem atendimento médico imediato."
        ]
      },
      {
        "title": "Um ritmo que muda",
        "paras": [
          "O coração tem um sistema próprio de condução elétrica: ele gera os impulsos que fazem suas câmaras se contraírem de forma coordenada. É por isso que ele bate mesmo quando dormimos. O sistema nervoso e alguns hormônios ajustam esse ritmo: a adrenalina, por exemplo, acelera as batidas durante uma situação de esforço ou de alerta.",
          "A cada contração dos ventrículos, o sangue é empurrado para as artérias e gera uma onda de pressão percebida como pulso. Sentimos o pulso no punho ou no pescoço, e sua frequência pode ser contada. Em repouso, pessoas saudáveis geralmente têm um pulso regular; durante o exercício, ele aumenta. Tonturas, desmaios, falta de ar incomum ou dores no peito não são normais e precisam ser comunicados a um adulto e avaliados por profissional de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Artéria",
        "definition": "Vaso sanguíneo que leva sangue do coração para os tecidos do corpo."
      },
      {
        "term": "Veia",
        "definition": "Vaso sanguíneo que traz sangue dos tecidos de volta para o coração."
      },
      {
        "term": "Capilar",
        "definition": "Vaso muito fino onde ocorrem as trocas de substâncias entre o sangue e as células."
      },
      {
        "term": "Pulso",
        "definition": "Onda de pressão sentida nas artérias a cada batida do coração."
      }
    ],
    "quiz": [
      {
        "question": "Qual é a principal função das artérias?",
        "choices": [
          "Levar sangue dos tecidos de volta ao coração.",
          "Levar sangue do coração para os tecidos e, pelos capilares, chegar às células.",
          "Produzir glóbulos brancos para defender o corpo."
        ],
        "answer": 1,
        "feedback": "Artérias levam sangue do coração para os tecidos; veias trazem de volta. As trocas acontecem nos capilares, e a produção de células do sangue fica na medula óssea."
      },
      {
        "question": "Onde ocorrem, principalmente, as trocas de substâncias entre o sangue e as células?",
        "choices": [
          "Nas artérias de maior diâmetro.",
          "Nas veias próximas ao coração.",
          "Nos capilares, vasos de paredes muito finas."
        ],
        "answer": 2,
        "feedback": "Os capilares são finos e numerosos, o que permite que oxigênio e nutrientes saiam do sangue e que gás carbônico e resíduos entrem nele."
      },
      {
        "question": "O que a pulsação percebida no punho representa?",
        "choices": [
          "A onda de pressão do sangue nas artérias a cada batida do coração.",
          "A passagem de sangue das veias para os pulmões.",
          "A contração dos músculos do antebraço."
        ],
        "answer": 0,
        "feedback": "Ao sentir o pulso, percebe-se a onda gerada quando o ventrículo esquerdo impulsiona sangue para as artérias. É possível contar as batidas, mas isso não é uma medida do trabalho do antebraço."
      }
    ],
    "care": [
      "Prestar atenção em como o corpo se sente durante o movimento, sem julgar o desempenho.",
      "Aprender a sentir o próprio pulso em repouso, com calma, e sem transformar isso em competição.",
      "Incluir na rotina um movimento que goste e que seja possível para você.",
      "Se sentir dor no peito, desmaio ou falta de ar incomum, avisar a um adulto e procurar avaliação de saúde."
    ],
    "takeaway": "O coração bombeia o sangue pelos vasos; nos capilares, o sangue entrega oxigênio e nutrientes e retira resíduos das células.",
    "bncc": [
      "CG2",
      "CG8",
      "EF05CI07",
      "EF67EF08"
    ]
  },
  {
    "id": 9,
    "station": 2,
    "lesson": 5,
    "pages": "34–35",
    "pdfPages": "27–28",
    "title": "Sistema cardiorrespiratório e sistema cardiovascular",
    "objectives": [
      "Explicar como pulmões, coração, vasos e músculos atuam juntos para fornecer oxigênio durante o exercício.",
      "Reconhecer que as adaptações ao exercício variam entre pessoas e valorizar o próprio ritmo."
    ],
    "reading": [
      {
        "title": "Ar, sangue e músculos",
        "paras": [
          "O sistema cardiorrespiratório é a parceria entre os pulmões, o coração e os vasos sanguíneos. O ar inspirado chega aos alvéolos, pequenos sacos de paredes finas nos pulmões, onde ocorrem as trocas gasosas: o oxigênio passa para o sangue e o gás carbônico sai dele. O sangue oxigenado vai para o coração, que o bombeia para os tecidos. Nas células, o oxigênio participa da produção de energia.",
          "Durante uma atividade física, os músculos precisam de mais energia. Para atender a essa demanda, a respiração fica mais rápida e profunda, o coração bate mais vezes e com mais força, e os vasos dos músculos ativos se dilatam. Assim, mais sangue oxigenado chega ao local e o gás carbônico é removido mais rapidamente. O corpo ajusta o esforço conforme a intensidade e as condições de cada momento."
        ]
      },
      {
        "title": "Fôlego que se constrói",
        "paras": [
          "Quando o exercício aeróbico é praticado com regularidade, o corpo se adapta. O coração pode passar a ejetar mais sangue por batida, o que ajuda a manter o abastecimento com menos batidas em repouso. Nos músculos, formam-se mais capilares e cresce o número de mitocôndrias, estruturas que produzem energia. Os músculos respiratórios também ganham resistência, e a pessoa costuma sentir que o esforço do dia a dia fica mais fácil.",
          "Essas adaptações não acontecem do mesmo modo nem no mesmo tempo para todos. Elas dependem da frequência, da intensidade, do descanso, da alimentação e das condições de saúde. A atividade física regular contribui para reduzir o risco de doenças cardiovasculares, mas não anula todos os fatores de risco nem substitui tratamentos. Por isso, o movimento deve ser prazeroso e ajustado às possibilidades."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Alvéolo",
        "definition": "Pequeno saco de paredes finas nos pulmões onde ocorrem as trocas gasosas."
      },
      {
        "term": "Trocas gasosas",
        "definition": "Passagem de oxigênio para o sangue e de gás carbônico para os pulmões."
      },
      {
        "term": "Débito cardíaco",
        "definition": "Volume de sangue que o coração bombeia para o corpo em um minuto."
      },
      {
        "term": "Mitocôndria",
        "definition": "Estrutura da célula que usa oxigênio e nutrientes para produzir energia."
      }
    ],
    "quiz": [
      {
        "question": "Durante uma corrida, qual conjunto de mudanças ajuda os músculos em atividade?",
        "choices": [
          "A respiração fica mais lenta e o coração bate menos vezes.",
          "O ar inspirado vai direto para os ossos, que produzem o oxigênio.",
          "A respiração fica mais intensa e o coração bate mais forte e rápido, levando mais oxigênio aos músculos."
        ],
        "answer": 2,
        "feedback": "O aumento da ventilação e do débito cardíaco leva mais oxigênio aos músculos ativos e remove gás carbônico; o fluxo sanguíneo também é redistribuído."
      },
      {
        "question": "Onde o oxigênio do ar passa para o sangue?",
        "choices": [
          "Nos alvéolos pulmonares, por meio de paredes finas em contato com os capilares.",
          "No estômago, durante a digestão.",
          "Nos brônquios, que levam o ar diretamente ao coração."
        ],
        "answer": 0,
        "feedback": "As trocas gasosas acontecem nos alvéolos: o oxigênio atravessa suas paredes finas e entra no sangue dos capilares; o gás carbônico faz o caminho contrário. Os brônquios só conduzem o ar."
      },
      {
        "question": "O que costuma acontecer com quem passa a fazer exercícios aeróbicos com regularidade?",
        "choices": [
          "O coração perde força e passa a bater mais vezes em repouso.",
          "O coração pode ejetar mais sangue por batida e, em repouso, bater menos vezes para suprir o corpo.",
          "Os pulmões deixam de precisar de trocas gasosas, e os músculos passam a produzir oxigênio."
        ],
        "answer": 1,
        "feedback": "Com o treinamento aeróbico, o volume de sangue por batida pode aumentar e a frequência cardíaca de repouso pode diminuir. As adaptações variam de pessoa para pessoa e dependem da regularidade e do descanso."
      }
    ],
    "care": [
      "Observar como a respiração e as batidas do coração mudam ao subir escadas ou dançar.",
      "Escolher uma atividade que exija fôlego, seja prazerosa e caiba na sua rotina.",
      "Respeitar o próprio ritmo e fazer pausas quando o corpo pedir.",
      "Se sentir falta de ar incomum, tontura ou dor no peito durante o esforço, parar e avisar um adulto."
    ],
    "takeaway": "Coração, vasos e pulmões trabalham em parceria: o ar fornece oxigênio ao sangue, e o sangue leva esse oxigênio aos músculos.",
    "bncc": [
      "CG2",
      "CG8",
      "EF05CI06",
      "EF05CI07",
      "EF67EF08"
    ]
  },
  {
    "id": 10,
    "station": 2,
    "lesson": 6,
    "pages": "36–37",
    "pdfPages": "29–29",
    "title": "A importância da frequência cardíaca",
    "objectives": [
      "Explicar o que é a frequência cardíaca e como ela varia em repouso e durante o exercício.",
      "Usar estimativas de frequência cardíaca com cautela, sem transformar números em metas ou comparações."
    ],
    "reading": [
      {
        "title": "Contando as batidas",
        "paras": [
          "A frequência cardíaca é o número de batidas do coração em um período, geralmente expresso por minuto. Em repouso, ela é medida depois de alguns minutos de calma. Para contar, pode-se sentir o pulso no punho ou no pescoço e observar as batidas por 15, 30 ou 60 segundos, multiplicando o resultado quando o tempo for menor. A medida é aproximada e influenciada pela posição do corpo, pelo sono, pelo estresse, pela temperatura e pela cafeína.",
          "A frequência cardíaca de repouso varia entre pessoas da mesma idade. Adolescentes costumam ter valores diferentes de crianças e de adultos, e atletas bem treinados podem ter batidas mais lentas porque o coração bombeia mais sangue a cada contração. Um valor isolado não define a saúde de ninguém; o importante é observar como ele se comporta no dia a dia e procurar orientação se houver sintomas."
        ]
      },
      {
        "title": "Nem todo corpo bate no mesmo compasso",
        "paras": [
          "Durante o exercício, o coração acelera para levar mais sangue aos músculos. Uma estimativa muito conhecida da frequência cardíaca máxima é 220 menos a idade. Ela vem de estudos com grupos populacionais e não é uma regra individual: pessoas da mesma idade podem ter valores bem diferentes. Por isso, deve ser usada com cautela, como referência aproximada, e não como meta obrigatória.",
          "O teste da fala também ajuda: em intensidade moderada, dá para conversar em frases curtas; em intensidade vigorosa, só se dizem algumas palavras antes de retomar o fôlego. Relógios e aplicativos podem dar pistas, mas costumam ser aproximados. O mais importante é respeitar os sinais do corpo e parar se surgirem dor no peito, tontura intensa ou falta de ar desproporcional."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Frequência cardíaca",
        "definition": "Número de batidas do coração em um período, normalmente por minuto."
      },
      {
        "term": "Frequência cardíaca de repouso",
        "definition": "Batidas por minuto medidas em uma situação calma, sem esforço recente."
      },
      {
        "term": "Frequência cardíaca máxima",
        "definition": "Estimativa do maior número de batidas por minuto; varia entre pessoas e com a idade."
      },
      {
        "term": "Teste da fala",
        "definition": "Maneira prática de avaliar a intensidade do esforço observando se dá para conversar durante a atividade."
      }
    ],
    "quiz": [
      {
        "question": "O que a frequência cardíaca mede?",
        "choices": [
          "O número de batidas do coração em um período, em geral por minuto.",
          "A quantidade de ar que os pulmões inspiram por minuto.",
          "A velocidade com que o sangue sai dos capilares em repouso."
        ],
        "answer": 0,
        "feedback": "Frequência cardíaca é a contagem das batidas do coração em um intervalo, geralmente um minuto; não é a quantidade de ar inspirado nem a velocidade do sangue nos capilares."
      },
      {
        "question": "Qual é o uso mais adequado da estimativa 220 − idade?",
        "choices": [
          "Uma meta que todas as pessoas da mesma idade devem atingir.",
          "A medida exata da frequência cardíaca máxima de cada indivíduo.",
          "Uma referência populacional aproximada, que não substitui a avaliação individual."
        ],
        "answer": 2,
        "feedback": "A fórmula é uma estimativa populacional; o valor real varia entre pessoas da mesma idade. Ela não deve ser tratada como regra individual nem como meta obrigatória de exercício."
      },
      {
        "question": "Uma pessoa mede o pulso por 15 segundos e conta 19 batidas. Qual é a frequência aproximada por minuto?",
        "choices": [
          "19 batidas por minuto.",
          "76 batidas por minuto.",
          "95 batidas por minuto."
        ],
        "answer": 1,
        "feedback": "Como 15 segundos correspondem a um quarto de minuto, multiplica-se 19 por 4: 76 batidas por minuto, aproximadamente. O valor é uma estimativa."
      }
    ],
    "care": [
      "Aprender a medir o próprio pulso em repouso, com calma, sem transformar o número em nota.",
      "Observar como as batidas mudam em atividades diferentes, sem comparar com colegas.",
      "Lembrar que relógios e aplicativos são aproximados e podem variar.",
      "Se perceber palpitações frequentes, tonturas ou desmaios, contar a um adulto e buscar avaliação de saúde."
    ],
    "takeaway": "A frequência cardíaca varia entre pessoas e com a atividade; ela ajuda a observar o esforço, mas não é uma nota nem uma meta a ser batida.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "EF67EF08"
    ]
  },
  {
    "id": 11,
    "station": 2,
    "lesson": 7,
    "pages": "38–39",
    "pdfPages": "30–31",
    "title": "Exercícios cardiovasculares ou aeróbicos",
    "objectives": [
      "Caracterizar exercícios aeróbicos e relacioná-los à melhoria da resistência cardiorrespiratória.",
      "Planejar formas de movimento aeróbico de acordo com o próprio ritmo e possibilidade, sem comparações."
    ],
    "reading": [
      {
        "title": "Fôlego que se constrói",
        "paras": [
          "Exercícios aeróbicos, também chamados cardiovasculares, são movimentos rítmicos e contínuos que usam grandes grupos musculares, como caminhar rápido, pedalar, nadar, dançar, correr ou pular corda. O termo 'aeróbico' indica que a energia vem principalmente do metabolismo que usa oxigênio. Eles não substituem os exercícios de força e de flexibilidade: cada tipo oferece estímulos diferentes ao corpo.",
          "Com a prática regular, esses exercícios melhoram o fôlego e a resistência do coração, dos pulmões e dos músculos. O coração pode passar a ejetar mais sangue por batida, a circulação se torna mais eficiente e o esforço para subir escadas ou brincar fica menor. A atividade aeróbica também ajuda no controle da pressão arterial e do colesterol e contribui para o bem-estar e o sono."
        ]
      },
      {
        "title": "No ritmo possível",
        "paras": [
          "A Organização Mundial da Saúde recomenda, em média, 60 minutos por dia de atividade moderada a vigorosa para adolescentes, além de atividades de força muscular e óssea pelo menos três vezes por semana. Para quem está começando, vale começar pelo tempo possível e aumentar aos poucos. A recomendação é um horizonte, não uma prova: dias diferentes, corpos diferentes e habilidades diferentes pedem adaptações.",
          "O teste da fala ajuda a perceber a intensidade: em esforço moderado, ainda dá para conversar; em esforço vigoroso, só algumas palavras. Não é preciso correr para ter benefícios: caminhar rápido, dançar, andar de bicicleta e jogar bola também contam. Lembre-se de que 'queimar gordura localizada' não funciona como se anuncia: o corpo usa combustíveis variados, e a gordura não escolhe o local que está sendo movimentado."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Exercício aeróbico",
        "definition": "Movimento rítmico e contínuo que usa grandes grupos musculares e energia dependente de oxigênio."
      },
      {
        "term": "Resistência cardiorrespiratória",
        "definition": "Capacidade de o coração, os pulmões e os músculos sustentarem esforço prolongado."
      },
      {
        "term": "Intensidade moderada",
        "definition": "Esforço em que se fala em frases, mas não se canta; a respiração fica mais acelerada."
      },
      {
        "term": "Intensidade vigorosa",
        "definition": "Esforço em que se fala apenas algumas palavras antes de precisar retomar o fôlego."
      }
    ],
    "quiz": [
      {
        "question": "O que caracteriza melhor um exercício aeróbico?",
        "choices": [
          "Movimentos de força máxima, com poucas repetições.",
          "Movimento rítmico e contínuo, que usa grandes grupos musculares e demanda oxigênio.",
          "Exercício que usa apenas os músculos dos braços."
        ],
        "answer": 1,
        "feedback": "O aeróbico é rítmico, contínuo e envolve grandes grupos musculares. Ele depende do sistema cardiorrespiratório para fornecer oxigênio e pode ter diferentes intensidades."
      },
      {
        "question": "O que a recomendação da OMS para adolescentes inclui?",
        "choices": [
          "Em média, 60 minutos por dia de atividade moderada a vigorosa, além de fortalecimento muscular e ósseo pelo menos três vezes por semana.",
          "Pelo menos 300 minutos diários de exercício intenso, sem exceção.",
          "Apenas exercícios aeróbicos, sem nenhuma atividade de força."
        ],
        "answer": 0,
        "feedback": "A OMS recomenda, em média, 60 minutos diários de atividade moderada a vigorosa e fortalecimento muscular e ósseo pelo menos três dias por semana, além de reduzir o comportamento sedentário. A recomendação deve ser adaptada às possibilidades."
      },
      {
        "question": "Qual afirmação sobre os benefícios do exercício aeróbico é mais precisa?",
        "choices": [
          "Ele garante emagrecimento e queima gordura apenas na região da barriga.",
          "Ele dispensa descanso e alimentação variada.",
          "Ele melhora a resistência cardiorrespiratória e contribui para reduzir o risco de doenças cardiovasculares, dentro de um cuidado mais amplo."
        ],
        "answer": 2,
        "feedback": "Os benefícios são reais, mas não são garantia individual e não substituem outros cuidados. A gordura não é queimada só no local que se movimenta, e descanso e alimentação fazem parte do processo."
      }
    ],
    "care": [
      "Escolher uma forma de movimento aeróbico que seja prazerosa e caiba na rotina.",
      "Começar pelo tempo e ritmo possíveis e aumentar aos poucos.",
      "Observar o próprio fôlego pelo teste da fala e fazer pausas quando necessário.",
      "Usar roupas e calçados confortáveis, beber água e parar se sentir dor ou mal-estar."
    ],
    "takeaway": "Exercício aeróbico é movimento contínuo que usa grandes músculos e melhora o fôlego e a saúde do coração, sem milagres e no ritmo possível.",
    "bncc": [
      "CG8",
      "CG10",
      "EF67EF08",
      "EF67EF09"
    ]
  },
  {
    "id": 12,
    "station": 2,
    "lesson": 8,
    "pages": "40–43",
    "pdfPages": "32–34",
    "title": "Flexibilidade",
    "objectives": [
      "Explicar o que é flexibilidade e reconhecer que ela varia por articulação, pessoa e momento.",
      "Praticar alongamentos de forma segura e sem comparações, respeitando os limites do corpo."
    ],
    "reading": [
      {
        "title": "Amplitude sem forçar",
        "paras": [
          "Flexibilidade é a capacidade de mover uma articulação, ou um conjunto delas, por uma certa amplitude. Ela depende da forma das articulações, dos músculos, dos tendões e ligamentos, do tecido que envolve as fibras e até de como o sistema nervoso controla o movimento. Uma pessoa pode ser muito flexível nos ombros e menos nos quadris, por exemplo. Toque no chão não é a única medida de flexibilidade.",
          "A flexibilidade varia com a idade, a genética, o histórico de movimento e a rotina. Ela também é específica para cada movimento: uma pessoa que alonga muito um grupo muscular pode ter pouca mobilidade em outro. Ela é uma parte da aptidão física, mas não é uma nota de saúde, de beleza ou de valor pessoal. Por isso, comparar o próprio corpo com o de colegas diz muito pouco."
        ]
      },
      {
        "title": "Alongar com cuidado",
        "paras": [
          "Há diferentes formas de trabalhar a flexibilidade. No alongamento estático, a pessoa mantém uma posição por alguns segundos, sem dor. No dinâmico, faz movimentos controlados que levam a articulação a uma amplitude maior. Movimentos bruscos de vai e vem, chamados balísticos, exigem mais cuidado. Em geral, é recomendável alongar depois de aquecer ou de uma atividade leve, respeitando os limites do corpo.",
          "Sentir um alongamento moderado faz parte; dor aguda é sinal para parar. Prender a respiração ou forçar a articulação até o máximo pode causar lesões. A flexibilidade não se ganha de uma vez: responde ao estímulo repetido e varia de acordo com a rotina. Pessoas com hipermobilidade ou alguma condição de saúde devem buscar orientação profissional antes de treinos específicos. Alongar não é prova de desempenho nem obrigação."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Flexibilidade",
        "definition": "Capacidade de mover articulações por uma amplitude, considerando músculos, tendões e tecidos ao redor."
      },
      {
        "term": "Amplitude de movimento",
        "definition": "Extensão do movimento possível em uma articulação ou conjunto de articulações."
      },
      {
        "term": "Alongamento estático",
        "definition": "Manter uma posição que estica suavemente o músculo por alguns segundos, sem dor."
      },
      {
        "term": "Alongamento dinâmico",
        "definition": "Movimentos controlados que levam a articulação por sua amplitude, sem forçar nem fazer vai e vem."
      }
    ],
    "quiz": [
      {
        "question": "O que é flexibilidade?",
        "choices": [
          "A capacidade de levantar o maior peso possível.",
          "A capacidade de correr longas distâncias sem cansar.",
          "A capacidade de mover uma articulação ou um conjunto delas por uma amplitude de movimento."
        ],
        "answer": 2,
        "feedback": "Flexibilidade se refere à amplitude de movimento das articulações e aos tecidos que as envolvem. Força e resistência cardiorrespiratória são capacidades diferentes."
      },
      {
        "question": "Qual atitude é mais segura ao praticar alongamentos?",
        "choices": [
          "Forçar a articulação até o limite máximo, mesmo com dor, para progredir mais rápido.",
          "Respeitar o limite confortável, sem dor, evitando movimentos bruscos de vai e vem.",
          "Só alongar depois de uma lesão, para testar o limite do movimento."
        ],
        "answer": 1,
        "feedback": "Dor aguda é sinal de alerta: o alongamento deve ser suave e controlado. Forçar ou fazer vai e vem forte aumenta o risco de lesão, e alongar não é forma de testar uma lesão."
      },
      {
        "question": "Duas pessoas da mesma idade têm amplitudes de movimento diferentes. O que isso indica?",
        "choices": [
          "A flexibilidade varia por anatomia, histórico de movimento, idade e outros fatores, e não mede valor pessoal.",
          "Uma das duas é necessariamente mais saudável.",
          "A menos flexível precisa obrigatoriamente de alongamento diário."
        ],
        "answer": 0,
        "feedback": "A flexibilidade é individual e pode variar conforme o movimento observado. Ela é apenas um aspecto do cuidado com o corpo, não um selo de saúde nem uma obrigação."
      }
    ],
    "care": [
      "Observar em quais movimentos a mobilidade parece mais limitada, sem julgamento.",
      "Experimentar alongamentos suaves depois de aquecer ou de uma atividade leve.",
      "Interromper qualquer alongamento que cause dor aguda ou formigamento e avisar um adulto.",
      "Evitar comparações com colegas que tenham mais ou menos flexibilidade."
    ],
    "takeaway": "Flexibilidade é a amplitude possível dos movimentos, varia entre pessoas e se trabalha com suavidade, regularidade e respeito aos limites.",
    "bncc": [
      "CG2",
      "CG8",
      "EF67EF08",
      "EF67EF09"
    ]
  },
  {
    "id": 13,
    "station": 2,
    "lesson": 9,
    "pages": "44–49",
    "pdfPages": "35–38",
    "title": "Atividade de força muscular",
    "objectives": [
      "Diferenciar força e resistência muscular e reconhecer exemplos de treinamento de força.",
      "Compreender que técnica, progressão e descanso são partes do fortalecimento muscular seguro."
    ],
    "reading": [
      {
        "title": "Força para o que a vida pede",
        "paras": [
          "Força muscular é a capacidade de um músculo ou grupo muscular produzir força contra uma resistência. Resistência muscular é a capacidade de sustentar contrações repetidas ou prolongadas. Levantar o próprio corpo, carregar a mochila, empurrar uma porta, agachar e subir escadas são exemplos do dia a dia em que a força participa. No treinamento, podemos usar o peso do corpo, faixas elásticas, pesos ou máquinas.",
          "O fortalecimento muscular ajuda a realizar tarefas cotidianas com mais autonomia e contribui para a saúde dos ossos e das articulações. Ele também pode melhorar o desempenho em esportes e atividades de que a pessoa gosta. A força faz parte de uma rotina completa, junto com exercícios aeróbicos e de flexibilidade. A Organização Mundial da Saúde recomenda atividades de fortalecimento muscular e ósseo pelo menos três dias por semana para adolescentes."
        ]
      },
      {
        "title": "Tempo, técnica e cuidado",
        "paras": [
          "No início, boa parte da melhora vem do sistema nervoso: ele aprende a recrutar melhor as fibras musculares. Com semanas de treino, o músculo pode crescer, processo chamado hipertrofia. Tendões e ligamentos também se adaptam, só que mais lentamente. Por isso, a sobrecarga progressiva deve ser gradual, e o descanso faz parte do processo: é durante a recuperação que o corpo se ajusta.",
          "Adolescentes podem treinar força com segurança quando há técnica correta, progressão e supervisão de profissional qualificado. Não é necessário levantar cargas máximas; movimentos bem aprendidos e cargas possíveis já estimulam adaptações. Dores musculares leves depois do exercício são comuns, mas dor aguda, estalos com dor ou inchaço pedem pausa e avaliação. Suplementos não substituem treino, alimentação variada e sono."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Força muscular",
        "definition": "Capacidade de um músculo ou grupo muscular gerar força contra uma resistência."
      },
      {
        "term": "Resistência muscular",
        "definition": "Capacidade de um músculo sustentar contrações repetidas ou prolongadas."
      },
      {
        "term": "Hipertrofia",
        "definition": "Aumento do tamanho das fibras musculares em resposta ao treino e à recuperação."
      },
      {
        "term": "Sobrecarga progressiva",
        "definition": "Aumento gradual do estímulo de treino para continuar desafiando o corpo com segurança."
      }
    ],
    "quiz": [
      {
        "question": "O que é força muscular?",
        "choices": [
          "A capacidade de um músculo ou grupo muscular produzir força contra uma resistência.",
          "A capacidade de o coração bater mais devagar em repouso.",
          "O número máximo de vezes que uma pessoa consegue correr sem parar."
        ],
        "answer": 0,
        "feedback": "Força é a capacidade de gerar tensão contra uma resistência; resistência muscular é sustentar repetições, e fôlego se relaciona à capacidade cardiorrespiratória."
      },
      {
        "question": "Um adolescente novo no treino de força quer levantar cargas máximas logo. Qual orientação é mais adequada?",
        "choices": [
          "Aumentar a carga todos os dias, mesmo sem técnica.",
          "Treinar força todos os dias, sem descanso, para acelerar o resultado.",
          "Priorizar a técnica, começar com resistência possível, ter orientação e respeitar o descanso."
        ],
        "answer": 2,
        "feedback": "A técnica e a progressão gradual reduzem o risco de lesão. O descanso é necessário para a recuperação, e cargas máximas não são pré-requisito para adolescentes se fortalecerem."
      },
      {
        "question": "Por que os resultados do treinamento de força levam semanas a meses para aparecer?",
        "choices": [
          "Porque o corpo não muda com exercícios, só com suplementos.",
          "Porque primeiro o sistema nervoso se adapta; depois vêm mudanças estruturais, que dependem de descanso e alimentação.",
          "Porque a força só aumenta quando a pessoa para de treinar."
        ],
        "answer": 1,
        "feedback": "No começo, o sistema nervoso melhora o recrutamento das fibras; com tempo, ocorrem adaptações estruturais no músculo. O ritmo varia entre pessoas e não é possível apressá-lo com atalhos."
      }
    ],
    "care": [
      "Experimentar atividades de força com o peso do corpo ou materiais simples, com técnica e orientação.",
      "Alternar dias de estímulo com dias de descanso e cuidar do sono.",
      "Perceber as tarefas do dia em que a força já participa, como carregar a mochila, subir escadas ou brincar.",
      "Evitar comparar desempenho com colegas e não usar suplementos sem orientação profissional."
    ],
    "takeaway": "Força se constrói com técnica, progressão e descanso — não com pressa, atalhos ou comparação.",
    "bncc": [
      "CG2",
      "CG8",
      "EF67EF08",
      "EF67EF09"
    ]
  },
  {
    "id": 14,
    "station": 2,
    "lesson": 10,
    "pages": "50–53",
    "pdfPages": "39–42",
    "title": "O estímulo dos hormônios pela atividade física",
    "objectives": [
      "Explicar o que são hormônios e como a atividade física influencia sua liberação.",
      "Avaliar com cuidado promessas sobre hormônios, reconhecendo que o exercício não cura nem substitui tratamentos."
    ],
    "reading": [
      {
        "title": "Mensageiros químicos",
        "paras": [
          "Hormônios são mensageiros químicos produzidos por glândulas do sistema endócrino. Eles viajam pelo sangue e atuam em células-alvo, que reconhecem o sinal. Assim, regulam o crescimento, o metabolismo, o sono, o apetite, o estresse e a produção de energia. A insulina, por exemplo, ajuda o corpo a usar a glicose depois das refeições; à medida que a glicemia cai, outros hormônios podem liberar reservas para manter o corpo funcionando.",
          "A liberação de hormônios funciona por mecanismos de feedback: quando o nível de uma substância sobe ou desce, o corpo pode ajustar a produção. Durante o exercício e em situações de alerta, o sistema nervoso e as glândulas também conversam. A quantidade de cada hormônio varia ao longo do dia, com o sono, a alimentação, a emoção e o esforço. Não existe um 'nível perfeito' igual para todas as pessoas."
        ]
      },
      {
        "title": "O que o exercício estimula",
        "paras": [
          "Durante a atividade física, a adrenalina e a noradrenalina aumentam: elas aceleram o coração, aumentam a pressão arterial e ajudam a mobilizar glicose e gordura para os músculos. O cortisol, hormônio ligado à resposta ao estresse, também pode subir em exercícios intensos. Já o hormônio do crescimento (GH) é liberado em maior quantidade em certos treinos e participa do crescimento e da reparação de tecidos.",
          "As endorfinas, ligadas à percepção da dor, também podem aumentar durante e após o exercício e contribuir para a sensação de bem-estar, mas não explicam tudo nem curam depressão ou ansiedade sozinhas. O exercício pode ajudar, como parte de um cuidado mais amplo. Essas respostas variam entre pessoas; conhecê-las não substitui tratamento nem autoriza promessas de ganho de massa ou emagrecimento."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Hormônio",
        "definition": "Mensageiro químico que viaja pelo sangue e atua em células-alvo, regulando funções do corpo."
      },
      {
        "term": "Sistema endócrino",
        "definition": "Conjunto de glândulas e células que produzem e liberam hormônios."
      },
      {
        "term": "Insulina",
        "definition": "Hormônio que ajuda as células a absorver glicose do sangue e a usá-la como energia."
      },
      {
        "term": "Endorfina",
        "definition": "Substância produzida pelo corpo que pode aliviar a dor e contribuir para a sensação de bem-estar."
      }
    ],
    "quiz": [
      {
        "question": "O que são hormônios?",
        "choices": [
          "Estruturas rígidas que ligam músculos a ossos.",
          "Mensageiros químicos produzidos por glândulas que viajam pelo sangue e atuam em células-alvo.",
          "Células do sangue responsáveis por transportar oxigênio."
        ],
        "answer": 1,
        "feedback": "Hormônios são mensageiros químicos produzidos por glândulas ou células endócrinas; viajam pelo sangue e agem em células que têm receptores para eles. Transportar oxigênio é papel dos glóbulos vermelhos."
      },
      {
        "question": "Durante uma atividade física, o que costuma acontecer com a adrenalina?",
        "choices": [
          "Suas concentrações aumentam e ajudam a preparar o corpo, acelerando o coração e mobilizando fontes de energia.",
          "Suas concentrações caem a zero, porque a adrenalina só age no repouso.",
          "Ela se transforma em músculo nos primeiros minutos do exercício."
        ],
        "answer": 0,
        "feedback": "A adrenalina aumenta durante o exercício e participa da resposta ao esforço: eleva a frequência cardíaca e ajuda a liberar combustível para os músculos. Ela não desaparece nem vira músculo."
      },
      {
        "question": "Qual afirmação sobre endorfina e exercício é mais cuidadosa?",
        "choices": [
          "A endorfina do exercício cura depressão e substitui qualquer tratamento.",
          "Quanto mais endorfina, mais rápido a pessoa ganha músculos.",
          "A endorfina contribui para o bem-estar e para a percepção da dor, mas isso não significa que o exercício substitui o cuidado de saúde mental."
        ],
        "answer": 2,
        "feedback": "O exercício pode estar associado a melhor bem-estar, e as endorfinas participam disso, mas não é correto prometer cura nem substituir tratamento. Endorfina não é uma medida direta de ganho de massa muscular."
      }
    ],
    "care": [
      "Observar como o corpo e o humor mudam depois de uma atividade de que gosta.",
      "Lembrar que a variação de hormônios é normal e não define o valor de ninguém.",
      "Manter sono e alimentação variada como apoio ao funcionamento do corpo.",
      "Desconfiar de produtos que prometem 'equilibrar hormônios' ou 'estimular o GH' sem orientação profissional."
    ],
    "takeaway": "A atividade física muda temporariamente a liberação de vários hormônios, que ajudam o corpo a responder ao esforço — sem milagres nem promessas de cura.",
    "bncc": [
      "CG2",
      "CG8",
      "EF06CI07",
      "EF67EF08"
    ]
  },
  {
    "id": 15,
    "station": 3,
    "lesson": 1,
    "pages": "54–59",
    "pdfPages": "43–48",
    "title": "Causas da obesidade na adolescência",
    "objectives": [
      "Explicar que a obesidade é uma condição multifatorial, que envolve genética, ambiente, sono, estresse e condições de vida.",
      "Respeitar as pessoas com obesidade e evitar comentários que culpem ou estigmatizem alguém por causa do corpo."
    ],
    "reading": [
      {
        "title": "Uma condição com muitas causas",
        "paras": [
          "A obesidade é uma condição de saúde em que o acúmulo de gordura no corpo pode trazer riscos. Ela é multifatorial: características genéticas, funcionamento do metabolismo, sono, estresse, uso de alguns medicamentos, alimentação e atividade física se influenciam. Também contam o ambiente e as condições de vida, como o preço dos alimentos, o tempo disponível e os lugares seguros para se movimentar. Por isso, dizer que uma pessoa com obesidade não tem força de vontade é incorreto e injusto.",
          "A genética pode aumentar a chance de uma pessoa desenvolver obesidade, mas não determina o futuro de ninguém. Cada corpo tem um jeito próprio de crescer, gastar energia e responder à rotina. Algumas doenças e certos medicamentos também podem contribuir, e cabe a profissionais de saúde avaliar cada caso, com cuidado e sem julgamento."
        ]
      },
      {
        "title": "Ambiente e cuidado",
        "paras": [
          "Ambientes com pouco acesso a alimentos variados, dias corridos, noites mal dormidas e poucas oportunidades de movimento dificultam o cuidado. A escola, a casa e o bairro podem ajudar, por exemplo, oferecendo refeições, espaços para brincar, esportes e informação confiável. Comer não é um teste de caráter, e ninguém precisa enfrentar isso sozinho.",
          "Conversar sobre obesidade exige cuidado com as palavras. Comentários sobre o corpo de colegas, apelidos e comparações podem ferir a autoestima e não ensinam hábitos saudáveis. Se o assunto peso causar preocupação, o caminho é procurar um profissional de saúde ou um adulto de confiança, que avalie a situação com calma e respeito. Cuidar é criar condições para uma vida possível, não culpar."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Obesidade",
        "definition": "Condição de saúde em que o acúmulo de gordura no corpo pode trazer riscos."
      },
      {
        "term": "Multifatorial",
        "definition": "Que envolve vários fatores que se influenciam, como genética, ambiente, sono e estresse."
      },
      {
        "term": "Genética",
        "definition": "Conjunto de informações herdadas de familiares que influencia características e o funcionamento do corpo."
      },
      {
        "term": "Estresse",
        "definition": "Resposta do corpo e da mente a pressões e desafios, que pode afetar sono, apetite e humor."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre a obesidade está mais de acordo com o texto?",
        "choices": [
          "Ela é resultado apenas de quem come demais e se movimenta pouco.",
          "Ela envolve vários fatores, como genética, ambiente, sono e estresse.",
          "Ela acontece porque a pessoa não tem força de vontade."
        ],
        "answer": 1,
        "feedback": "A obesidade envolve vários fatores que se influenciam, não apenas comportamento. Culpar a pessoa ignora genética, ambiente, sono e condições de vida, e não ajuda no cuidado."
      },
      {
        "question": "Um estudante nota que os colegas estão evitando uma colega por causa do corpo dela. O que fazer?",
        "choices": [
          "Conversar com os colegas com respeito, sem comentar o corpo dela, e avisar um adulto se o assunto continuar.",
          "Explicar para a turma que a colega precisa emagrecer para ser aceita.",
          "Fazer piadas para ela perceber que precisa mudar de hábitos."
        ],
        "answer": 0,
        "feedback": "Respeito é não transformar o corpo de alguém em assunto da turma. Se houver exclusão ou piadas, um adulto de confiança pode ajudar a interromper a situação."
      },
      {
        "question": "Por que é inadequado dizer que uma pessoa com obesidade “não se cuida”?",
        "choices": [
          "Porque a obesidade é sempre uma escolha individual.",
          "Porque só a balança pode dizer quem se cuida.",
          "Porque o peso não mede o valor nem o cuidado de uma pessoa e depende de muitos fatores."
        ],
        "answer": 2,
        "feedback": "O peso não mede o valor de uma pessoa. A obesidade tem muitas causas, e o cuidado deve incluir acolhimento e acesso a profissionais de saúde."
      }
    ],
    "care": [
      "Falar sobre peso e corpo com respeito, sem apelidos ou piadas.",
      "Observar que fatores da minha rotina, como sono e movimento, eu consigo cuidar.",
      "Procurar um adulto de confiança se ouvir comentários que magoem alguém.",
      "Se o peso me preocupar ou preocupar alguém de quem gosto, buscar orientação de um profissional de saúde."
    ],
    "takeaway": "Obesidade tem muitas causas: cuidar pede acolhimento, não culpa.",
    "bncc": [
      "CG7",
      "CG8",
      "CG10",
      "EF07CI09",
      "EF67EF09"
    ]
  },
  {
    "id": 16,
    "station": 3,
    "lesson": 2,
    "pages": "60–63",
    "pdfPages": "49–52",
    "title": "Lesões mais comuns na prática esportiva",
    "objectives": [
      "Identificar fraturas, entorses e distensões musculares e explicar como podem surgir na prática esportiva.",
      "Adotar atitudes de preparo, descanso e procura de atendimento que ajudem a prevenir lesões e a cuidar do corpo."
    ],
    "reading": [
      {
        "title": "Quando o corpo pede atenção",
        "paras": [
          "Praticar esporte e atividade física faz bem, mas o corpo também pode sofrer com excesso ou com movimentos inadequados. Lesões esportivas aparecem em atletas experientes e iniciantes, durante treinos, jogos e brincadeiras. Algumas surgem de uma queda, um impacto ou um movimento brusco. Outras aparecem pelo uso repetido, quando a quantidade de atividade aumenta rápido demais ou não há pausa suficiente. Por isso, preparo, carga e recuperação precisam andar juntos.",
          "Entre as lesões mais comuns estão a fratura, que é a quebra total ou parcial de um osso; a entorse, que atinge ligamentos (as faixas de tecido que conectam os ossos de uma articulação); e a distensão muscular, quando fibras do músculo se estiram além do limite e podem se romper. A gravidade varia, e cada caso precisa de avaliação."
        ]
      },
      {
        "title": "Prevenção e atendimento",
        "paras": [
          "Preparar o corpo de forma gradual, aprender a técnica com orientação, usar equipamento adequado e respeitar o descanso ajuda a reduzir riscos. Também importam as condições do local e a supervisão de um profissional. Nenhuma dessas medidas promete afastar toda lesão, mas fazem parte do cuidado.",
          "Dor forte, inchaço, limitação para mexer uma articulação ou uma deformidade não devem ser tratados por conta própria. A orientação é parar a atividade, avisar um adulto e procurar atendimento de saúde. Não tente recolocar nada no lugar nem voltar a jogar por insistência dos colegas. O retorno ao esporte deve acontecer depois da liberação de um profissional e de forma gradual."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Lesão",
        "definition": "Dano em um tecido do corpo, como osso, músculo ou ligamento, causado por impacto ou esforço."
      },
      {
        "term": "Fratura",
        "definition": "Quebra total ou parcial de um osso, que pode surgir após queda, impacto ou esforço."
      },
      {
        "term": "Entorse",
        "definition": "Lesão de ligamentos de uma articulação provocada por torção ou movimento brusco."
      },
      {
        "term": "Distensão muscular",
        "definition": "Lesão em que as fibras do músculo se estiram além do limite e podem se romper."
      }
    ],
    "quiz": [
      {
        "question": "Qual é a diferença entre entorse e distensão muscular?",
        "choices": [
          "A entorse acomete o osso; a distensão acomete a articulação.",
          "As duas são nomes diferentes para a mesma lesão no osso.",
          "A entorse envolve ligamentos da articulação; a distensão envolve fibras do músculo."
        ],
        "answer": 2,
        "feedback": "A entorse atinge ligamentos, que conectam ossos na articulação. A distensão muscular atinge as fibras do músculo. São tecidos diferentes e exigem avaliação."
      },
      {
        "question": "Num jogo, um estudante torce o tornozelo, sente dor forte e o local incha. Qual é a atitude mais segura?",
        "choices": [
          "Parar a atividade, avisar um adulto e procurar avaliação de saúde.",
          "Continuar jogando para não deixar o time com menos gente.",
          "Puxar o pé com força para tentar voltar a articulação ao lugar."
        ],
        "answer": 0,
        "feedback": "Dor forte e inchaço pedem atenção. Continuar a atividade ou tentar recolocar a articulação por conta própria pode piorar o dano; o mais seguro é parar e pedir ajuda."
      },
      {
        "question": "Qual prática ajuda a diminuir o risco de lesões esportivas?",
        "choices": [
          "Aumentar o treino o mais rápido possível para o corpo acostumar.",
          "Preparar-se aos poucos, com orientação, descanso e aumento progressivo da carga.",
          "Ignorar a dor e usar só equipamento de qualquer tamanho."
        ],
        "answer": 1,
        "feedback": "O corpo leva tempo para se adaptar ao esforço. Progredir aos poucos, com técnica e descanso, reduz a sobrecarga; equipamento adequado e supervisão completam o cuidado."
      }
    ],
    "care": [
      "Reservar uma pausa quando o corpo pedir descanso no meio da atividade.",
      "Avisar um adulto e procurar atendimento se a dor for forte ou se o local inchar.",
      "Respeitar o tempo de recuperação depois de uma lesão, sem voltar antes da liberação.",
      "Perguntar ao professor de Educação Física sobre técnica, equipamentos e limites antes de experimentar algo novo."
    ],
    "takeaway": "Cuidar do corpo também é prevenir, descansar e pedir ajuda a tempo.",
    "bncc": [
      "CG8",
      "CG10",
      "EF67EF08",
      "EF67EF09"
    ]
  },
  {
    "id": 17,
    "station": 3,
    "lesson": 3,
    "pages": "64–65",
    "pdfPages": "53–53",
    "title": "Uso de suplementos alimentares na adolescência",
    "objectives": [
      "Explicar o que são suplementos alimentares e por que eles não substituem uma alimentação variada.",
      "Analisar promessas de resultados fáceis e valorizar a orientação profissional antes de usar qualquer suplemento."
    ],
    "reading": [
      {
        "title": "O que é um suplemento?",
        "paras": [
          "Suplementos alimentares são produtos que concentram nutrientes, como vitaminas, minerais, proteínas ou aminoácidos. Eles podem vir em pó, cápsulas, comprimidos ou líquidos, e não são remédios. Alguns são indicados por profissionais de saúde em situações específicas, quando a alimentação sozinha não cobre uma necessidade. Para a maioria dos adolescentes, uma rotina variada e regular já oferece o que o corpo precisa para crescer e se desenvolver.",
          "Suplemento não substitui refeições nem transforma uma alimentação pouco variada em saudável. Também não há garantia de ganhar massa muscular, força ou energia. O corpo aproveita os nutrientes de forma diferente, e o resultado depende de sono, treino, idade e saúde. Por isso, o uso não deve ser iniciado por conta própria: converse com responsáveis e com um médico ou nutricionista antes de considerar qualquer produto."
        ]
      },
      {
        "title": "Promessas e riscos",
        "paras": [
          "A publicidade costuma prometer resultados rápidos: “mais energia”, “ganhos enormes”, “corpo ideal”. Essas frases podem esconder riscos. Doses exageradas de vitaminas e minerais, por exemplo, podem causar efeitos adversos e interagir com medicamentos. Produtos sem procedência confiável podem conter substâncias não declaradas em quantidades perigosas. Aquilo que parece só uma vitamina também pede cautela.",
          "Se existir a intenção de usar algum suplemento, o caminho é uma consulta com um profissional de saúde e a participação de responsáveis. Esse acompanhamento avalia a alimentação, o histórico e as necessidades de cada pessoa. Enquanto isso, o cuidado que mais ajuda está à mesa e na rotina: comida variada, água, sono, pausas e atividade física que caiba na vida. Nenhum pote faz isso sozinho."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Suplemento alimentar",
        "definition": "Produto que concentra nutrientes, como vitaminas, minerais ou proteínas, para complementar a alimentação."
      },
      {
        "term": "Nutriente",
        "definition": "Substância que o corpo obtém dos alimentos e usa para crescer, funcionar e reparar tecidos."
      },
      {
        "term": "Procedência",
        "definition": "Origem de um produto; saber de onde ele veio ajuda a avaliar sua segurança."
      },
      {
        "term": "Efeito adverso",
        "definition": "Consequência indesejada que um produto ou substância pode causar no organismo."
      }
    ],
    "quiz": [
      {
        "question": "O que é um suplemento alimentar?",
        "choices": [
          "Um produto que concentra nutrientes, sem substituir uma alimentação variada.",
          "Um remédio que cura a falta de energia de qualquer pessoa.",
          "Uma refeição completa em cápsula, que substitui o almoço."
        ],
        "answer": 0,
        "feedback": "Suplementos concentram nutrientes, mas não curam nem substituem refeições completas. O uso depende de avaliação profissional e das necessidades de cada pessoa."
      },
      {
        "question": "Qual afirmação sobre a promessa de um suplemento é mais confiável?",
        "choices": [
          "Se promete ganhar massa muscular, funciona para todos.",
          "Quanto mais dose, melhores os resultados.",
          "Resultados não são garantidos, e o uso pode ter riscos e exigir orientação."
        ],
        "answer": 2,
        "feedback": "A propaganda destaca um benefício e costuma esconder o resto. A resposta varia de pessoa para pessoa, e dose maior não significa mais saúde; pode trazer riscos."
      },
      {
        "question": "Um colega diz que comprou um suplemento pela internet e quer usar sem contar a ninguém. O que ponderar?",
        "choices": [
          "Se está à venda, qualquer adolescente pode usar sem orientação.",
          "A origem do produto e a orientação profissional importam; o uso merece conversa com responsáveis e profissionais de saúde.",
          "Se o pote tem imagem de atleta, os resultados estão garantidos."
        ],
        "answer": 1,
        "feedback": "Produtos vendidos livremente também podem trazer riscos, e a falta de procedência aumenta a dúvida. A decisão pede informação confiável, apoio de responsáveis e avaliação profissional."
      }
    ],
    "care": [
      "Antes de acreditar em uma promessa de suplemento, perguntar de onde vem essa informação.",
      "Levar dúvidas sobre suplementos para um adulto de confiança e para um profissional de saúde.",
      "Observar se a rotina inclui variedade, água, sono e movimento, sem transformar isso em cobrança.",
      "Evitar compartilhar suplementos com colegas, mesmo que pareçam inofensivos."
    ],
    "takeaway": "Nenhum suplemento substitui alimentação variada e cuidado: promessa fácil pede desconfiança.",
    "bncc": [
      "CG2",
      "CG7",
      "CG8",
      "EF07CI09"
    ]
  },
  {
    "id": 18,
    "station": 3,
    "lesson": 4,
    "pages": "66–73",
    "pdfPages": "54–58",
    "title": "Como manter uma boa postura?",
    "objectives": [
      "Reconhecer que não existe uma única postura perfeita e que variar posições e fazer pausas ajuda o corpo a se sentir melhor.",
      "Adotar hábitos de movimento e de ajuste do ambiente que favoreçam o conforto, respeitando as características de cada corpo."
    ],
    "reading": [
      {
        "title": "Não existe uma só postura correta",
        "paras": [
          "A postura é o jeito como o corpo se organiza para ficar em pé, sentado, andar ou carregar algo. Ela não é uma forma de corrigir a aparência nem uma prova de caráter. Os corpos são diferentes, e não existe uma única posição perfeita e rígida que sirva para todo mundo o tempo todo. O que ajuda é manter-se confortável, variar a posição, fazer pausas ativas e evitar ficar horas na mesma.",
          "Permanecer muito tempo sentado, cabisbaixo diante de uma tela, pode gerar cansaço e desconforto no pescoço e nas costas. Mas mudar de posição com frequência, levantar e caminhar um pouco já alivia. Na hora de estudar, ajuste a cadeira e a mesa à sua altura, apoie os pés e deixe os materiais ao alcance. Não é preciso acertar tudo: pequenos ajustes e pausas cabem na rotina."
        ]
      },
      {
        "title": "Mochila, sono e atenção aos sinais",
        "paras": [
          "A mochila também merece atenção. Prefira modelos leves, com alças largas, e use as duas alças, uma em cada ombro, para distribuir melhor o peso. Levar só o necessário ajuda. Se houver mochila de rodinhas, ajuste o puxador à sua altura. Para carregar algo, mantenha-o perto do corpo, em vez de deixá-lo longe ou pendurado de um lado só.",
          "Dormir bem e se movimentar ajudam o corpo a se sentir mais à vontade. Desvios como a escoliose, uma curvatura lateral da coluna vertebral, só podem ser avaliados por profissional de saúde: não se diagnostique pela foto ou por comparações. Dor forte ou persistente, formigamento ou limitação para se mexer pedem avaliação. A meta não é uma postura impecável, e sim se sentir bem no próprio corpo."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Postura",
        "definition": "Jeito como o corpo se posiciona em cada atividade, como ficar em pé, sentar ou andar."
      },
      {
        "term": "Coluna vertebral",
        "definition": "Conjunto de ossos do centro das costas que sustenta o corpo e protege a medula espinhal."
      },
      {
        "term": "Escoliose",
        "definition": "Curvatura lateral da coluna que precisa ser avaliada por profissional de saúde."
      },
      {
        "term": "Pausa ativa",
        "definition": "Interrupção breve do tempo sentado para levantar, alongar ou caminhar."
      }
    ],
    "quiz": [
      {
        "question": "Qual ideia sobre postura combina com o texto?",
        "choices": [
          "Existe uma única posição perfeita, e quem não fica nela está errado.",
          "Os corpos são diferentes; variar posições e fazer pausas ajuda a sentir-se melhor.",
          "A postura depende só da força de vontade e não muda com o ambiente."
        ],
        "answer": 1,
        "feedback": "Não há uma postura rígida que sirva para todas as pessoas o tempo todo. Conforto, variação de posições e pausas são mais úteis do que buscar uma forma perfeita."
      },
      {
        "question": "Você está estudando há bastante tempo com o corpo inclinado para a frente. Qual atitude faz sentido?",
        "choices": [
          "Ficar imóvel até terminar, para não perder o foco.",
          "Forçar as costas para trás e permanecer assim sem pausa.",
          "Mudar de posição, levantar por alguns minutos e ajustar cadeira e mesa ao seu corpo."
        ],
        "answer": 2,
        "feedback": "Ficar parado na mesma posição por muito tempo costuma incomodar. Mudar de posição, levantar e ajustar o mobiliário ajuda o corpo a variar e a se acomodar melhor."
      },
      {
        "question": "O que o texto diz sobre a escoliose?",
        "choices": [
          "É uma curvatura lateral da coluna que precisa ser avaliada por profissional de saúde, não autodiagnosticada.",
          "É somente um sinal de má postura que se corrige com esforço.",
          "É uma doença que qualquer foto do próprio corpo permite confirmar."
        ],
        "answer": 0,
        "feedback": "A escoliose é uma curvatura lateral da coluna que exige avaliação profissional. Uma foto ou comparação não confirma o diagnóstico, e a pessoa não deve ser responsabilizada por isso."
      }
    ],
    "care": [
      "Fazer pausas curtas para levantar, caminhar e alongar durante o tempo sentado.",
      "Ajustar cadeira, mesa e mochila para maior conforto, sem buscar uma postura rígida.",
      "Usar as duas alças da mochila e levar só o que é necessário.",
      "Contar a um adulto de confiança se a dor, o formigamento ou a limitação persistirem."
    ],
    "takeaway": "Cuidar da postura é variar posições, fazer pausas e respeitar o próprio corpo, não buscar uma forma perfeita.",
    "bncc": [
      "CG2",
      "CG8",
      "EF67EF08",
      "EF67EF09"
    ]
  },
  {
    "id": 19,
    "station": 3,
    "lesson": 5,
    "pages": "74–75",
    "pdfPages": "59–59",
    "title": "Rotina tecnológica e familiar",
    "objectives": [
      "Analisar como o tempo e o modo de uso das telas podem afetar o sono, a alimentação e o movimento.",
      "Valorizar o diálogo e a negociação em família na construção de uma rotina tecnológica saudável."
    ],
    "reading": [
      {
        "title": "Tela não é vilã; a rotina importa",
        "paras": [
          "Celulares, computadores e jogos fazem parte da vida, e usar tecnologia não é motivo para culpa. A pergunta mais útil não é o certo ou o errado, mas como o uso se encaixa na rotina. Ficar horas em uma única posição, olhando para baixo, pode causar desconforto no pescoço e nos olhos. Também importa o que o uso desloca: sono, refeições, movimento ou conversas.",
          "Telas perto da hora de dormir podem dificultar o sono, e dormir pouco afeta humor, atenção e energia. Uso durante as refeições deixa a atenção longe da comida. Já as pausas para levantar e olhar para longe fazem bem. Não há um número de minutos que sirva igualmente para todos, mas algumas pausas e limites ajudam a equilibrar."
        ]
      },
      {
        "title": "Acordos e conversa",
        "paras": [
          "Quando o assunto é tempo de tela, broncas e proibições sem explicação costumam gerar conflito. Um caminho mais produtivo é conversar com calma: cada pessoa da casa pode explicar o que gosta de fazer no celular, o que precisa mudar e o que está disposta a experimentar. A negociação em família costuma fazer mais sentido do que uma regra imposta.",
          "O acordo pode prever horários e locais sem tela, como as refeições e o quarto à noite, além de pausas para mover o corpo. Também pode haver exceções, combinadas com antecedência. Adultos da casa precisam participar do mesmo pacto: regras só para os filhos não ensinam. Se o uso virar fonte de sofrimento, atrapalhar a escola ou as relações, procure ajuda com a família e a escola."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Tela",
        "definition": "Superfície de celulares, computadores, tablets e televisores onde aparecem imagens e textos."
      },
      {
        "term": "Rotina",
        "definition": "Conjunto de atividades que se repetem no dia a dia, como estudar, comer, dormir e usar telas."
      },
      {
        "term": "Negociação",
        "definition": "Conversa em que as pessoas buscam um acordo que leve em conta interesses e limites de cada uma."
      },
      {
        "term": "Pausa",
        "definition": "Interrupção breve de uma atividade para descansar, mudar de posição ou fazer outra coisa."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre o uso de telas está mais de acordo com o texto?",
        "choices": [
          "Tecnologia é sempre prejudicial e deve ser evitada.",
          "Não há limites possíveis: cada um usa quanto quiser.",
          "O uso pode fazer parte da vida; o importante é combinar pausas, sono e outros cuidados."
        ],
        "answer": 2,
        "feedback": "A tecnologia não é inimiga em si. O ponto é como ela ocupa o dia: uso prolongado pode atrapalhar sono, refeições e movimento, e pausas ajudam."
      },
      {
        "question": "Uma família quer construir acordos sobre celular. Qual caminho tende a dar mais certo?",
        "choices": [
          "Proibir o uso para os filhos, sem conversa e sem regras para os adultos.",
          "Conversar com calma, ouvir cada um e combinar regras que valham para todos.",
          "Tirar o celular como castigo a cada nota baixa."
        ],
        "answer": 1,
        "feedback": "Acordos construídos com participação tendem a ser compreendidos e cumpridos. Se as regras valem apenas para os filhos, perdem sentido; o diálogo e o exemplo dos adultos contam."
      },
      {
        "question": "Qual hábito pode ajudar a dormir melhor?",
        "choices": [
          "Deixar o celular fora do quarto ou longe da cama e fazer uma pausa de telas antes de dormir.",
          "Usar o celular na cama até o sono chegar.",
          "Trocar a noite de sono por mais tempo nas redes sociais."
        ],
        "answer": 0,
        "feedback": "Telas e conteúdos estimulantes perto de dormir podem dificultar o sono. Combinar um momento sem tela e um ambiente que favoreça o descanso apoia a rotina de sono."
      }
    ],
    "care": [
      "Combinar com a família um horário ou um lugar da casa sem telas.",
      "Fazer pausas para levantar e olhar para longe quando estiver muito tempo em uma tela.",
      "Levar para a conversa familiar uma dúvida sobre tempo de tela, em vez de uma acusação.",
      "Observar como o uso de telas tem afetado o meu sono, a minha alimentação e o meu movimento."
    ],
    "takeaway": "Tecnologia pode fazer parte da vida; pausas, sono e acordos familiares ajudam a usá-la com cuidado.",
    "bncc": [
      "CG5",
      "CG8",
      "CG10",
      "EF67EF01",
      "EF67EF02",
      "EF07CI11"
    ]
  },
  {
    "id": 20,
    "station": 4,
    "lesson": 1,
    "pages": "76–81",
    "pdfPages": "60–62",
    "title": "Primeiros socorros podem salvar vidas!",
    "objectives": [
      "Reconhecer situações de emergência e os cuidados seguros que podem ser tomados antes da chegada de ajuda especializada.",
      "Adotar uma postura cautelosa, priorizando a própria segurança, o aviso a um adulto e o acionamento do serviço de emergência."
    ],
    "reading": [
      {
        "title": "Primeiro, o local precisa estar seguro",
        "paras": [
          "Primeiros socorros são os cuidados imediatos dados a alguém que passou mal ou sofreu um acidente, enquanto chega ajuda especializada. Primeiro, olhe ao redor: fogo, fio elétrico caído ou carros em movimento podem colocar todos em perigo. Se o local não for seguro, não se aproxime: peça a um adulto que chame o SAMU (192) ou o Corpo de Bombeiros (193), ou ligue você mesmo de um lugar seguro.",
          "Na dúvida, priorize avisar um adulto e acionar o serviço de emergência. Informe o local e o que aconteceu, e não desligue até receber orientação. A pessoa acidentada não deve ser movida sem necessidade, pois isso pode agravar uma lesão na coluna. Nunca ofereça água, comida ou remédio a alguém que precise de atendimento. Se a pessoa estiver consciente, pergunte como se sente, fale com calma e siga as instruções do profissional."
        ]
      },
      {
        "title": "Cuidar sem improvisar",
        "paras": [
          "Alguns sinais pedem socorro imediato: dificuldade para respirar, dor forte no peito, desmaio, convulsão, sangramento que não para ou queimadura extensa. Nessas situações, acione o serviço de emergência. Não tire objetos encravados nem estoure bolhas de queimadura. Em uma queimadura pequena, água corrente em temperatura ambiente ajuda a resfriar; não passe manteiga, pasta de dente ou gelo.",
          "Manobras como o desengasgo e a reanimação cardiopulmonar (RCP, manobras para tentar manter a circulação e a respiração) exigem treinamento. Devem ser feitas por quem foi capacitado ou orientado pelo serviço de emergência; não improvise. Aprender primeiros socorros com profissionais, manter os números de emergência visíveis e conhecer os sinais de risco ajudam a agir com calma. Saber pedir ajuda também é uma forma de cuidar."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Primeiros socorros",
        "definition": "Ajuda imediata e segura oferecida a uma pessoa acidentada ou passando mal até chegar atendimento especializado."
      },
      {
        "term": "SAMU",
        "definition": "Serviço de Atendimento Móvel de Urgência, acionado pelo telefone 192 para atender emergências médicas."
      },
      {
        "term": "Serviço de emergência",
        "definition": "Serviço público acionado em emergências, como o SAMU (192) e o Corpo de Bombeiros (193)."
      },
      {
        "term": "Sinais de alerta",
        "definition": "Mudanças no corpo ou no comportamento que indicam a necessidade de ajuda rápida."
      }
    ],
    "quiz": [
      {
        "question": "Ao encontrar uma pessoa caída na calçada, ao lado de um fio elétrico solto, qual é a atitude mais segura?",
        "choices": [
          "Manter distância, avisar um adulto e chamar o SAMU (192) ou os bombeiros (193) de um local seguro.",
          "Usar um pedaço de madeira para empurrar a pessoa e afastá-la do fio, como em qualquer choque elétrico.",
          "Afastar a pessoa do fio pelas mãos e levá-la para o outro lado da calçada, mesmo sem saber se a corrente foi desligada."
        ],
        "answer": 0,
        "feedback": "A vítima ainda pode estar em contato com a corrente. Para quem não é profissional, não é seguro afastar a pessoa ou o fio, nem usar objetos. Mantenha distância, avise um adulto e acione o SAMU (192) ou os bombeiros (193) de um local seguro; o serviço orientará o que fazer."
      },
      {
        "question": "O que é adequado fazer por uma pessoa acidentada que está consciente e sem perigo imediato no local, enquanto o socorro não chega?",
        "choices": [
          "Ajudá-la a levantar e caminhar até o carro para agilizar o transporte.",
          "Mantê-la parada, conversar com calma e seguir as orientações do serviço de emergência.",
          "Oferecer água e um comprimido para a dor."
        ],
        "answer": 1,
        "feedback": "Mesmo consciente, a pessoa pode ter uma lesão na coluna; levantar ou caminhar pode agravar o problema. Também não se deve dar água ou remédio por conta própria, pois isso pode causar engasgo ou interferir no atendimento. Fique perto e siga as instruções do serviço de emergência."
      },
      {
        "question": "Qual afirmação sobre primeiros socorros está de acordo com as orientações de segurança?",
        "choices": [
          "Qualquer pessoa pode fazer a manobra de desengasgo ou a reanimação cardiopulmonar depois de ver um vídeo na internet.",
          "Em uma queimadura, o ideal é estourar as bolhas e passar pasta de dente ou manteiga para proteger a pele.",
          "Manobras de desengasgo e reanimação cardiopulmonar (RCP) exigem treinamento; na dúvida, acione o serviço de emergência."
        ],
        "answer": 2,
        "feedback": "Vídeos ajudam a informar, mas não substituem treinamento prático e orientação. Estourar bolhas e aplicar produtos caseiros aumentam o risco de infecção. Sem capacitação, a conduta segura é acionar o SAMU (192) ou os bombeiros (193) e seguir as instruções do atendente."
      }
    ],
    "care": [
      "Anotar os números 192 (SAMU) e 193 (Bombeiros) em um lugar visível e combinado com a família.",
      "Diante de um sinal de emergência, avisar um adulto e acionar o serviço, informando o endereço.",
      "Não tentar manobras de desengasgo ou reanimação sem treinamento; seguir as orientações do serviço de emergência.",
      "Convidar o professor ou um profissional para uma conversa sobre primeiros socorros e sinais de alerta na escola."
    ],
    "takeaway": "Pedir ajuda com segurança também é uma forma de salvar vidas.",
    "bncc": [
      "CG8",
      "CG10",
      "EF07CI09"
    ]
  },
  {
    "id": 21,
    "station": 4,
    "lesson": 2,
    "pages": "82–85",
    "pdfPages": "63–66",
    "title": "Hipertensão arterial",
    "objectives": [
      "Explicar o que é a pressão arterial e por que a hipertensão costuma ser silenciosa.",
      "Valorizar a medição da pressão feita por profissional e o cuidado contínuo, sem autodiagnóstico nem automedicação."
    ],
    "reading": [
      {
        "title": "A pressão que corre nas artérias",
        "paras": [
          "O sangue é bombeado pelo coração e empurra as paredes das artérias ao circular pelo corpo. Essa força é a pressão arterial. Quando o coração se contrai, ocorre a pressão sistólica; entre uma batida e outra, a diastólica. Esses dois valores ajudam a avaliar como coração e vasos estão trabalhando.",
          "Na hipertensão arterial, a pressão fica elevada de maneira persistente. Ela costuma ser silenciosa: em geral, não provoca sintomas perceptíveis. Não é possível descobri-la por dor de cabeça, tontura ou pela sensação de “coração acelerado”. O diagnóstico exige medidas feitas por profissional, com aparelho e manguito (faixa que envolve o braço) adequados, com a pessoa em repouso e várias medições ao longo do tempo. Uma medida alterada isolada não confirma a condição."
        ]
      },
      {
        "title": "Cuidar dos vasos ao longo da vida",
        "paras": [
          "Quando a pressão permanece alta por muito tempo, o coração, os rins, os olhos e o cérebro podem sofrer danos. Entre os fatores que influenciam a pressão estão histórico familiar, idade, sono curto ou de má qualidade, estresse frequente, excesso de sal, pouco movimento, consumo de álcool e tabaco. Alguns não dependem das escolhas da pessoa. Em adolescentes, quando a pressão está alta, o profissional investiga possíveis causas e outras questões de saúde.",
          "O cuidado começa por ações possíveis e contínuas: praticar movimento, variar os alimentos, usar menos sal, dormir bem, evitar tabaco e álcool e buscar apoio para o estresse. O acompanhamento profissional define quando medir, se é preciso tratamento e como fazê-lo. Remédios para pressão nunca devem ser iniciados, interrompidos ou trocados por conta própria. Em uma consulta, perguntar sobre a própria pressão também é uma atitude de cuidado."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Pressão arterial",
        "definition": "Força que o sangue exerce sobre as paredes das artérias ao circular pelo corpo."
      },
      {
        "term": "Sistólica",
        "definition": "Valor da pressão registrado quando o coração se contrai e empurra o sangue."
      },
      {
        "term": "Diastólica",
        "definition": "Valor da pressão registrado quando o coração está em repouso entre uma batida e outra."
      },
      {
        "term": "Hipertensão arterial",
        "definition": "Condição em que a pressão do sangue nas artérias permanece elevada, muitas vezes sem sintomas."
      }
    ],
    "quiz": [
      {
        "question": "Uma pessoa se sente bem, sem dor de cabeça nem tontura. O que isso permite concluir sobre a pressão dela?",
        "choices": [
          "Nada: a hipertensão em geral não dá sintomas, e a pressão precisa ser medida.",
          "Que a pressão está normal, pois quem tem pressão alta sente sintomas.",
          "Que a pressão está baixa, pois os sintomas de pressão alta seriam tontura."
        ],
        "answer": 0,
        "feedback": "A hipertensão costuma ser silenciosa. Sentir-se bem não garante pressão normal, e sintomas como dor de cabeça não servem para confirmar ou descartar o problema. A medida adequada, repetida e avaliada por um profissional é que orienta o diagnóstico."
      },
      {
        "question": "Uma medida de pressão alterada, feita uma única vez depois de uma corrida, permite afirmar que a pessoa tem hipertensão?",
        "choices": [
          "Sim: qualquer valor diferente do habitual confirma a hipertensão.",
          "Não: a pressão varia, e o diagnóstico é feito por profissional, com medidas adequadas e repetidas.",
          "Sim, desde que a pessoa sinta o coração acelerado na hora da medição."
        ],
        "answer": 1,
        "feedback": "A pressão varia com atividade física, emoções, posição e técnica de medição. Por isso, uma única leitura não fecha diagnóstico; o profissional avalia várias medidas e o contexto, com equipamento e manguito do tamanho adequado."
      },
      {
        "question": "Qual conjunto de atitudes ajuda a cuidar da pressão arterial ao longo da vida?",
        "choices": [
          "Fumar menos e usar mais sal para o corpo se acostumar com a pressão.",
          "Tomar remédio para pressão por conta própria quando aparecer dor de cabeça.",
          "Praticar movimento na rotina, variar os alimentos, moderar o sal, dormir bem e evitar tabaco e álcool."
        ],
        "answer": 2,
        "feedback": "Não há um único hábito que resolva tudo. Movimento, alimentação variada, menos sal, sono e afastamento do tabaco e do álcool ajudam no conjunto; medicamentos só quando prescritos e com acompanhamento."
      }
    ],
    "care": [
      "Aprender a medir a pressão com um profissional e não tirar conclusões de uma única medida.",
      "Incluir movimento, comida variada e menos sal na rotina, sem transformar isso em punição.",
      "Combinar horários regulares de sono e observar como o estresse influencia o corpo.",
      "Não usar remédios de outra pessoa nem interromper um tratamento por conta própria."
    ],
    "takeaway": "Pressão alta costuma ser silenciosa: medir e acompanhar é parte do cuidado.",
    "bncc": [
      "CG2",
      "CG8",
      "EF05CI07",
      "EF07CI09",
      "EF67EF08"
    ]
  },
  {
    "id": 22,
    "station": 4,
    "lesson": 3,
    "pages": "86–89",
    "pdfPages": "67–70",
    "title": "O que é diabetes?",
    "objectives": [
      "Diferenciar os principais tipos de diabetes e explicar, em linhas gerais, o papel da insulina.",
      "Adotar uma postura acolhedora com pessoas que vivem com diabetes, sem culpa nem estigma."
    ],
    "reading": [
      {
        "title": "Açúcar no sangue e insulina",
        "paras": [
          "Depois da digestão, boa parte dos alimentos se transforma em glicose, o principal combustível das células. O pâncreas produz a insulina, um hormônio que funciona como uma chave: ajuda a glicose a entrar nas células e regula a quantidade que circula no sangue. No diabetes, essa chave falta ou não funciona direito, e a glicose se acumula.",
          "Existem vários tipos. No tipo 1, o sistema de defesa ataca as células do pâncreas que produzem insulina; por isso, a pessoa precisa de insulina desde o diagnóstico. No tipo 2, o organismo resiste à insulina e, com o tempo, pode produzir menos. Há também o diabetes gestacional, que pode aparecer na gravidez. Sede intensa, urinar muito, cansaço e perder peso sem querer podem ser sinais, mas o tipo 2 pode ser silencioso e só exames confirmam."
        ]
      },
      {
        "title": "Cuidar é acompanhar, não culpar",
        "paras": [
          "Diabetes não é transmitido pelo contato nem acontece porque alguém “comeu açúcar”. O tipo 1 tem origem autoimune e não é causado pelo estilo de vida. Já o tipo 2 envolve história familiar, condições de saúde e hábitos ao longo da vida, mas esses fatores não são uma culpa individual: acesso a comida, renda, moradia e oportunidades de movimento também contam.",
          "O tratamento é definido por profissional. Pode incluir alimentação variada, movimento, medicamentos e, no tipo 1, insulina; nunca se deve mudar doses por conta própria. Com acompanhamento, muitas pessoas vivem bem e reduzem o risco de complicações. Se você tem diabetes ou conhece alguém que tem, evite brincadeiras e comentários sobre o corpo ou a comida dessa pessoa. Informação e respeito ajudam mais do que palpites."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Insulina",
        "definition": "Hormônio produzido pelo pâncreas que ajuda a glicose a entrar nas células e regula seu nível no sangue."
      },
      {
        "term": "Glicose",
        "definition": "Açúcar que circula no sangue e serve de principal fonte de energia para as células."
      },
      {
        "term": "Estigma",
        "definition": "Julgamento ou preconceito que marca uma pessoa e pode dificultar que ela peça ajuda."
      },
      {
        "term": "Resistência à insulina",
        "definition": "Resposta enfraquecida das células à insulina, o que dificulta a entrada de glicose nelas."
      }
    ],
    "quiz": [
      {
        "question": "Qual é o papel da insulina no organismo?",
        "choices": [
          "É um remédio que toda pessoa com diabetes precisa tomar todos os dias, de qualquer tipo.",
          "É um hormônio que ajuda a glicose a entrar nas células e mantém seus níveis equilibrados no sangue.",
          "É uma substância da tireoide que transforma gordura em açúcar para gerar energia."
        ],
        "answer": 1,
        "feedback": "A insulina é produzida pelo pâncreas e funciona como uma chave para a glicose entrar nas células. No tipo 1, o corpo produz pouca ou nenhuma insulina; no tipo 2, há resistência à insulina, e o tratamento é individualizado, podendo ou não incluir insulina."
      },
      {
        "question": "Qual afirmação sobre o diabetes tipo 1 está correta?",
        "choices": [
          "Ele surge quando a pessoa consome açúcar em excesso e pode ser curado com alimentação adequada.",
          "Ele é contagioso pelo contato com sangue e exige isolamento.",
          "Ele tem origem autoimune e, em geral, a pessoa precisa de insulina desde o diagnóstico."
        ],
        "answer": 2,
        "feedback": "O tipo 1 é uma condição autoimune: o corpo ataca as células do pâncreas que produzem insulina. Não é causado por comer açúcar, não é transmitido por contato e exige acompanhamento; a insulina costuma ser necessária desde o diagnóstico."
      },
      {
        "question": "Uma turma está organizando uma campanha sobre diabetes. Qual atitude evita o estigma?",
        "choices": [
          "Informar que a condição não é contagiosa, que há diferentes tipos e que o cuidado envolve apoio e acesso a profissionais.",
          "Dizer que basta força de vontade para evitar o diabetes tipo 2, pois ele depende só de escolhas individuais.",
          "Publicar imagens de ferimentos graves com a legenda “é isso que acontece com quem não se cuida”."
        ],
        "answer": 0,
        "feedback": "O tipo 1 não depende de hábitos e não é contagioso. O tipo 2 tem muitos fatores, incluindo história familiar e condições de vida, e não se evita só com vontade. Campanhas que ameaçam ou culpam aumentam o preconceito e podem afastar as pessoas do cuidado."
      }
    ],
    "care": [
      "Falar sobre diabetes sem piadas, diagnósticos ou conselhos sobre o prato e o corpo de outras pessoas.",
      "Tratar lanches e aplicações de insulina no horário combinado como cuidado de saúde, não como privilégio.",
      "Consultar fontes confiáveis, como o Ministério da Saúde e o SUS, antes de compartilhar informações sobre a doença.",
      "Se notar sede excessiva, vontade de urinar muito ou cansaço persistente, contar a um adulto e buscar um serviço de saúde."
    ],
    "takeaway": "Diabetes não é uma escolha nem se pega pelo contato: informar e acolher fazem parte do cuidado.",
    "bncc": [
      "CG2",
      "CG8",
      "EF07CI09",
      "EF67EF08"
    ]
  },
  {
    "id": 23,
    "station": 4,
    "lesson": 4,
    "pages": "90–101",
    "pdfPages": "71–79",
    "title": "O uso de álcool e de substâncias tóxicas dentro de casa",
    "objectives": [
      "Reconhecer fatores de risco e de proteção relacionados ao uso de álcool, tabaco e outras substâncias na adolescência.",
      "Elaborar um plano de movimento possível para a rotina, respeitando sinais do corpo e buscando apoio quando precisar."
    ],
    "reading": [
      {
        "title": "Uma fase de mudanças e escolhas",
        "paras": [
          "Este capítulo trata de substâncias que alteram o corpo e a mente: álcool, tabaco, outras drogas e medicamentos usados sem orientação. Elas aparecem em casa, em propagandas, em festas e entre amigos. “Dentro de casa” vai além do armário ou da geladeira: envolve exemplos, regras e conversas em família.",
          "Na adolescência, o cérebro ainda se desenvolve rapidamente. As áreas de planejamento, controle de impulsos e percepção de riscos ainda estão amadurecendo. Por isso, usar uma substância pode ter efeitos diferentes dos de um adulto, com mais risco de acidentes, problemas de saúde e dependência. Curiosidade, vontade de pertencer ao grupo, estresse e falta de apoio também influenciam as escolhas. O uso não é fraqueza nem falta de caráter: é uma questão de saúde que merece cuidado e informação."
        ]
      },
      {
        "title": "Álcool, tabaco, outras drogas e medicamentos",
        "paras": [
          "O álcool é uma substância psicoativa: deprime o sistema nervoso e altera coordenação, atenção, equilíbrio e julgamento, aumentando o risco de acidentes e problemas de saúde. O tabaco contém nicotina, que causa dependência, e outras substâncias que prejudicam pulmões, vasos e coração. Cigarros eletrônicos (vapes) também podem conter nicotina e não são seguros. Maconha, cocaína e outras drogas têm efeitos variados e podem prejudicar o cérebro em desenvolvimento.",
          "Medicamentos também podem fazer mal quando usados sem orientação. Analgésicos, xaropes, estimulantes e remédios para ganhar massa muscular usados na dose errada, por muito tempo ou emprestados de outra pessoa podem causar intoxicação, problemas no fígado e nos rins ou dependência. Não compartilhe seus remédios, nem tome os de alguém para estudar melhor, dormir ou “render” mais. Se o uso de substâncias preocupa você ou alguém próximo, procure um adulto de confiança e um profissional de saúde. Prevenir é adiar o uso e fortalecer vínculos; se alguém já usa, reduzir riscos e apoiar é essencial."
        ]
      },
      {
        "title": "No trânsito, atenção e visibilidade",
        "paras": [
          "Movimento também pode acontecer na rua, onde a segurança depende de todos. Ao caminhar, use calçadas, faixas de pedestres e olhe para os dois lados; entre veículos parados, você fica menos visível. Deixe fones e celular de lado ao atravessar. Ao pedalar, use capacete ajustado, mantenha a bicicleta em bom estado, acenda luzes e use refletores à noite. Não pratique atividade física na pista, e prefira parques, praças e quadras.",
          "No carro, o cinto é obrigatório para todos os ocupantes. Nunca pegue carona ou aceite condução de alguém que tenha bebido ou usado outra substância: mesmo uma pequena quantidade de álcool reduz a reação e aumenta o tempo para frear. Se houver um acidente, não se aproxime se o local oferecer risco: acione o SAMU (192) ou os bombeiros (193) e avise um adulto."
        ]
      },
      {
        "title": "Um plano que caiba na sua vida",
        "paras": [
          "Um plano de movimento possível combina o que você gosta com o que há disponível. Para começar, pergunte: por que quero me mover? Que tempo cabe na rotina? Onde posso praticar com segurança? Que atividades quero incluir? A recomendação para a idade é, em média, 60 minutos diários de atividade moderada a vigorosa, além de fortalecimento muscular e ósseo em pelo menos três dias por semana. Varie atividades aeróbicas, que aumentam a respiração e a circulação, além de exercícios de força e flexibilidade. Isso não exige academia: caminhar, dançar, brincar, pedalar e ajudar nas tarefas de casa também contam.",
          "Escolha atividades prazerosas e, se quiser, convide alguém de confiança; companhia ajuda, mas não é obrigatória. Planeje tipo, duração e ritmo sem comparação e tenha opções para dias de chuva, cansaço ou falta de tempo. Anote os dias para lembrar. Se tiver uma condição de saúde, deficiência ou dor que não passa, procure um profissional de saúde ou de educação física. Sinais de alerta como dor no peito, falta de ar intensa, tontura ou desmaio pedem para parar e avisar um adulto. O plano serve a você, não o contrário."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Substância psicoativa",
        "definition": "Substância que age no sistema nervoso e altera a percepção, o humor, a atenção ou o comportamento."
      },
      {
        "term": "Nicotina",
        "definition": "Substância que causa dependência e está presente no tabaco e em cigarros eletrônicos."
      },
      {
        "term": "Dependência química",
        "definition": "Condição de saúde em que o uso de uma substância se torna difícil de controlar, apesar dos prejuízos."
      },
      {
        "term": "Redução de riscos",
        "definition": "Conjunto de cuidados que busca diminuir os danos relacionados ao uso de substâncias, sem julgar a pessoa."
      }
    ],
    "quiz": [
      {
        "question": "Por que o consumo de álcool e tabaco na adolescência merece atenção especial?",
        "choices": [
          "O cérebro ainda está em desenvolvimento, e o uso precoce pode prejudicar a aprendizagem e a memória e aumentar o risco de dependência.",
          "O corpo já está formado, por isso o álcool e o tabaco causam menos efeitos do que em adultos.",
          "Essas substâncias só representam risco quando são usadas todos os dias; o uso esporádico é seguro."
        ],
        "answer": 0,
        "feedback": "Na adolescência, regiões do cérebro ligadas ao controle de impulsos e ao planejamento ainda estão amadurecendo. O uso de álcool e nicotina nessa fase pode interferir na aprendizagem e na memória e aumentar a chance de dependência. Não existe consumo seguro de álcool ou tabaco para adolescentes."
      },
      {
        "question": "Qual atitude aumenta a segurança de quem vai a pé ou de bicicleta para a escola?",
        "choices": [
          "Atravessar correndo entre os carros e usar fones de ouvido para prestar atenção no caminho.",
          "Usar capacete quando for de bicicleta, atravessar na faixa de pedestres com atenção e não mexer no celular.",
          "Pedalar na contramão, para ver os carros que se aproximam, sem cuidar da sinalização."
        ],
        "answer": 1,
        "feedback": "Capacete, atenção e travessia em local adequado reduzem o risco de lesões. Pedalar a favor do fluxo e respeitar a sinalização torna o ciclista mais previsível; fones e celular desviam a atenção de quem caminha ou pedala."
      },
      {
        "question": "Qual é a melhor forma de montar um plano de movimento para a própria rotina?",
        "choices": [
          "Copiar o treino de um influenciador, mesmo sem tempo, local ou orientação, para evoluir rápido.",
          "Treinar todos os dias, mesmo com dor, porque um plano só funciona se for intenso.",
          "Escolher atividades possíveis e prazerosas, começar pelo tempo disponível e contar com ajuda profissional se houver alguma condição de saúde."
        ],
        "answer": 2,
        "feedback": "Um plano funciona quando cabe na rotina e respeita o corpo. Começar pelo que é possível, variar as atividades e incluir pausas ajuda a manter o movimento. A recomendação para adolescentes é de, em média, 60 minutos de atividade por dia, mas isso não significa dias intensos nem treinar com dor."
      }
    ],
    "care": [
      "Combinar com um adulto de confiança uma forma de recusar bebidas, cigarros ou outras substâncias em festas.",
      "Só usar medicamentos com orientação, na dose combinada, e nunca emprestar os seus nem aceitar os de outras pessoas.",
      "Usar cinto e capacete e nunca aceitar carona de quem bebeu; atravessar sempre com atenção.",
      "Montar uma semana de movimento com atividade prazerosa, horário possível e um plano B para dias de chuva."
    ],
    "takeaway": "Cuidar de si e dos outros inclui informação, apoio e um plano de movimento possível.",
    "bncc": [
      "CG7",
      "CG8",
      "CG10",
      "EF67EF09",
      "EF67EF10",
      "EF07CI09"
    ]
  }
];
  const BNCC_CODES = 
{
  "CG2": {
    "code": "CG 2",
    "label": "Competência geral 2",
    "description": "Exercitar a curiosidade intelectual e recorrer à abordagem própria das ciências: investigar, refletir, analisar criticamente, imaginar, criar, testar hipóteses e resolver problemas."
  },
  "CG5": {
    "code": "CG 5",
    "label": "Competência geral 5",
    "description": "Compreender, utilizar e criar tecnologias digitais de informação e comunicação de forma crítica, significativa, reflexiva e ética."
  },
  "CG7": {
    "code": "CG 7",
    "label": "Competência geral 7",
    "description": "Argumentar com base em fatos, dados e informações confiáveis para formular, negociar e defender ideias e decisões."
  },
  "CG8": {
    "code": "CG 8",
    "label": "Competência geral 8",
    "description": "Conhecer-se, apreciar-se e cuidar da própria saúde física e emocional, reconhecendo emoções e compreendendo-se na diversidade humana."
  },
  "CG10": {
    "code": "CG 10",
    "label": "Competência geral 10",
    "description": "Agir pessoal e coletivamente com autonomia, responsabilidade, flexibilidade, resiliência e determinação, tomando decisões com base em princípios éticos, democráticos, inclusivos, sustentáveis e solidários."
  },
  "EF67EF01": {
    "code": "EF67EF01",
    "label": "Educação Física · 6º e 7º ano",
    "description": "Experimentar e fruir, na escola e fora dela, jogos eletrônicos diversos, valorizando e respeitando os sentidos e significados atribuídos a eles por diferentes grupos sociais e etários."
  },
  "EF67EF02": {
    "code": "EF67EF02",
    "label": "Educação Física · 6º e 7º ano",
    "description": "Identificar as transformações nas características dos jogos eletrônicos em função dos avanços das tecnologias e nas respectivas exigências corporais colocadas por esses diferentes tipos de jogos."
  },
  "EF67EF08": {
    "code": "EF67EF08",
    "label": "Educação Física · 6º e 7º ano",
    "description": "Experimentar e fruir exercícios físicos que solicitem diferentes capacidades físicas, identificando seus tipos (força, velocidade, resistência, flexibilidade) e as sensações corporais provocadas pela sua prática."
  },
  "EF67EF09": {
    "code": "EF67EF09",
    "label": "Educação Física · 6º e 7º ano",
    "description": "Construir, coletivamente, procedimentos e normas de convívio que viabilizem a participação de todos na prática de exercícios físicos, com o objetivo de promover a saúde."
  },
  "EF67EF10": {
    "code": "EF67EF10",
    "label": "Educação Física · 6º e 7º ano",
    "description": "Diferenciar exercício físico de atividade física e propor alternativas para a prática de exercícios físicos dentro e fora do ambiente escolar."
  },
  "EF05CI06": {
    "code": "EF05CI06",
    "label": "Ciências · 5º ano — retomada e ampliação",
    "description": "Selecionar argumentos que justifiquem por que os sistemas digestório e respiratório são considerados corresponsáveis pelo processo de nutrição do organismo."
  },
  "EF05CI07": {
    "code": "EF05CI07",
    "label": "Ciências · 5º ano — retomada e ampliação",
    "description": "Justificar a relação entre o funcionamento do sistema circulatório, a distribuição dos nutrientes pelo organismo e a eliminação dos resíduos produzidos."
  },
  "EF06CI06": {
    "code": "EF06CI06",
    "label": "Ciências · 6º ano",
    "description": "Concluir, com base na análise de ilustrações e/ou modelos, que os organismos são um complexo arranjo de sistemas com diferentes níveis de organização."
  },
  "EF06CI07": {
    "code": "EF06CI07",
    "label": "Ciências · 6º ano",
    "description": "Justificar o papel do sistema nervoso na coordenação das ações motoras e sensoriais do corpo, com base na análise de suas estruturas básicas e respectivas funções."
  },
  "EF07CI09": {
    "code": "EF07CI09",
    "label": "Ciências · 7º ano",
    "description": "Interpretar as condições de saúde da comunidade, cidade ou estado, com base na análise e comparação de indicadores de saúde e dos resultados de políticas públicas destinadas à saúde."
  },
  "EF07CI11": {
    "code": "EF07CI11",
    "label": "Ciências · 7º ano",
    "description": "Analisar historicamente o uso da tecnologia, incluindo a digital, nas diferentes dimensões da vida humana, considerando indicadores ambientais e de qualidade de vida."
  }
};
  const TOTAL = MISSIONS.length;
  const STORAGE_KEY = 'expedicao-bem-estar-livro7-v1';
  const LETTERS = 'ABCDEFGH';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const scrollTop = () => { try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (_) { window.scrollTo(0, 0); } };

  let state = loadState();
  let currentMission = null;
  let storageOK = testStorage();

  function defaultState() { return { v: 2, answers: {}, plans: {} }; }

  function testStorage() {
    try {
      const key = '__expedicao_livro7_teste__';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }

  function missionOf(id) { return MISSIONS.find((m) => m.id === id); }
  function stationOf(id) { return STATIONS.find((s) => s.id === id); }

  function loadState() {
    const base = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const data = JSON.parse(raw);
      if (!data || data.v !== 2) return base;
      MISSIONS.forEach((m) => {
        const rawAnswers = data.answers && data.answers[m.id];
        if (rawAnswers && typeof rawAnswers === 'object') {
          const a = {};
          m.quiz.forEach((q, qi) => {
            const chosen = rawAnswers[qi] !== undefined ? rawAnswers[qi] : rawAnswers[String(qi)];
            if (Number.isInteger(chosen) && chosen === q.answer) a[qi] = chosen;
          });
          if (Object.keys(a).length) base.answers[m.id] = a;
        }
        const p = data.plans && data.plans[m.id];
        if (Array.isArray(p)) {
          base.plans[m.id] = [...new Set(p.filter((i) => Number.isInteger(i) && i >= 0 && i < m.care.length))].slice(0, 2);
        }
      });
      return base;
    } catch (_) { return base; }
  }

  function saveState() {
    if (!storageOK) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function correctCount(id) {
    const m = missionOf(id); const a = state.answers[id] || {};
    return m ? m.quiz.filter((q, qi) => a[qi] === q.answer).length : 0;
  }
  function isDone(id) { const m = missionOf(id); return !!m && correctCount(id) === m.quiz.length; }
  function doneCount() { return MISSIONS.filter((m) => isDone(m.id)).length; }

  function updateProgress() {
    const done = doneCount();
    $('#progressText').textContent = `${done} de ${TOTAL}`;
    $('#progressChip').setAttribute('aria-label', `${done} de ${TOTAL} capítulos concluídos`);
    const first = MISSIONS.find((m) => !isDone(m.id));
    const start = $('#startBtn');
    if (start) start.textContent = done === TOTAL ? 'Ver meu passaporte' : (done === 0 ? 'Começar pelo capítulo 1' : (first ? `Continuar pelo capítulo ${first.id}` : 'Ver meu passaporte'));
    const fill = $('#passportFill');
    if (fill) fill.style.width = `${Math.round(done / TOTAL * 100)}%`;
  }

  function cardFor(m) {
    const correct = correctCount(m.id); const done = correct === m.quiz.length;
    return `<li><button type="button" class="mission-card${done ? ' is-done' : ''}" data-mission="${m.id}" aria-label="Capítulo ${m.id}: ${esc(m.title)}. ${correct} de ${m.quiz.length} desafios corretos. ${done ? 'Concluído.' : 'Não concluído.'}"><span class="mission-num" aria-hidden="true">${pad(m.id)}</span><span class="mission-copy"><span class="mission-title">${esc(m.title)}</span><span class="mission-pages">p. ${esc(m.pages)} <span aria-hidden="true">•</span> <span class="mission-count">${correct}/${m.quiz.length} desafios</span></span></span><span class="mission-state" aria-hidden="true">${done ? '✓' : '→'}</span></button></li>`;
  }

  function renderMap() {
    $('#stations').innerHTML = STATIONS.map((st) => {
      const list = MISSIONS.filter((m) => m.station === st.id).map(cardFor).join('');
      return `<section class="station" data-station="${st.id}" aria-labelledby="station-title-${st.id}"><header class="station-head"><span class="station-num" aria-hidden="true">${pad(st.id)}</span><div><p class="eyebrow">${esc(st.kicker)}</p><h3 id="station-title-${st.id}">${esc(st.title)}</h3><p>${esc(st.summary)}</p></div></header><ol class="mission-grid">${list}</ol></section>`;
    }).join('');
    updateProgress();
  }

  function showFeedback(ok, text) {
    const el = $('#missionFeedback');
    el.textContent = text;
    el.classList.toggle('is-correct', ok);
    el.classList.toggle('is-wrong', !ok);
  }

  function renderReading(m) {
    $('#missionObjectives').innerHTML = m.objectives.map((o) => `<li>${esc(o)}</li>`).join('');
    $('#missionReadingPages').textContent = m.pages;
    $('#missionReading').innerHTML = m.reading.map((section) => `<section class="reading-section"><h3>${esc(section.title)}</h3>${section.paras.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`).join('');
    $('#missionGlossary').innerHTML = m.glossary.map((g) => `<div class="glossary-item"><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join('');
    $('#missionBncc').innerHTML = m.bncc.map((key) => {
      const item = BNCC_CODES[key];
      if (!item) return '';
      return `<li class="bncc-item"><span class="bncc-code">${esc(item.code)}</span><span class="bncc-info"><strong>${esc(item.label)}</strong><br>${esc(item.description)}</span></li>`;
    }).join('');
  }

  function renderQuiz(m) {
    const answers = state.answers[m.id] || {};
    $('#missionQuiz').innerHTML = m.quiz.map((q, qi) => {
      const solved = answers[qi] === q.answer;
      const qid = `quiz-${m.id}-${qi}`;
      const choices = q.choices.map((choice, ci) => {
        const correct = solved && ci === q.answer;
        return `<button type="button" class="quiz-choice${correct ? ' is-correct' : ''}" data-question="${qi}" data-choice="${ci}"${solved ? ' disabled' : ''}${correct ? ` aria-label="Resposta correta: ${esc(choice)}"` : ''}><span class="choice-letter" aria-hidden="true">${LETTERS[ci]}</span><span>${esc(choice)}</span>${correct ? '<span class="choice-status" aria-hidden="true">✓</span>' : ''}</button>`;
      }).join('');
      return `<article class="quiz-item${solved ? ' is-solved' : ''}" data-question="${qi}"><div class="quiz-item-head"><span class="quiz-number">Desafio ${qi + 1}</span>${solved ? '<span class="quiz-done">✓ corrigido</span>' : ''}</div><h3 id="${qid}">${esc(q.question)}</h3><div class="quiz-choices" role="group" aria-labelledby="${qid}">${choices}</div>${solved ? `<p class="quiz-item-feedback" tabindex="-1">${esc(q.feedback)}</p>` : ''}</article>`;
    }).join('');
  }

  function renderPlan(m) {
    const chosen = state.plans[m.id] || [];
    $('#missionPlanOptions').innerHTML = m.care.map((text, i) => `<label class="plan-option"><input type="checkbox" data-care="${i}"${chosen.includes(i) ? ' checked' : ''}><span>${esc(text)}</span></label>`).join('');
    updatePlanSummary(m);
  }

  function updatePlanSummary(m, override) {
    const count = (state.plans[m.id] || []).length;
    const el = $('#missionPlanSummary');
    if (override) el.textContent = override;
    else if (count === 0) el.textContent = 'Nenhum cuidado marcado. Você pode voltar depois ou este plano pode ficar em branco.';
    else if (count === 1) el.textContent = 'Você escolheu 1 cuidado. Pode trocar quando quiser.';
    else el.textContent = 'Você escolheu 2 cuidados. Pode trocar quando quiser.';
  }

  function answerQuestion(qi, ci) {
    if (currentMission === null) return;
    const m = missionOf(currentMission); const q = m.quiz[qi];
    const previous = state.answers[m.id] || {};
    if (previous[qi] === q.answer) return;
    if (ci === q.answer) {
      previous[qi] = ci; state.answers[m.id] = previous;
      saveState(); renderQuiz(m); updateProgress(); renderMap();
      const done = isDone(m.id);
      if (done) {
        $('#missionTakeaway').hidden = false;
        $('#missionTakeawayText').textContent = m.takeaway;
        showFeedback(true, `Você concluiu os ${m.quiz.length} desafios! Leia a frase para guardar e escolha um cuidado possível.`);
      } else {
        showFeedback(true, `Desafio ${qi + 1} de ${m.quiz.length} corrigido.`);
      }
      const inline = $('#missionQuiz').querySelector(`.quiz-item[data-question="${qi}"] .quiz-item-feedback`);
      if (inline) inline.focus({ preventScroll: true });
      else $('#missionFeedback').focus({ preventScroll: true });
    } else {
      const button = $('#missionQuiz').querySelector(`[data-question="${qi}"][data-choice="${ci}"]`);
      if (button) { button.classList.add('is-wrong'); button.setAttribute('aria-label', `Resposta incorreta: ${q.choices[ci]}`); }
      showFeedback(false, 'Ainda não. Releia a leitura ampliada e tente outra alternativa.');
    }
  }

  function pausePodcast() {
    $$('.podcast-video, .podcast-audio').forEach((v) => { try { v.pause(); } catch (_) {} });
  }

  function openMission(id, opts) {
    const m = missionOf(Number(id));
    if (!m) return;
    currentMission = m.id;
    const st = stationOf(m.station);
    $('#mapView').hidden = true; $('#passportView').hidden = true; $('#missionView').hidden = false;
    $('#progressChip').hidden = false;
    $('#missionStation').textContent = st.kicker + ' · ' + st.title;
    $('#missionProgress').textContent = `Capítulo ${m.id} de ${TOTAL}`;
    $('#missionTitle').textContent = m.title;
    $('#missionMeta').textContent = `Capítulo ${m.id} • p. ${m.pages} • leitura ampliada e 3 desafios`;
    renderReading(m); renderQuiz(m); renderPlan(m);
    $('#missionGlossaryDetails').open = false;
    $$('.transcript-details').forEach((d) => { d.open = false; });
    $('#missionFeedback').textContent = '';
    $('#missionFeedback').className = 'quiz-feedback';
    const done = isDone(m.id); const solved = correctCount(m.id);
    if (done) showFeedback(true, 'Você já concluiu esta missão. Pode reler e revisar os desafios quando quiser.');
    else if (solved > 0) showFeedback(true, `Você já acertou ${solved} de ${m.quiz.length} desafios. Continue de onde parou.`);
    $('#missionTakeaway').hidden = !done;
    $('#missionTakeawayText').textContent = done ? m.takeaway : '';





























    $('#importanciaAtividadePodcast').hidden = m.id !== 1;
    $('#beneficiosMentaisPodcast').hidden = m.id !== 2;
    $('#diferencaExercicioPodcast').hidden = m.id !== 3;
    $('#nuncaTardeCedoPodcast').hidden = m.id !== 4;
    $('#musculosPodcast').hidden = m.id !== 5;
    $('#sistemaMusculoesqueleticoPodcast').hidden = m.id !== 6;
    $('#metabolismoPodcast').hidden = m.id !== 7;
    $('#cardiovascularPodcast').hidden = m.id !== 8;
    $('#cardiorrespiratorioPodcast').hidden = m.id !== 9;
    $('#frequenciaCardiacaPodcast').hidden = m.id !== 10;
    $('#aerobicosPodcast').hidden = m.id !== 11;
    $('#flexibilidadePodcast').hidden = m.id !== 12;
    $('#forcaMuscularPodcast').hidden = m.id !== 13;
    $('#hormoniosPodcast').hidden = m.id !== 14;
    $('#obesidadeAdolescenciaPodcast').hidden = m.id !== 15;
    $('#lesoesEsportivasPodcast').hidden = m.id !== 16;
    $('#suplementosAlimentaresPodcast').hidden = m.id !== 17;
    $('#posturaPodcast').hidden = m.id !== 18;
    $('#rotinaTecnologicaPodcast').hidden = m.id !== 19;
    $('#primeirosSocorrosPodcast').hidden = m.id !== 20;
    $('#hipertensaoPodcast').hidden = m.id !== 21;
    $('#diabetesPodcast').hidden = m.id !== 22;
    $('#alcoolSubstanciasPodcast').hidden = m.id !== 23;
    pausePodcast();
    $('#prevMission').disabled = m.id === 1;
    $('#nextMission').textContent = m.id === TOTAL ? 'Ver passaporte →' : 'Próximo capítulo →';
    document.title = `Capítulo ${m.id} — ${m.title} • Livro 7 ANO`;
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#missionTitle')?.focus({ preventScroll: true }), 50);
  }

  function showMap(opts) {
    currentMission = null; pausePodcast();
    $('#missionView').hidden = true; $('#passportView').hidden = true; $('#mapView').hidden = false;
    $('#progressChip').hidden = true;
    renderMap();
    document.title = 'Livro 7 ANO — Expedição Bem-Estar';
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#mapTitle')?.focus({ preventScroll: true }), 50);
  }

  function showPassport() {
    currentMission = null; pausePodcast();
    $('#mapView').hidden = true; $('#missionView').hidden = true; $('#passportView').hidden = false;
    $('#progressChip').hidden = false;
    const done = doneCount();
    $('#passportCount').textContent = done === 0 ? 'Você ainda não concluiu nenhum capítulo. Escolha uma missão no mapa para começar.' : `Você visitou e concluiu ${done} de ${TOTAL} capítulos.`;
    $('#passportFill').style.width = `${Math.round(done / TOTAL * 100)}%`;
    const list = $('#passportList');
    if (done === 0) {
      list.innerHTML = '<p class="passport-empty">Seu passaporte está em branco por enquanto. Cada capítulo concluído deixa uma marca aqui.</p>';
    } else {
      const doneMissions = MISSIONS.filter((m) => isDone(m.id));
      list.innerHTML = '<h2 class="passport-list-title">Capítulos do seu percurso</h2><ol class="passport-list">' + doneMissions.map((m) => `<li><span class="passport-check" aria-hidden="true">✓</span><span><strong>${esc(m.title)}</strong> <span>(${esc(m.pages)})</span></span></li>`).join('') + '</ol>';
    }
    document.title = 'Meu passaporte • Livro 7 ANO';
    scrollTop();
    window.setTimeout(() => $('#passportTitle')?.focus({ preventScroll: true }), 50);
  }

  function renderAnswerKey() {
    const host = $('#answerKey');
    if (!host) return;
    host.innerHTML = STATIONS.map((st) => {
      const missions = MISSIONS.filter((m) => m.station === st.id);
      const items = missions.map((m) => {
        const questions = m.quiz.map((q, qi) => `<li><p class="answer-question">${esc(q.question)}</p><p><strong>Resposta ${LETTERS[q.answer]}:</strong> ${esc(q.choices[q.answer])}. ${esc(q.feedback)}</p></li>`).join('');
        return `<details class="answer-chapter"><summary>${m.id}. ${esc(m.title)}</summary><ol class="answer-list">${questions}</ol></details>`;
      }).join('');
      return `<details class="teacher-details"><summary>${esc(st.kicker)} — ${esc(st.title)} (${missions.length} capítulos)</summary>${items}</details>`;
    }).join('');
  }

  function switchView(view) {
    if (view !== 'student' && view !== 'teacher') return;
    const isTeacher = view === 'teacher';
    $('#view-student').hidden = isTeacher; $('#view-teacher').hidden = !isTeacher;
    $('#tab-student').setAttribute('aria-selected', String(!isTeacher)); $('#tab-teacher').setAttribute('aria-selected', String(isTeacher));
    $('#tab-student').tabIndex = isTeacher ? -1 : 0; $('#tab-teacher').tabIndex = isTeacher ? 0 : -1;
    const toggle = $('#mobileViewToggle');
    toggle.textContent = isTeacher ? 'Aluno(a)' : 'Professor(a)';
    toggle.setAttribute('aria-label', isTeacher ? 'Voltar à visão do aluno' : 'Abrir área do professor');
    document.body.dataset.view = view;
    if (isTeacher) pausePodcast();
    scrollTop();
    if (isTeacher) window.setTimeout(() => $('#teacherTitle')?.focus({ preventScroll: true }), 50);
    else window.setTimeout(() => ($('#missionView').hidden ? $('#mapTitle') : $('#missionTitle'))?.focus({ preventScroll: true }), 50);
  }

  function openReset() {
    const dialog = $('#resetDialog');
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else if (window.confirm('Apagar seu progresso neste dispositivo?')) resetAll();
  }

  function resetAll() {
    state = defaultState(); saveState(); renderMap(); showMap({ focus: false }); switchView('student');
    const toast = $('#toast');
    if (toast) { toast.textContent = 'Expedição reiniciada. Um novo caminho espera por você.'; toast.classList.add('is-visible'); window.setTimeout(() => toast.classList.remove('is-visible'), 4200); }
  }

  function initEvents() {
    $('#headerMapBtn').addEventListener('click', () => { switchView('student'); showMap(); });
    $('#tab-student').addEventListener('click', () => switchView('student'));
    $('#tab-teacher').addEventListener('click', () => switchView('teacher'));
    $('#mobileViewToggle').addEventListener('click', () => switchView(document.body.dataset.view === 'teacher' ? 'student' : 'teacher'));
    const tabList = $('.view-tabs');
    if (tabList) tabList.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === 'ArrowLeft' || event.key === 'Home' ? 'student' : 'teacher';
      switchView(target); (target === 'teacher' ? $('#tab-teacher') : $('#tab-student')).focus();
    });
    $('#stations').addEventListener('click', (event) => { const card = event.target.closest('[data-mission]'); if (card) openMission(Number(card.dataset.mission)); });
    $('#startBtn').addEventListener('click', () => {
      if (doneCount() === TOTAL) showPassport();
      else { const next = MISSIONS.find((m) => !isDone(m.id)) || MISSIONS[0]; openMission(next.id); }
    });
    $('#passportBtn').addEventListener('click', showPassport);
    $('#passportBack').addEventListener('click', () => showMap());
    $('#backToMap').addEventListener('click', () => showMap());
    $('#prevMission').addEventListener('click', () => { if (currentMission && currentMission > 1) openMission(currentMission - 1); });
    $('#nextMission').addEventListener('click', () => { if (currentMission === null) return; if (currentMission < TOTAL) openMission(currentMission + 1); else showPassport(); });
    $('#missionQuiz').addEventListener('click', (event) => {
      const b = event.target.closest('button[data-choice]');
      if (b && !b.disabled) answerQuestion(Number(b.dataset.question), Number(b.dataset.choice));
    });
    $('#missionPlanOptions').addEventListener('change', (event) => {
      if (currentMission === null) return;
      const m = missionOf(currentMission); const input = event.target.closest('input[data-care]');
      if (!input) return;
      const chosen = [...(state.plans[m.id] || [])]; const i = Number(input.dataset.care);
      if (input.checked) {
        if (chosen.length >= 2) { input.checked = false; updatePlanSummary(m, 'Você pode escolher no máximo 2 cuidados. Desmarque um para escolher outro.'); return; }
        if (!chosen.includes(i)) chosen.push(i);
      } else { const pos = chosen.indexOf(i); if (pos >= 0) chosen.splice(pos, 1); }
      chosen.sort((a, b) => a - b); state.plans[m.id] = chosen; saveState(); updatePlanSummary(m);
    });
    $('#printPassportBtn').addEventListener('click', () => { document.body.classList.add('printing-passport'); window.print(); });
    window.addEventListener('afterprint', () => document.body.classList.remove('printing-passport'));
    $('#resetBtn').addEventListener('click', openReset);
    $('#cancelReset').addEventListener('click', () => $('#resetDialog').close('cancel'));
    $('#confirmReset').addEventListener('click', () => { $('#resetDialog').close('confirm'); resetAll(); });
    $('#resetDialog').addEventListener('click', (event) => { if (event.target === event.currentTarget) event.currentTarget.close('cancel'); });
  }

  function init() {
    if (!storageOK) $('#storageNotice').hidden = false;
    renderMap(); renderAnswerKey(); initEvents();
    document.documentElement.dataset.app = 'ready';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

// No pacote offline (6-ano/index.html etc.), a marca volta ao portal local.
(function () {
  if (location.protocol !== 'file:' || !/\/[6789]-ano\/index\.html$/i.test(location.pathname)) return;
  document.querySelectorAll('a[data-escola-saudavel]').forEach((link) => {
    link.href = '../index.html#topo';
  });
})();
