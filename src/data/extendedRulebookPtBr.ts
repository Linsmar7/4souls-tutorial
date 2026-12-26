// Tradução integral oficial em PT-BR de The Binding of Isaac: Four Souls (Extended Rulebook)
// Fonte original: https://foursouls.com/rules/extended-rulebook

import type { RulebookChapter } from './extendedRulebook';

export const EXTENDED_RULEBOOK_CHAPTERS_PT_BR: RulebookChapter[] = [
  {
    "id": "setup",
    "title": "Preparação",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Embaralhe o Deck de Tesouro, o Deck de Loot e o Deck de Monstros. Embaralhe também o Deck de Salas, se estiver jogando com ele. Separe espaço para uma zona de descarte ao lado de cada um desses decks."
          },
          {
            "type": "p",
            "text": "Decida a quantidade de ¢ na reserva de ¢ do jogo. Ela deve ser de pelo menos 100¢."
          },
          {
            "type": "p",
            "text": "Coloque as duas cartas do topo do Deck de Tesouro viradas para cima ao lado dele, formando dois **espaços da loja**. Estes são os **itens da loja** iniciais."
          },
          {
            "type": "p",
            "text": "Coloque as duas cartas do topo do Deck de Monstros viradas para cima ao lado dele, formando dois **espaços de monstro**. Coloque quaisquer cartas de evento (cartas de monstro sem bloco de atributos; veja **Tipos de Cartas**) colocadas nesses espaços durante a preparação no fundo do deck e substitua-as pela carta do topo do Deck de Monstros. Repita isso até que ambos os espaços de monstro tenham **monstros** neles."
          },
          {
            "type": "p",
            "text": "Se você estiver jogando com o Deck de Salas, coloque a carta do topo do Deck de Salas ao lado dele, formando um **espaço de sala**. Essa carta será a **sala** inicial."
          },
          {
            "type": "p",
            "text": "Se você estiver jogando com **almas bônus**, embaralhe-as e escolha 3 aleatoriamente. Essas 3 são as **almas bônus ativas** da partida e são colocadas viradas para cima ao lado da área de jogo."
          },
          {
            "type": "p",
            "text": "Distribua uma carta de personagem aleatória para cada jogador, bem como a carta de item inicial daquele personagem. Personagens começam o jogo **desativados** (virados de lado). Itens iniciais começam o jogo **carregados** (virados na vertical). Habilidades que são engatilhadas no início do jogo são engatilhadas, por exemplo, a habilidade engatilhada de Eden. Ninguém tem **prioridade** aqui (veja **A Pilha**) e, portanto, todas essas habilidades serão resolvidas instantaneamente."
          },
          {
            "type": "p",
            "text": "Distribua 3 cartas de loot e 3¢ para cada jogador. Cada jogador coloca as cartas de loot em sua **mão**."
          },
          {
            "type": "p",
            "text": "Por fim, vocês devem decidir quem será o jogador inicial: o jogador mais triste vai primeiro! Vocês também podem cada um rolar um dado (a menor rolagem vai primeiro!) ou usar qualquer outro método justo de sorteio, se preferirem. O jogo então começa, com o jogador inicial realizando o primeiro turno."
          }
        ]
      }
    ]
  },
  {
    "id": "card_types",
    "title": "Tipos de Cartas",
    "sections": [
      {
        "title": "Cartas de Tesouro",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de tesouro são encontradas no Deck de Tesouro. Enquanto estiver **em jogo** (veja **Zonas do Jogo**), uma carta de tesouro é um objeto referido como um **item**. Isso significa que itens são controlados por um jogador ou estão na loja."
          },
          {
            "type": "p",
            "text": "Os jogadores adquirirão itens ao longo do jogo. Itens têm uma grande variedade de habilidades que podem ir desde modificar a jogabilidade até interagir com outros jogadores e monstros (veja **Habilidades**). Os jogadores colocam quaisquer itens que controlam virados para cima à sua frente."
          },
          {
            "type": "p",
            "text": "Sempre que uma carta instruir um jogador a **ganhar tesouro**, ele ganha essa quantidade de cartas do topo do Deck de Tesouro, colocando-as em jogo sob seu controle."
          },
          {
            "type": "p",
            "text": "O **item inicial** de um jogador é considerado um **item**. Itens iniciais possuem intrinsecamente a qualidade de item inicial."
          }
        ]
      },
      {
        "title": "Bordas de Itens",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de tesouro podem ter borda dourada ou prateada. A cor da borda em si não tem significado mecânico, mas serve como um lembrete de que tipo de habilidades a carta possui: uma carta de borda dourada (um **item ativo**) tem uma ou mais habilidades ativadas, enquanto uma carta de borda prateada não tem nenhuma habilidade ativada (um **item passivo**)."
          }
        ]
      },
      {
        "title": "Itens da Loja",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Itens nos espaços da loja são referidos como **itens da loja**. Itens da loja podem ser comprados (veja **Compras**). Salvo especificação em contrário, as habilidades de um item não funcionam enquanto ele está na loja, com exceção de habilidades engatilhadas que são engatilhadas quando um item entra ou sai de jogo."
          }
        ]
      },
      {
        "title": "Cartas de Loot",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de loot são encontradas no Deck de Loot e nas mãos dos jogadores. Quando um jogador é instruído a fazer **loot** (saquear), ele compra essa quantidade de cartas do topo do Deck de Loot para sua mão. Os jogadores mantêm as cartas de loot em sua mão até que as **joguem** ou as **descartem**. A mão de um jogador é privada, mas qualquer um pode contar o número de cartas na mão de um jogador."
          },
          {
            "type": "p",
            "text": "Os jogadores podem **jogar** cartas de loot de sua mão sempre que tiverem **prioridade** (veja **A Pilha**) e uma **jogada de loot** disponível (veja **Estrutura do Turno**). Quando cartas de loot são jogadas, elas são colocadas na **pilha** e referidas como **loot**. Quando um **loot** resolve, você executa sua **habilidade de loot** (veja **Habilidades**) e então o coloca no descarte de loot."
          },
          {
            "type": "p",
            "text": "Algumas habilidades e efeitos podem permitir que um jogador jogue cartas de loot de outras zonas. Nesses casos, as regras normais de tempo e de jogada de loot ainda se aplicam, salvo especificação em contrário. Algumas outras habilidades permitem que jogadores joguem cartas de loot como parte de sua resolução. Nesses casos, as regras de tempo não se aplicam, salvo especificação em contrário, mas as regras de jogada de loot ainda se aplicam. Há também algumas habilidades que permitem que um jogador jogue uma carta de loot sem usar uma jogada de loot. Isso será especificado na habilidade caso seja o caso."
          }
        ]
      },
      {
        "title": "Cartas de Monstro",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de monstro são encontradas no Deck de Monstros. Enquanto estiverem **em jogo**, cartas de monstro são objetos referidos como um **monstro** (se tiverem um bloco de atributos) ou um **evento** (se não tiverem um bloco de atributos)."
          },
          {
            "type": "p",
            "text": "Se uma habilidade em uma carta de monstro não especificar um jogador em particular, referindo-se em vez disso a ‘você’, ela se refere ao jogador ativo."
          },
          {
            "type": "p",
            "text": "Habilidades em cartas de monstro só funcionam enquanto estiverem em jogo, salvo especificação em contrário. Habilidades em cartas de monstro não funcionam enquanto elas forem uma alma, salvo especificação em contrário."
          }
        ]
      },
      {
        "title": "Monstros",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de monstro que não são eventos e que possuem um bloco de atributos tornam-se **monstros** quando estão em jogo, e existem em **espaços de monstro**."
          },
          {
            "type": "p",
            "text": "**Monstros** podem ser atacados, salvo especificação em contrário (veja **Atacando**). Quando um monstro é morto, ele concede uma recompensa, conforme indicado na caixa de recompensa da carta. O **jogador ativo** (o jogador cujo turno está em andamento) sempre recebe as recompensas quando um monstro morre, independentemente de quem realmente o matou. O mesmo vale para quaisquer almas que possam ser ganhas quando um **chefe** morre."
          },
          {
            "type": "p",
            "text": "**Cartas de chefe** são um tipo de carta de monstro não-evento. Elas tendem a ser mais difíceis de matar do que outros monstros, mas tendem a conceder recompensas maiores, assim como almas! Quando um monstro com um ícone de alma👻 morre, o jogador ativo o ganha como uma **alma**, salvo especificação em contrário."
          }
        ]
      },
      {
        "title": "Eventos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de evento são um tipo de carta de monstro que não possui bloco de atributos. Elas se tornam **eventos** quando estão em jogo e também existem em **espaços de monstro**, mas não podem ser atacadas."
          },
          {
            "type": "p",
            "text": "Todas as habilidades em cartas de evento, salvo especificação em contrário, são habilidades engatilhadas (veja **Habilidades**) que são engatilhadas **quando a carta entra em jogo**. Se uma carta de evento tiver múltiplas habilidades, todas elas serão engatilhadas quando o evento entrar em jogo, salvo especificação em contrário."
          },
          {
            "type": "p",
            "text": "Quando cada uma das habilidades de um evento tiver sido resolvida ou cancelada, ele é colocado no descarte de monstros."
          },
          {
            "type": "p",
            "text": "Se um evento sair de jogo, suas habilidades são removidas da pilha. **Cartas de maldição** são um tipo de carta de evento, com a habilidade de palavra-chave **maldição** (veja **Habilidades de Palavra-Chave**). O jogador ativo escolhe qual jogador recebe quaisquer maldições reveladas, e elas são colocadas viradas para cima perto do personagem daquele jogador. Quando um jogador morre, ele coloca todas as maldições que controla no descarte."
          }
        ]
      },
      {
        "title": "Almas",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Várias cartas de diferentes tipos possuem um ícone de alma👻. Quando um jogador controla uma carta com um ícone de alma👻 como uma **alma**, ela lhe fornece um valor de alma. O valor de alma que uma alma fornece é normalmente indicado pelo ícone na carta, mas também pode ser indicado por um efeito que especifique um valor. Almas são muito importantes – quando um jogador controla um valor total de almas de 4, ele vence! Os jogadores mantêm quaisquer almas que controlam viradas para cima ao lado de seu personagem para acompanhá-las. O número de almas que um jogador controla é informação pública."
          },
          {
            "type": "p",
            "text": "Existem várias maneiras diferentes pelas quais um jogador pode ganhar uma carta com um ícone de alma👻 como um objeto chamado **alma**. Se a carta tiver uma caixa de recompensa, o jogador ativo (salvo especificação em contrário) a ganha como uma alma quando ela morre ou é destruída. Caso contrário, é provável que uma habilidade na carta especifique quais condições precisam ser atendidas, ou o que mais precisa acontecer, antes que ela possa ser ganha como uma alma."
          },
          {
            "type": "p",
            "text": "Mesmo que uma **alma** tenha um valor de alma maior que 1, ela ainda é considerada um único objeto. Isso significa que uma alma com valor de alma de 2 pode ser destruída ou roubada, por exemplo, exatamente da mesma forma que qualquer outra alma com valor de alma de 1."
          },
          {
            "type": "p",
            "text": "Existem, no entanto, várias habilidades no jogo que verificam o número de almas que um jogador controla. Essas habilidades se referem ao **valor total de almas** que um jogador controla."
          },
          {
            "type": "p",
            "text": "Da mesma forma, se uma habilidade verificar se um jogador ganhou ou recebeu uma alma, ela considerará uma alma com valor de alma maior que 1 como sendo o mesmo que ganhar ou receber um número de almas igual a esse valor de alma, mesmo que tecnicamente apenas uma alma esteja passando para o controle daquele jogador."
          }
        ]
      },
      {
        "title": "Almas Bônus",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Quando você estiver mais familiarizado com as mecânicas do jogo, recomenda-se adicionar **almas bônus** às suas partidas."
          },
          {
            "type": "p",
            "text": "Ao iniciar uma partida em que você está jogando com almas bônus, você as embaralha e escolhe 3 aleatoriamente. Essas 3 são as **almas bônus ativas** para a partida. Essas cartas não são adicionadas a nenhum deck e, em vez disso, são colocadas viradas para cima ao lado da área de jogo. Almas bônus, antes de serem ganhas, não são consideradas em jogo."
          },
          {
            "type": "p",
            "text": "Assim que as condições de uma alma bônus forem atendidas, ela é ganha e se torna uma **alma**. Isso acontece assim que as condições são atendidas. A partir desse ponto, ela agirá como qualquer outra alma sob o controle de um jogador. Habilidades em almas bônus não funcionam depois de terem sido ganhas como uma **alma**, salvo especificação em contrário."
          },
          {
            "type": "p",
            "text": "Almas bônus só podem ser ganhas uma vez por partida. Se uma alma bônus for destruída, ela é colocada virada para baixo ao lado do jogo e não pode ser ganha novamente."
          }
        ]
      },
      {
        "title": "Cartas de Personagem",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de personagem começam fora do jogo. Ao iniciar o jogo, uma carta de personagem é atribuída aleatoriamente a um jogador e colocada em jogo sob seu controle (veja **Preparação**). Enquanto estiverem em jogo, cartas de personagem são objetos referidos como **personagens**."
          },
          {
            "type": "p",
            "text": "Uma carta de personagem pode listar um **item inicial**. Esta é uma habilidade engatilhada que funciona quando a carta entra em jogo e faz com que o jogador que controla aquele personagem coloque aquela carta de item inicial sob seu controle. Cartas de item inicial também começam fora do jogo. Essas habilidades engatilhadas não usam a pilha. Enquanto estiverem em jogo, cartas de item inicial são objetos referidos como **itens**. Itens iniciais possuem a habilidade de palavra-chave **Eterno**, o que significa que não podem ser destruídos nem colocados no descarte."
          },
          {
            "type": "p",
            "text": "Cartas de personagem possuem uma caixa de atributos com um atributo de vida e um atributo de ataque. Estes definem os atributos do jogador que controla aquele personagem."
          },
          {
            "type": "p",
            "text": "Um personagem pode valer almas se tiver um ícone de alma👻 nele, ou se houver um valor de alma especificado por um efeito. Por exemplo, The Lost fornece um valor de alma de 1. Personagens que têm um valor de alma **não** são considerados uma alma."
          }
        ]
      },
      {
        "title": "Cartas de Sala",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de sala foram introduzidas na expansão Requiem. Cartas de sala são encontradas no Deck de Salas, que é um deck bônus opcional que pode ser adicionado quando você se sentir confortável com as regras básicas do jogo. Enquanto estiverem **em jogo**, cartas de sala são objetos referidos como **salas**. Salas existem em **espaços de sala**."
          },
          {
            "type": "p",
            "text": "Salas podem ter diferentes tipos de habilidades pelas quais influenciam o jogo. Habilidades estáticas e engatilhadas em salas funcionam exatamente da mesma forma que em qualquer outro lugar. Habilidades ativadas em salas só podem ser ativadas pelo jogador ativo. Se a habilidade de uma sala não especificar um jogador em particular, por exemplo, referindo-se em vez disso a ‘você’, ela se refere ao jogador ativo."
          },
          {
            "type": "p",
            "text": "Durante a **fase final** (veja **Estrutura do Turno**), se um monstro morreu durante o turno, o jogador ativo pode escolher colocar uma sala no descarte. Se aquele espaço de sala ficar vazio após isso, ele será preenchido com a carta do topo do Deck de Salas. O jogador ativo pode, claro, escolher deixar quaisquer salas existentes em jogo, se desejar!"
          }
        ]
      },
      {
        "title": "Anatomia de uma Carta",
        "level": 2,
        "blocks": []
      },
      {
        "title": "Caixa de Nome",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Contém o nome de uma carta."
          }
        ]
      },
      {
        "title": "Caixa de Texto",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Contém texto de efeito, texto cinza, marcadores de habilidade e linhas divisórias."
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "**Texto de efeito**: detalha quaisquer habilidades de uma carta."
              },
              {
                "text": "**Texto cinza**: serve como texto de ambientação (flavor text) ou como um lembrete de como uma certa palavra-chave ou mecânica funciona, mas não tem significado mecânico próprio."
              },
              {
                "text": "**Marcadores de habilidade**: são usados para indicar o tipo de quaisquer habilidades ativadas na carta (ex.: ↷ ou $). Marcadores também são usados por cartas que usam **níveis** para indicar quais habilidades uma carta tem em um determinado nível."
              },
              {
                "text": "**Linhas divisórias**: são usadas para tornar o layout dentro da caixa de texto de uma carta mais claro. Linhas cinza-escuras são usadas para separar diferentes habilidades dentro da caixa de texto de uma carta e para separar habilidades do texto cinza. Linhas cinza-claras são usadas para separar os diferentes resultados potenciais de uma habilidade que envolve uma rolagem de dado ou de uma habilidade em que o jogador recebe uma escolha entre várias opções. Cada escolha em tal habilidade também é indicada com um marcador de tópico."
              }
            ]
          }
        ]
      },
      {
        "title": "Caixa de Atributos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Contém os atributos de uma carta. Existem 3 atributos: Vida, Evasão e Ataque."
          },
          {
            "type": "p",
            "text": "A caixa de atributos de um personagem define os atributos do jogador que o controla. Caixas de atributos de personagens detalham apenas um atributo de Vida e um de Ataque; se uma habilidade permitir que um jogador seja atacado por outro jogador, ela especificará qual é a evasão dele para aquele ataque."
          }
        ]
      },
      {
        "title": "Caixa de Recompensa",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Detalha as recompensas de uma carta. Quando um objeto com uma caixa de recompensa morre ou é destruído, o jogador ativo ganha quaisquer recompensas detalhadas na caixa de recompensa, salvo especificação em contrário."
          }
        ]
      },
      {
        "title": "ícone de alma👻",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas cartas possuem um **ícone de alma👻**. Isso indica o valor de alma que a carta forneceria se fosse ganha como uma alma por um jogador."
          }
        ]
      },
      {
        "title": "Símbolo de Coleção",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas que não fazem parte do jogo base possuem um símbolo aqui que informa a origem da carta (ou seja, a qual coleção ela pertence)."
          }
        ]
      },
      {
        "title": "Símbolo Exclusivo para 3+ Jogadores",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Se uma carta tiver o símbolo exclusivo para 3+ jogadores, isso significa que ela deve ser removida ao jogar solo ou com apenas 2 jogadores. Se você se deparar com uma carta com esse ícone enquanto estiver jogando solo ou com 2 jogadores, simplesmente coloque-a de lado e substitua-a por outra carta do mesmo tipo."
          }
        ]
      }
    ]
  },
  {
    "id": "game_zones",
    "title": "Zonas do Jogo",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "**Zonas do Jogo** são áreas do jogo onde cartas e objetos existem. Algumas cartas e objetos podem ter certas propriedades ou características que dependem de em qual zona do jogo eles estão."
          },
          {
            "type": "p",
            "text": "Se uma carta se mover de uma zona do jogo para outra em qualquer momento, ela é considerada um novo objeto. Quaisquer habilidades que a teriam escolhido como alvo antes de ela mudar de zona do jogo irão falhar (fizzle), pois não conseguiriam mais encontrá-la."
          }
        ]
      },
      {
        "title": "Em Jogo",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Em jogo** é uma zona importante e é composta pela área de jogo entre todos os jogadores. Em jogo inclui todos os objetos que um jogador controla (como personagens, itens e almas) e o objeto mais acima em quaisquer espaços da loja, espaços de monstro ou espaços de sala. Em jogo é uma zona pública, e todos os objetos dentro dela são considerados informação pública, salvo especificação em contrário."
          },
          {
            "type": "p",
            "text": "Parte do motivo pelo qual em jogo é uma zona importante é que habilidades que verificam ou escolhem objetos como alvo só verificam ou escolhem como alvo objetos que estão em jogo, salvo especificação em contrário."
          },
          {
            "type": "p",
            "text": "Quando um objeto entra em jogo, ele é considerado uma entidade separada de qualquer coisa à qual possa ter sido relacionado anteriormente. Por exemplo, se um monstro for coberto e sair de jogo, e depois for descoberto, ele não é considerado o mesmo monstro de antes de ser coberto."
          }
        ]
      },
      {
        "title": "Decks",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Existem quatro zonas de deck em Four Souls, cada uma correspondendo a um dos quatro tipos de carta: Tesouro, Loot, Monstro e Sala. Cada deck só pode conter cartas do tipo correspondente. Por exemplo, o Deck de Tesouro só pode conter cartas de tesouro. Algumas cartas, como as almas bônus, não têm um deck e, portanto, essas cartas não podem ser colocadas em nenhum deck. Algumas cartas, como The Harbingers/The Beast, começam fora do jogo. Um objeto que estava originalmente fora do jogo, desde que corresponda a um certo tipo de carta, pode ir para o deck apropriado."
          },
          {
            "type": "p",
            "text": "Os decks são uma zona oculta, e cartas em decks são consideradas informação oculta. Isso significa que elas não podem ser vistas, a menos que um efeito ou habilidade instrua um jogador a fazê-lo. Da mesma forma, a ordem das cartas em um deck não pode ser alterada, a menos que um jogador seja instruído por uma habilidade."
          },
          {
            "type": "p",
            "text": "No evento improvável de um deck ficar sem cartas, você imediatamente embaralha a pilha de descarte apropriada e faz dela o novo deck."
          }
        ]
      },
      {
        "title": "Descarte",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "O jogo também tem quatro zonas de descarte – uma correspondente a cada deck. Semelhante aos decks, cartas que não correspondem a um determinado descarte não podem ser colocadas naquele descarte. Por exemplo, uma carta de loot não pode ser colocada no descarte de monstros, mesmo que aquela carta de loot seja um monstro enquanto estiver em jogo."
          },
          {
            "type": "p",
            "text": "Se um jogador for instruído a colocar uma carta ou objeto no descarte, ela é colocada no descarte apropriado. Uma carta colocada no descarte é colocada no topo daquele descarte. Se aquela carta ou objeto não tiver um descarte, ela é em vez disso removida do jogo. Semelhante aos decks, desde que um objeto que estava originalmente fora do jogo corresponda a um tipo de carta, ele pode ser colocado no descarte apropriado."
          },
          {
            "type": "p",
            "text": "Os descartes são uma zona pública e, como tal, todas as cartas no descarte são consideradas informação pública, salvo especificação em contrário. O número de cartas no descarte também é informação pública."
          },
          {
            "type": "p",
            "text": "A ordem das cartas no descarte não pode ser alterada, a menos que um jogador seja instruído a fazê-lo por uma habilidade."
          }
        ]
      },
      {
        "title": "Mão",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Cada jogador tem sua própria zona de mão. A mão consiste apenas em cartas de loot. A mão de um jogador é uma zona oculta, e cartas na mão de um jogador só podem ser vistas por aquele jogador, salvo especificação em contrário. O número de cartas na mão de um jogador, no entanto, é informação pública."
          },
          {
            "type": "p",
            "text": "Se um jogador for instruído a descartar uma carta de loot, uma carta de loot de sua escolha de sua mão é movida para o descarte de loot. Se um jogador for instruído a ganhar uma carta de loot, ela é movida de sua zona anterior para a mão daquele jogador. Como a mão consiste apenas em cartas de loot, se um jogador for instruído a mover uma carta que não seja de loot para sua mão, nada acontece."
          }
        ]
      },
      {
        "title": "Coberto em um Espaço",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Existem numerosas situações que podem resultar em uma carta em um espaço sendo coberta por outra carta. Isso acontece mais comumente com espaços de monstro. Não há limite para o número de cartas que podem estar cobertas em um único espaço. Estar coberto em um espaço é considerado uma zona do jogo diferente e, importantemente, cartas que estão cobertas em um espaço não são consideradas em jogo."
          },
          {
            "type": "p",
            "text": "Quando um objeto que está cobrindo uma carta em um espaço sai de jogo, a carta que está sob ele entra em jogo e não está mais coberta em um espaço. Emboscadas e Acessórios (Trinkets) que estão cobertos em um espaço tornam-se monstros e itens novamente, respectivamente, quando entram em jogo ao serem descobertos."
          },
          {
            "type": "p",
            "text": "Coberto em um espaço é uma zona pública. Isso significa que todas as cartas cobertas em um espaço são consideradas informação pública, salvo especificação em contrário. A ordem das cartas em um espaço não pode ser alterada, a menos que um jogador seja instruído a fazê-lo por uma habilidade."
          }
        ]
      },
      {
        "title": "A Pilha",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**A pilha** é uma zona para onde loot, habilidades, rolagens de dado e outras coisas vão para **resolver**. **Resolver** significa que a coisa na pilha sai da pilha e seu efeito é executado pelo jogador ou jogadores instruídos a fazê-lo (veja **A Pilha**)."
          },
          {
            "type": "p",
            "text": "A pilha é um conceito importante que determina a ordem dos efeitos e permite que os jogadores reajam uns aos outros e ao jogo."
          },
          {
            "type": "p",
            "text": "Cada novo loot, habilidade ou rolagem de dado é adicionado ao topo da pilha. A pilha resolve em ordem de último a entrar, primeiro a sair. Isso significa que a última coisa colocada na pilha resolverá antes das coisas colocadas na pilha antes dela"
          },
          {
            "type": "p",
            "text": "Um loot ou habilidade resolve quando cada jogador passa a **prioridade** em sucessão a partir do jogador que colocou aquele loot ou habilidade na pilha, sem que esse próprio jogador também coloque mais nada na pilha (veja **Prioridade**)."
          },
          {
            "type": "p",
            "text": "Se uma habilidade for removida da pilha, ela não resolve. Se um loot sendo jogado for removido da pilha por uma habilidade, ele não resolve e é movido para qualquer zona determinada pela habilidade. Se um loot ou habilidade for **cancelado**, então ele é removido da pilha sem resolver. Cartas de loot removidas da pilha dessa maneira vão para o descarte de loot."
          }
        ]
      },
      {
        "title": "Fora do Jogo",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Fora do jogo** é uma zona que consiste em cartas que não estão em nenhuma das zonas listadas anteriormente."
          },
          {
            "type": "p",
            "text": "As **almas bônus ativas** que foram escolhidas para o jogo começam fora do jogo, assim como a carta “The Harbingers” da expansão Requiem. Cartas de personagem, cartas de item inicial e almas bônus que não estão sendo usadas também existem fora do jogo."
          },
          {
            "type": "p",
            "text": "Salvo especificação em contrário, cartas que estão fora do jogo não têm habilidades. As três **almas bônus ativas** são uma exceção a isso, e suas habilidades ficam ativas enquanto estão fora do jogo."
          },
          {
            "type": "p",
            "text": "Se você não possuir uma carta, não estiver jogando com uma carta que existiria fora do jogo, ou não houver cópias daquela carta fora do jogo, então você não poderá obter aquela carta de fora do jogo caso seja instruído a fazê-lo."
          },
          {
            "type": "p",
            "text": "Se um jogador for instruído a remover um objeto ou carta do jogo, o objeto ou carta é movido para fora do jogo."
          },
          {
            "type": "p",
            "text": "Se um jogador for instruído a colocar um objeto ou carta sob um objeto que não está em um espaço, ele é considerado fora do jogo. Por exemplo, a habilidade de Friendly Ball coloca monstros sob ela. As cartas que estão sob ela estão fora do jogo."
          },
          {
            "type": "p",
            "text": "Cartas que estão fora do jogo são consideradas informação pública, salvo especificação em contrário. Cartas viradas para baixo fora do jogo são consideradas informação oculta. Efeitos e habilidades podem, no entanto, lhe dar permissão para olhar essas cartas."
          }
        ]
      }
    ]
  },
  {
    "id": "abilities",
    "title": "Habilidades",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Habilidades consistem em texto de cor não-cinza, chamado **texto de efeito**, que está escrito na caixa de texto de uma carta. Existem diferentes tipos de habilidades que funcionam de certas maneiras. Habilidades só funcionam enquanto um objeto está em jogo, salvo especificação em contrário. Habilidades de loot são uma exceção – elas são executadas quando um loot resolve."
          },
          {
            "type": "p",
            "text": "Alvos de habilidades são escolhidos quando aquela habilidade é colocada na **pilha**, não quando ela resolve. Se o alvo não for mais válido quando a habilidade resolver, então aquela habilidade irá **falhar (fizzle)** (ser cancelada pelo jogo). Por exemplo, uma habilidade que dissesse “Escolha um item desativado. Destrua-o.” falharia (fizzle) se o item escolhido não estivesse mais desativado quando ela resolvesse."
          },
          {
            "type": "p",
            "text": "Algumas cartas dão ao jogador uma escolha de habilidade (ex.: ‘Escolha um-’). Essa escolha é feita quando aquela habilidade é colocada na **pilha**, não quando ela resolve."
          }
        ]
      },
      {
        "title": "Custos",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas habilidades têm custos. Custos são qualquer texto de efeito seguido por dois-pontos, **exceto** quando esse texto é usado como um indicador para uma habilidade de rolagem."
          }
        ]
      },
      {
        "title": "Habilidades Ativadas",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Habilidades ativadas podem ser ativadas a qualquer momento em que um jogador tenha prioridade e possa pagar seus custos, salvo especificação em contrário pela própria habilidade. Habilidades ativadas em personagens e itens só podem ser usadas pelo jogador que controla aquele item. Habilidades ativadas em salas só podem ser usadas pelo jogador ativo."
          },
          {
            "type": "p",
            "text": "Existem dois tipos de habilidades ativadas: habilidades ↷ e habilidades $."
          },
          {
            "type": "p",
            "text": "Habilidades ↷ são habilidades ativadas que têm desativar (virar de lado 90°) o objeto como custo. Isso é indicado por um marcador com “↷” nele. Habilidades ↷ só podem ser ativadas se o objeto estiver carregado (virado na vertical)."
          },
          {
            "type": "p",
            "text": "Habilidades $ são habilidades ativadas que têm um custo que não inclui um ↷. Elas são indicadas por um marcador com “$” nele. Essas habilidades podem ser ativadas desde que o custo possa ser pago, mesmo se o objeto estiver desativado (virado de lado)."
          }
        ]
      },
      {
        "title": "Habilidades Estáticas",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Habilidades estáticas são habilidades que são sempre verdadeiras. Habilidades estáticas não usam a pilha."
          }
        ]
      },
      {
        "title": "Habilidades Engatilhadas",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Habilidades engatilhadas são habilidades que são colocadas na pilha quando uma condição ou conjunto de condições é atendido. Habilidades engatilhadas são indicadas pelas palavras “quando”, “sempre que” e “no/na/ao”, ou expressões temporais como “cada vez”, “a cada duas vezes” ou “a primeira vez”."
          },
          {
            "type": "p",
            "text": "Quando as condições de uma habilidade engatilhada são atendidas, ela é colocada na pilha na próxima vez em que qualquer jogador receberia prioridade. Se múltiplas habilidades engatilhadas forem engatilhadas ao mesmo tempo, quaisquer habilidades controladas pelo jogo (como habilidades engatilhadas em monstros) são colocadas na pilha primeiro, em uma ordem decidida pelo jogador ativo. Quaisquer habilidades controladas por jogadores são colocadas na pilha em seguida. Isso acontece na ordem dos turnos, começando pelo jogador ativo. Se um único jogador controlar múltiplas habilidades engatilhadas que são engatilhadas ao mesmo tempo, ele escolhe a ordem em que essas habilidades são colocadas na pilha."
          },
          {
            "type": "p",
            "text": "Algumas habilidades engatilhadas possuem números circulados. Isso indica que essas habilidades são engatilhadas sempre que qualquer rolagem resolver como aquele número circulado, independentemente do contexto em que aquela rolagem foi feita. Outras habilidades engatilhadas sem números circulados têm condições mais específicas; por exemplo, elas podem ser engatilhadas apenas em rolagens de ataque de 5, em vez de qualquer rolagem de 5."
          }
        ]
      },
      {
        "title": "Habilidades de Loot",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Qualquer habilidade escrita em uma carta de loot é uma habilidade de loot, a menos que seja uma habilidade engatilhada, habilidade ativada ou habilidade estática. Habilidades de loot são executadas quando o loot resolve."
          }
        ]
      },
      {
        "title": "Habilidades de Palavra-Chave",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas habilidades são representadas por uma palavra-chave. Essas palavras-chave carregam significados específicos e podem se enquadrar em qualquer uma das categorias de habilidade."
          },
          {
            "type": "p",
            "text": "**Eterno**: Eterno é uma habilidade estática que significa “Este objeto não pode ser destruído nem colocado no descarte.” Eterno só funciona em objetos em jogo."
          },
          {
            "type": "p",
            "text": "**Acessório (Trinket)**: Acessório (Trinket) é uma habilidade engatilhada que aparece em cartas de loot e significa “Quando este loot resolver, ele se torna um item. Ganhe-o.” Acessório (Trinket) só funciona enquanto estiver na pilha. Salvo especificação em contrário, todo o resto do texto de efeito em um acessório (trinket) só funciona enquanto estiver em jogo."
          },
          {
            "type": "p",
            "text": "**Emboscada**: Emboscada é uma habilidade engatilhada que aparece em cartas de loot e significa “Quando este loot resolver, escolha um espaço de monstro. Isto se torna um monstro naquele espaço. O jogador ativo deve fazer um ataque adicional contra ele neste turno.” Emboscada só funciona enquanto estiver na pilha. Salvo especificação em contrário, todo o resto do texto de efeito em uma emboscada só funciona enquanto estiver em jogo."
          },
          {
            "type": "p",
            "text": "**Guppy**: Guppy é uma habilidade estática. Não tem nenhuma função além de ser um marcador para outras cartas procurarem."
          },
          {
            "type": "p",
            "text": "**Maldição**: Maldição representa duas habilidades engatilhadas. A primeira é “Quando isto entrar em jogo, torna-se uma maldição. O jogador ativo escolhe um jogador. Aquele jogador ganha isto.” A segunda é “Quando você morrer, coloque isto no descarte.”"
          },
          {
            "type": "p",
            "text": "**Indomável**: Indomável representa duas habilidades estáticas. Aparece em cartas de monstro. A primeira é “Se isto fosse ser colocado em um espaço de monstro, em vez disso expanda os espaços de monstro em 1 e coloque isto naquele espaço.” A segunda é “Isto não pode ser coberto.”"
          },
          {
            "type": "p",
            "text": "**Role-**: Habilidades de rolagem são indicadas pelo texto “role-”. Habilidades de rolagem criam uma rolagem de dado e uma habilidade engatilhada que verifica o resultado da rolagem de dado criada pela habilidade de rolagem. Habilidades de rolagem são colocadas na pilha depois que a habilidade que as criou resolve. A habilidade engatilhada é sempre colocada na pilha depois que a rolagem é feita."
          },
          {
            "type": "p",
            "text": "**Equipe (Team Up)**: Equipe (Team Up) é uma habilidade engatilhada que significa “Após cada rolagem de ataque que o jogador ativo fizer contra isto, cada outro jogador escolhido faz uma rolagem de ataque contra isto na ordem dos turnos.” Salvo especificação em contrário, essa habilidade engatilhada dura até o final daquele ataque."
          },
          {
            "type": "p",
            "text": "**Familiar**: Familiar representa uma habilidade estática que significa “Este item pode ser atacado.”"
          }
        ]
      }
    ]
  },
  {
    "id": "effects",
    "title": "Efeitos",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Um efeito é algo que acontece devido a um loot ou habilidade. Quando um loot ou habilidade resolve, ele pode criar mais efeitos."
          }
        ]
      },
      {
        "title": "Efeitos Contínuos",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Efeitos contínuos alteram as características de algo, seja indefinidamente ou até um ponto final."
          },
          {
            "type": "p",
            "text": "Algumas habilidades engatilhadas ou habilidades ativadas podem criar um efeito contínuo. Estes duram até o ponto final indicado pela habilidade. Por exemplo, “Itens que você controla ganham eterno até o final do turno” cria um efeito contínuo que dura até o final do turno atual. Se nenhum ponto final for especificado, o efeito contínuo durará indefinidamente."
          },
          {
            "type": "p",
            "text": "Algumas habilidades estáticas criam um efeito contínuo. Um efeito contínuo criado dessa maneira permanece até que a carta com a habilidade estática deixe sua zona do jogo apropriada. Por exemplo, o monstro Stoney tem uma habilidade estática que diz “Monstros têm +1 🎲.” O efeito contínuo criado por aquela habilidade só se aplicaria enquanto ele estivesse em jogo."
          }
        ]
      },
      {
        "title": "Efeitos de Substituição",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Efeitos de substituição são um tipo especial de efeito contínuo. Esses efeitos modificam como as coisas funcionam e normalmente usam a palavra “em vez disso” ou “prevenir”."
          },
          {
            "type": "p",
            "text": "Efeitos que dizem “pular” são efeitos de substituição. Eles substituem um evento indicado por nada."
          },
          {
            "type": "p",
            "text": "Efeitos que começam com “isto entra em jogo” são efeitos de substituição."
          },
          {
            "type": "p",
            "text": "Efeitos que começam com “conforme/ao” (“as”) são efeitos de substituição."
          },
          {
            "type": "p",
            "text": "Um efeito de substituição que começa com “isto entra em jogo” ou “conforme/ao” substituirá o evento indicado por qualquer coisa que seja especificada **além de** (em vez de no lugar de) o próprio evento original. Por exemplo, se um item com a habilidade “Isto entra em jogo desativado” fosse entrar em jogo, aquele item entrando em jogo normalmente é substituído por aquele item entrando em jogo desativado. Se uma habilidade começasse com ‘Ao iniciar seu turno, role-”, o início do seu turno seria substituído pelo início do seu turno **mais** uma rolagem de dado."
          },
          {
            "type": "p",
            "text": "Efeitos de substituição não são um tipo de habilidade por si só, mas (como qualquer efeito) são o resultado de uma habilidade. Por exemplo, a habilidade estática “Se você fosse ganhar qualquer número de ¢, ganhe essa quantidade +1¢ em vez disso.” cria um efeito de substituição. Isso significa que efeitos de substituição **não** usam a pilha."
          },
          {
            "type": "p",
            "text": "Efeitos de substituição acontecem apenas uma vez por evento. Eles não se aplicarão continuamente ao mesmo evento."
          },
          {
            "type": "p",
            "text": "Se dois efeitos de substituição substituírem o mesmo evento, o jogador afetado pelo efeito de substituição (por exemplo, o jogador ativo se for parte de um turno ou fase que está sendo substituída, o jogador ganhando ¢, loot ou tesouro se for isso que está sendo substituído, etc.) escolhe a ordem em que eles se aplicam. Na maioria das vezes, ambos ainda ocorrerão. Existem algumas situações em que dois efeitos de substituição são mutuamente exclusivos. Nessas situações, o que for aplicado primeiro mudará o evento para um estado no qual o outro efeito de substituição não será mais aplicado."
          }
        ]
      }
    ]
  },
  {
    "id": "specific_mechanics",
    "title": "Mecânicas Específicas",
    "sections": [
      {
        "title": "Ativar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Jogadores **ativam** habilidades ↷ e $ para colocá-las na pilha. Para ativar uma habilidade ↷, o objeto com aquela habilidade é **desativado** (virado de lado 90°). Para ativar uma habilidade $, o custo especificado é pago."
          }
        ]
      },
      {
        "title": "E vs Então",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Se uma habilidade usar a palavra **‘e’** para ligar duas coisas, isso significa que a segunda parte depende da primeira parte. Por exemplo, se uma habilidade dissesse ‘Descarte uma carta de loot e faça loot 2.’, você só faria loot 2 se tivesse conseguido descartar uma carta de loot. O mesmo não é verdade se a palavra **‘então’** for usada. Se a habilidade fosse redigida em vez disso como ‘Descarte uma carta de loot, então faça loot 2.’, o jogador ainda faria loot 2 mesmo se não tivesse conseguido descartar uma carta de loot. Um ponto final (ex.: Descarte uma carta de loot. Faça loot 2.) funcionaria da mesma maneira que ‘então’, com o loot 2 não se importando com o que veio antes dele."
          },
          {
            "type": "p",
            "text": "Lembre-se também de que dois-pontos no texto de efeito, exceto quando esse texto é usado como indicador para uma habilidade de rolagem, indicam custos. O custo teria que ser pago para que o que vem depois dos dois-pontos tenha efeito."
          }
        ]
      },
      {
        "title": "Itens e Salas Atacáveis",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Normalmente, ataques são feitos contra monstros. Alguns outros objetos, por exemplo itens ou salas, podem ter habilidades que permitem que sejam atacados, no entanto. Essas cartas terão blocos de atributos detalhando seus atributos de vida, evasão e ataque para quaisquer ataques feitos contra elas. Enquanto estiverem em jogo, os jogadores podem escolher esses objetos atacáveis como alvo ao declarar um ataque. Todas as regras sobre quando um jogador pode declarar um ataque ainda se aplicam. Uma vez que o ataque tenha começado, ele prosseguirá exatamente da mesma forma como se o alvo fosse um monstro (veja **Atacando**)."
          },
          {
            "type": "p",
            "text": "Se um objeto atacável for morto durante o ataque, ele é destruído (veja **Destruir e Matar**). Quaisquer recompensas, se indicadas em uma caixa de recompensa na carta, irão para o jogador ativo quando aquele objeto morrer ou for destruído (mesmo se aquele objeto for destruído fora de um ataque)."
          },
          {
            "type": "p",
            "text": "É importante notar que um item ou sala que pode ser atacado não é um **monstro**. Isso significa que eles não podem ser escolhidos como alvo por nenhuma habilidade ou efeito que escolha especificamente um ‘monstro’ como alvo."
          }
        ]
      },
      {
        "title": "Atacando Outros Jogadores",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas habilidades podem permitir que você ataque outros jogadores – ou até mesmo permitir que outros jogadores ataquem você! Essas habilidades especificarão qual será a evasão do jogador escolhido como alvo para o ataque. Se uma habilidade permitir que você ataque outros jogadores, você pode escolher um jogador como alvo ao declarar um ataque. Todas as regras sobre quando você pode declarar um ataque ainda se aplicam. Uma vez que o ataque tenha começado, ele prosseguirá exatamente da mesma forma como se o alvo fosse um monstro (veja **Atacando**)."
          },
          {
            "type": "p",
            "text": "Se múltiplos efeitos permitindo que você ataque outros jogadores existirem ao mesmo tempo e especificarem que os jogadores têm um atributo de evasão diferente, o efeito que foi criado mais recentemente tem precedência."
          }
        ]
      },
      {
        "title": "Cancelar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Cancelar** é uma ação feita em coisas na pilha. Se algo for cancelado, é removido da pilha antes de poder resolver e, portanto, não tem efeito. Se uma **morte** for cancelada, o objeto que teria morrido cura até ter pelo menos 1 HP♥, salvo especificação em contrário."
          }
        ]
      },
      {
        "title": "Copiando",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Existem algumas habilidades no jogo que podem **copiar** algo, por exemplo um objeto em jogo (mais frequentemente um item), um loot ou carta de loot, ou apenas uma habilidade."
          }
        ]
      },
      {
        "title": "Copiando um objeto em jogo",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Quando um item se torna uma cópia de outro item, ele tanto copia todas as qualidades copiáveis da carta em questão quanto perde todas as suas qualidades anteriores, pela duração especificada. Qualidades copiáveis são:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Quaisquer habilidades que a carta possua"
              },
              {
                "text": "O nome da carta"
              },
              {
                "text": "Um bloco de atributos, se a carta possuir um"
              },
              {
                "text": "Um ícone de alma👻, se a carta possuir um"
              }
            ]
          },
          {
            "type": "p",
            "text": "Qualquer coisa que esteja ligada a uma instância específica de um item não é copiada, no entanto. É fácil pensar nisso como qualquer coisa que o item não teria tido quando você o obteve pela primeira vez. Por exemplo:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Marcadores"
              },
              {
                "text": "Se o item está carregado ou desativado"
              },
              {
                "text": "Dano sofrido (se a carta tiver um bloco de atributos)"
              }
            ]
          },
          {
            "type": "p",
            "text": "Além disso:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Se a carta que está sendo copiada tinha uma face traseira, ela não é copiada."
              },
              {
                "text": "Se um item inicial for copiado, a cópia não possui a qualidade de item inicial."
              }
            ]
          },
          {
            "type": "p",
            "text": "Os princípios acima também se aplicariam a outros tipos de objetos em jogo. Por exemplo, um monstro se tornando uma cópia de outro monstro."
          }
        ]
      },
      {
        "title": "Copiando um loot",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Quando uma habilidade instrui você a copiar um **loot sendo jogado**, você cria uma cópia daquele loot na pilha. Quando aquela cópia resolver, sua habilidade de loot terá efeito da mesma forma como se tivesse sido colocada na pilha pela carta de loot sendo jogada."
          },
          {
            "type": "p",
            "text": "Uma cópia de um loot só pode existir na pilha. Se você for instruído a colocar uma cópia de um loot em um deck ou zona de descarte, nada acontece."
          },
          {
            "type": "p",
            "text": "Copiar um loot não copia nenhum alvo do original, nem a escolha de habilidade naquele loot, caso haja uma. Quaisquer alvos e escolhas na cópia serão decididos quando ela for colocada na pilha. Se houve um custo para colocar o loot na pilha, ele não é pago novamente se aquele loot for copiado."
          }
        ]
      },
      {
        "title": "Copiando uma carta de loot",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "**Cartas de loot** também podem ser copiadas por algumas habilidades, e há uma diferença entre isso e quando um **loot** é copiado (lembre-se, **cartas de loot** existem na sua mão e então se tornam **loot** assim que são jogadas e colocadas na pilha)."
          },
          {
            "type": "p",
            "text": "A habilidade em questão provavelmente selecionará uma carta de loot e então permitirá que você jogue uma cópia daquela carta de loot, seja imediatamente ou dentro de uma janela de tempo definida. A carta de loot selecionada existe em uma zona de espera temporária até o ponto final daquela janela de tempo. Ela deixará de existir quando for jogada e entrar na pilha, ou quando a janela de tempo tiver decorrido."
          },
          {
            "type": "p",
            "text": "Em contraste com copiar um loot, a cópia da carta de loot ainda precisa ser jogada. Isso significa que você precisaria de uma jogada de loot (ou de uma habilidade que permita jogar um loot) para fazê-lo, salvo especificação em contrário. Isso também significa que, se você copiar uma carta de loot que tenha um custo associado a ser jogada, você teria que pagar esse custo para jogar a cópia da carta de loot."
          }
        ]
      },
      {
        "title": "Copiando uma habilidade",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas habilidades também permitem que você copie outra habilidade. Quando uma habilidade é copiada, essa habilidade é simplesmente colocada na pilha. É a habilidade em si que é copiada, e nenhum custo associado à ativação daquela habilidade precisaria ser pago, salvo especificação em contrário. A habilidade em si deve ser copiada por completo, porém."
          },
          {
            "type": "p",
            "text": "Se uma habilidade de loot copiasse uma habilidade em um item que exigisse que o item se autodestruísse, a habilidade simplesmente falharia (fizzle), pois um loot não pode ser destruído."
          },
          {
            "type": "p",
            "text": "Se uma habilidade de loot copiasse uma habilidade em um item que transformaria aquele item em uma cópia de outro item, nada acontecerá, a menos que a habilidade declare especificamente que o loot se torna um item. Caso contrário, a carta de loot será movida para o descarte assim que terminar de resolver, exatamente como normal, nunca tendo entrado em jogo."
          }
        ]
      },
      {
        "title": "Marcadores",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas habilidades podem instruir você a colocar **marcadores** em uma carta. Marcadores podem ser representados por qualquer coisa que você quiser (fichas, moedas, dados, etc.) e são simplesmente sinalizadores que você coloca em certas cartas. Marcadores não têm efeito inerente em nenhuma carta em que sejam colocados, a menos que tal efeito seja definido por uma habilidade, mas pode muito bem haver uma habilidade que entre em efeito quando uma carta atingir um certo número deles. Eles também podem servir como custo de ativação para habilidades $."
          },
          {
            "type": "p",
            "text": "A maioria das habilidades que usam marcadores refere-se a marcadores genéricos. Se uma carta disser para adicionar um **marcador**, sem qualquer especificação adicional, isso significa adicionar um marcador genérico. Existem várias habilidades que também adicionam marcadores nomeados específicos às cartas, no entanto. Marcadores nomeados ainda contam como **marcadores** para quaisquer habilidades que se refiram a eles. Por exemplo, se uma carta tiver 5 marcadores genéricos e 1 marcador nomeado, uma habilidade que entra em efeito quando a carta tem 6 marcadores ainda entraria em efeito, e se uma habilidade disser para ‘remover um marcador’ sem especificação adicional, então tanto um marcador genérico quanto um nomeado pode ser removido. Frequentemente, outras habilidades farão com que marcadores nomeados específicos apliquem efeitos a uma carta em que sejam colocados, ou os marcadores nomeados serão usados como sinalizadores com os quais outras habilidades interagirão. Assim como marcadores genéricos, marcadores nomeados não têm efeito inato – apenas aqueles que lhes são dados de outro lugar."
          },
          {
            "type": "p",
            "text": "Quaisquer marcadores colocados em um objeto ou carta estão ligados àquele objeto ou carta. Se um objeto com marcadores for dado a outro jogador, ou roubado por um, ele mantém esses marcadores. Se um objeto com marcadores for copiado (veja **Copiando**), a cópia do objeto não manterá esses marcadores, pois é um objeto diferente do original. Alguns itens começam com um certo número de marcadores já neles. Se um desses itens for copiado, então a cópia começará com aquele número de marcadores nela, pois a habilidade que dá ao objeto aqueles marcadores iniciais é copiada. Marcadores estão ligados ao próprio objeto, não a um lado específico dele, e portanto se um objeto com marcadores for virado, ele mantém quaisquer marcadores que possua."
          },
          {
            "type": "p",
            "text": "Marcadores colocados em um **jogador** estão ligados àquele jogador específico e não serão removidos mesmo se o **personagem** dele mudar. Marcadores colocados no **personagem** de um jogador, no entanto, estão ligados especificamente ao personagem, **não ao jogador**, e seriam removidos caso o personagem mudasse."
          },
          {
            "type": "p",
            "text": "Quaisquer marcadores em um objeto são removidos quando ele sai de jogo, salvo especificação em contrário. Lembre-se: se uma carta ficar **coberta em um espaço**, considera-se que ela saiu de jogo."
          }
        ]
      },
      {
        "title": "Marcadores Especiais",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Existem alguns tipos especiais de marcadores em Four Souls que conferem uma habilidade à carta em que são colocados sem que essa habilidade precise ter sido definida por outra habilidade em outro lugar."
          }
        ]
      },
      {
        "title": "Marcadores ♥",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Marcadores ♥ são um tipo especial de marcador. Se um marcador ♥ for colocado em um item ou personagem, ele dá àquele item ou personagem a habilidade “Você tem +1♥.” Um objeto pode ter mais de um marcador ♥ ao mesmo tempo. Se um objeto perder posteriormente um marcador ♥, ele também perde a habilidade que aquele marcador ♥ estava lhe dando."
          }
        ]
      },
      {
        "title": "Marcadores ⚔",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Marcadores ⚔ são um tipo especial de marcador. Se um marcador ⚔ for colocado em um item ou personagem, ele dá àquele item ou personagem a habilidade “Você tem +1⚔.” Se um marcador ⚔ for colocado em um monstro, ele dá àquele monstro a habilidade “Isto tem +1⚔.” Um objeto pode ter mais de um marcador ⚔ ao mesmo tempo. Se um objeto perder posteriormente um marcador ⚔, ele também perde a habilidade que aquele marcador ⚔ estava lhe dando."
          }
        ]
      },
      {
        "title": "Marcadores Eterno",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Marcadores Eterno são um tipo especial de marcador. Se um marcador eterno for colocado em um objeto, ele dá àquele objeto a habilidade de palavra-chave **Eterno**. Se um objeto perder posteriormente um marcador Eterno, ele também perde a habilidade que aquele marcador Eterno estava lhe dando."
          }
        ]
      },
      {
        "title": "Dano",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Dano é um valor aplicado a um objeto com um atributo de HP♥. Dano faz com que um objeto perca essa quantidade de HP♥. Dano é marcado em um objeto quando qualquer dano na pilha resolve. Para os fins desta seção, um jogador é considerado um objeto com HP♥ igual ao que está em sua carta de personagem."
          },
          {
            "type": "p",
            "text": "Objetos não podem ficar abaixo de 0 HP♥. Se um objeto com atributo de HP♥ tiver 0 HP♥ em qualquer momento, sua morte é colocada na **pilha** na próxima vez em que qualquer jogador receberia prioridade. Um objeto com 0 HP♥ ainda pode sofrer dano, mas esse dano não será marcado no objeto e não o fará ficar abaixo de 0."
          },
          {
            "type": "p",
            "text": "Para **causar dano** a um objeto, essa quantidade de dano é colocada na pilha tendo aquele objeto como alvo. Quando esse dano resolve, essa quantidade de dano é marcada no objeto (se ele tiver mais de 0 HP♥). A fonte do dano é o objeto com a habilidade que causa o dano, ou o controlador desse mesmo objeto. A fonte do dano só é considerada como tendo **causado dano** quando o dano resolve, não simplesmente quando é colocado na pilha."
          },
          {
            "type": "p",
            "text": "Um objeto é considerado como tendo **sofrido dano** sempre que dano na pilha tendo-o como alvo resolve. Se uma habilidade ou efeito disser que um jogador ou objeto **sofre dano** (ex.: “Cada vez que um jogador rola um 1, isto sofre 1 de dano.”), essa quantidade de dano é colocada na pilha tendo aquele objeto como alvo. Quando esse dano resolve, essa quantidade de dano é marcada no objeto (se ele tiver mais de 0 HP♥). A fonte do dano neste caso é o jogo. Se nenhum objeto for especificado, há um **‘você’** implícito no início da habilidade (ex.: “**Sofra 1 de dano**” significa “**Você sofre 1 de dano**”)."
          },
          {
            "type": "p",
            "text": "Qualquer dano marcado em um jogador está ligado ao próprio jogador e não à sua carta de personagem. Se aquele jogador trocasse de carta de personagem, ele reteria qualquer dano marcado que tinha antes da troca. Da mesma forma, se um jogador virar sua carta de personagem, ele retém qualquer dano marcado nele."
          },
          {
            "type": "p",
            "text": "Você não pode causar ou sofrer 0 de dano. Se você errar uma rolagem de ataque contra um monstro que tem um atributo de ataque de 0, ou se uma habilidade disser para causar ou sofrer 0 de dano, nenhum dano é colocado na pilha e nada acontece."
          },
          {
            "type": "p",
            "text": "Se o HP♥ máximo de um objeto for reduzido, caso ele tenha qualquer dano marcado, uma quantidade igual de dano também é removida. Isso não é considerado cura. Por exemplo, se um jogador tem 2 de HP♥ máximo e 1 de dano marcado (e, portanto, atualmente 1 HP♥ restante), 1 de dano é removido se o HP♥ máximo dele for reduzido para 1 HP♥. Isso significa que ele ainda ficaria com 1 HP♥. Se, para os fins deste exemplo, considerarmos cada ponto de HP♥ máximo como um ‘contêiner de coração’ que pode individualmente ter um dano marcado nele e ficar vazio, é o contêiner de coração vazio que é perdido quando o HP♥ máximo é reduzido."
          },
          {
            "type": "p",
            "text": "Se um objeto que tem dano marcado nele deixar de ter um atributo de HP♥ por qualquer motivo, esse dano é removido."
          }
        ]
      },
      {
        "title": "Desativar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Desativar** é uma ação feita em objetos. Para desativar um objeto, ele é alterado para um estado desativado (virado de lado 90°)."
          }
        ]
      },
      {
        "title": "Destruir e Matar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Destruir/Matar** é uma ação feita em objetos em jogo. **Destruir** é mais comumente usado em itens, almas e salas, enquanto **matar** é mais comumente usado em monstros e jogadores."
          },
          {
            "type": "p",
            "text": "Para **destruir/matar**, o objeto sendo destruído/morto tem seu HP♥ definido para 0, se tiver um atributo de HP♥. Se ele não for movido para o descarte por ter 0 HP♥, ele é movido para o descarte. Personagens e objetos eternos não são movidos para o descarte se forem destruídos ou mortos."
          },
          {
            "type": "p",
            "text": "**Morrer** é uma ação relacionada. Significa que o jogo **destrói/mata** um objeto especificado em jogo. Um objeto que é destruído/morto **morre**."
          }
        ]
      },
      {
        "title": "Descartar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Descartar** é uma ação feita em cartas de loot na mão. Para descartar, você move o número especificado de cartas de loot da sua mão para o descarte de loot."
          }
        ]
      },
      {
        "title": "Dobrando ¢",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Se uma habilidade instruir você a dobrar o número de ¢ que um jogador tem, aquele jogador ganha x¢, onde x é o número de ¢ que ele tem."
          }
        ]
      },
      {
        "title": "Cada",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Habilidades que afetam todos os jogadores ou objetos de um certo tipo usam a terminologia de ‘cada’ – ex.: “Cada jogador faz loot 1.” ou “Rerole cada item que você controla.” Algumas habilidades também podem especificar um grupo mais específico, por exemplo “Cada jogador vivo” ou “Cada item não-eterno”."
          },
          {
            "type": "p",
            "text": "Quando uma habilidade instrui cada jogador a fazer algo, por exemplo “Cada jogador faz loot 1.”, os jogadores executariam o efeito na ordem dos turnos, começando pelo jogador ativo."
          },
          {
            "type": "p",
            "text": "Se uma habilidade escolher como alvo múltiplos objetos controlados por um único jogador, por exemplo “Rerole cada item que você controla”, o jogador que controla os objetos escolhe a ordem em que os objetos são afetados."
          },
          {
            "type": "p",
            "text": "Se uma habilidade escolher como alvo cada item em jogo, por exemplo “Rerole cada item em jogo”, os itens da loja são rerolados por último, depois que cada jogador rerola cada um de seus itens na ordem dos turnos, começando pelo jogador ativo."
          },
          {
            "type": "p",
            "text": "Se uma habilidade disser que “Cada jogador morre” ou “Cada jogador sofre x de dano”, os jogadores ainda morrerão ou sofrerão dano na ordem dos turnos. Isso significa que as mortes e instâncias de dano são na verdade adicionadas à pilha em ordem inversa neste caso, para que então resolvam na ordem dos turnos."
          },
          {
            "type": "p",
            "text": "Quando uma habilidade diz que algo acontece com cada monstro, por exemplo “Cada monstro sofre 1 de dano”, é o jogador que controla aquela habilidade quem escolhe a ordem. Se a habilidade for controlada pelo jogo, será o jogador ativo quem escolhe."
          },
          {
            "type": "p",
            "text": "Se uma habilidade disser “Cada jogador e cada monstro morre”, os monstros morreriam primeiro, seguidos pelos jogadores. A ordenação das mortes de monstros e jogadores seria decidida como acima."
          }
        ]
      },
      {
        "title": "Expandir Espaços",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Expandir** é uma ação feita em espaços da loja, espaços de monstro ou espaços de sala. Esta é uma ação que o jogo executa. Para expandir espaços, o número de espaços do tipo de espaço especificado é aumentado pelo número especificado."
          }
        ]
      },
      {
        "title": "Falhar (Fizzle)",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Falhar (Fizzle)** é quando um loot, habilidade ou rolagem de dado é cancelado pelo jogo devido a algum aspecto do estado do jogo ser inválido. Por exemplo, aquele loot ou habilidade pode ter perdido todos os seus alvos (ex.: o item que está escolhendo como alvo é destruído antes de resolver), ou seus alvos podem ter se tornado inválidos (ex.: a habilidade diz ‘Escolha um item desativado’, mas o item escolhido foi recarregado no momento em que a habilidade resolve). Quaisquer rolagens de ataque não resolvidas e dano de combate falham (fizzle) quando um ataque é cancelado."
          }
        ]
      },
      {
        "title": "Virar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Virar é uma ação que tem dois significados."
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Se um jogador for instruído a **virar um objeto**, como um item, isso significa virá-lo para sua face traseira, caso possua uma.",
                "sub": [
                  {
                    "type": "ul",
                    "items": [
                      {
                        "text": "Se um objeto não tiver uma face traseira, então ele não pode ser virado."
                      },
                      {
                        "text": "Um objeto ainda é o mesmo objeto se for virado."
                      },
                      {
                        "text": "Apenas características na face visível se aplicam."
                      }
                    ]
                  }
                ]
              },
              {
                "text": "Se um jogador for instruído a **virar uma rolagem de dado**, isso significa mudar o resultado de uma rolagem padrão de D6 para **7 menos o resultado atual**. Em um D6 padrão, você pode fisicamente virar o dado para a face oposta para conseguir isso."
              }
            ]
          }
        ]
      },
      {
        "title": "Ganhar e Dar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Ganhar** e **dar** são mecanicamente diferentes. Isso significa que se uma habilidade verificar cada vez que você **ganha** um item, por exemplo, ela só será engatilhada quando você **ganhar** aquele item, **não** se ele lhe for dado. **Roubar** e **trocar** ambos se enquadram no guarda-chuva de **dar** e, portanto, contam como dar em vez de ganhar para os fins de quaisquer habilidades que interajam com um ou outro."
          },
          {
            "type": "p",
            "text": "**Ganhar** é uma ação usada em muitos contextos:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Para **ganhar ¢**, você move o número especificado de ¢ da reserva de ¢ do jogo para a sua própria reserva de ¢."
              },
              {
                "text": "Para **ganhar tesouro**, você move o número especificado de cartas do topo do Deck de Tesouro para em jogo sob seu controle."
              },
              {
                "text": "Para **ganhar um objeto em jogo** (ex.: um item ou alma), você o move para sob seu controle.",
                "sub": [
                  {
                    "type": "ul",
                    "items": [
                      {
                        "text": "Quando um objeto (muito provavelmente um monstro) com uma caixa de recompensa e ícone de alma👻 morre ou é destruído, o jogador ativo o ganha como uma alma, salvo especificação em contrário (veja **Morte de Monstro**)."
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "type": "p",
            "text": "**Dar** (e, portanto, **roubar** e **trocar**) é uma ação que pode ser feita com muitas coisas:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Objetos em jogo."
              },
              {
                "text": "Cartas de loot na mão."
              },
              {
                "text": "¢ em uma reserva de ¢."
              }
            ]
          },
          {
            "type": "p",
            "text": "Os exemplos a seguir referem-se ao Jogador A e ao Jogador B. Ao lidar com itens, o lugar de qualquer um dos jogadores também pode ser ocupado pela loja."
          },
          {
            "type": "p",
            "text": "Para **dar**:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "O Jogador A move um objeto do seu controle para o controle do Jogador B."
              },
              {
                "text": "O Jogador A move uma carta de loot da sua mão para a mão do Jogador B."
              },
              {
                "text": "O Jogador A move um número especificado de ¢ da sua reserva de ¢ para a reserva de ¢ do Jogador B."
              }
            ]
          },
          {
            "type": "p",
            "text": "Para **roubar**:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "O Jogador B **dá** um objeto à escolha do Jogador A para o Jogador A."
              },
              {
                "text": "O Jogador B **dá** uma carta de loot à escolha do Jogador A para o Jogador A."
              },
              {
                "text": "O Jogador B **dá** um número especificado de ¢ para o Jogador A."
              }
            ]
          },
          {
            "type": "p",
            "text": "Para **trocar**:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "O Jogador A e o Jogador B **dão** simultaneamente um objeto que controlam um ao outro."
              },
              {
                "text": "O Jogador A e o Jogador B **dão** simultaneamente uma carta de loot um ao outro."
              }
            ]
          },
          {
            "type": "p",
            "text": "Observe que tanto roubar quanto trocar envolvem **dar** e, portanto, contarão como **dar** para quaisquer habilidades que procurem por isso."
          }
        ]
      },
      {
        "title": "Curar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Curar** é uma ação que pode ser feita em objetos com um atributo de HP♥. Um objeto pode ser curado em uma quantidade especificada ou até o HP♥ máximo. Um objeto não pode ser curado além do seu HP♥ máximo."
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Para curar uma quantidade especificada de HP♥, essa quantidade de dano é removida do objeto curado."
              },
              {
                "text": "Para curar até o HP♥ máximo, todo o dano é removido do objeto curado."
              }
            ]
          }
        ]
      },
      {
        "title": "Se você fizer isso",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Se uma habilidade usar a expressão ‘Se você fizer isso’, isso significa que a parte anterior da habilidade deve ter efeito para que a próxima parte tenha efeito. Por exemplo, se um item dissesse ‘Destrua isto. Se você fizer isso, ganhe 25¢.’, você só ganharia os 25¢ se o item tivesse podido ser destruído por sua própria habilidade."
          }
        ]
      },
      {
        "title": "Níveis",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Alguns objetos usam **níveis** para determinar quais habilidades possuem em qualquer dado momento. Você usa **marcadores de nível** (que funcionam exatamente como qualquer outro marcador nomeado específico (veja **Marcadores**)) para acompanhar o nível de um objeto."
          },
          {
            "type": "p",
            "text": "Se um objeto subir de nível, você coloca um **marcador de nível** naquele objeto. Se um objeto **descer de nível**, você remove um **marcador de nível** daquele objeto, se possível."
          },
          {
            "type": "p",
            "text": "Objetos que usam níveis terão marcadores que informam quais habilidades o objeto possui em um determinado nível. Por exemplo, com Bum-bo!, o jogador que controla o item receberia +2 em sua primeira rolagem de ataque a cada turno quando houver 1 ou mais marcadores de nível nele. Quando o item atingir 10 ou mais marcadores de nível, ele então recebe +1 de dano **além de** +2 em sua primeira rolagem de ataque (já que 10+ marcadores ainda é 1+ marcadores!). Se ele conseguir levar o item a 25+ marcadores, ele então recebe também o efeito da habilidade final."
          }
        ]
      },
      {
        "title": "Loot",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Loot** é uma ação feita no Deck de Loot. Para fazer loot, você move o número especificado de cartas de loot do topo do Deck de Loot para sua mão."
          }
        ]
      },
      {
        "title": "Perder",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Perder** é uma ação feita em ¢ na sua reserva de ¢. Para perder um certo número de ¢, você move essa quantidade de ¢ da sua reserva de ¢ para a reserva de ¢ do jogo. Se você não tiver o número especificado de ¢, você apenas perde o máximo de ¢ possível."
          }
        ]
      },
      {
        "title": "Anotar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas habilidades podem pedir para você **anotar** algo, como um número. Quando você é instruído a **anotar** algo, você acompanha isso como preferir (ex.: pode escrever, acompanhar mentalmente, usar marcadores de uma maneira que ajude a lembrar – o que for), seja indefinidamente ou até um ponto final especificado. Algo que foi anotado também pode ser apagado por uma habilidade, significando que não está mais anotado."
          },
          {
            "type": "p",
            "text": "Anotar é usado para acompanhar algo relevante para o funcionamento de uma carta. Por exemplo, uma habilidade pode ser engatilhada quando um certo número de coisas estiver anotado, ou pode verificar e interagir com algo que foi anotado (ex.: uma habilidade que causa dano a um jogador se ele rolar um número que foi anotado)."
          },
          {
            "type": "p",
            "text": "Qualquer coisa que seja anotada está ligada ao objeto que fez com que fosse anotada, salvo especificação em contrário. Por exemplo, se dois itens fizessem você anotar números e o número 6 fosse anotado pelo Item A, uma habilidade que verificasse se um 6 foi anotado pelo Item B não constataria que foi (a menos que um 6 também tivesse sido anotado separadamente pelo Item B). Se um objeto for destruído ou de outra forma colocado no descarte, qualquer coisa anotada por ele é apagada."
          }
        ]
      },
      {
        "title": "Pagar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Pagar** é uma ação que tem dois significados. Como regra geral, você não pode pagar o que não tem."
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Para pagar ¢:",
                "sub": [
                  {
                    "type": "ul",
                    "items": [
                      {
                        "text": "Mova essa quantidade de ¢ da sua reserva de ¢ para a reserva de ¢ especificada. Se nenhuma reserva de ¢ for especificada, então ela é movida para a reserva de ¢ do jogo."
                      },
                      {
                        "text": "Se você não tiver ¢ suficientes para pagar, não pode pagar."
                      }
                    ]
                  }
                ]
              },
              {
                "text": "Para pagar HP♥:",
                "sub": [
                  {
                    "type": "ul",
                    "items": [
                      {
                        "text": "Você perde essa quantidade de HP♥."
                      },
                      {
                        "text": "Se você não tiver HP♥ suficiente para pagar, não pode pagar."
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "title": "Jogar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Jogar** é uma ação feita em cartas de loot. Jogar significa mover uma carta de loot de uma zona para a pilha. O jogador que jogou a carta de loot a controla."
          },
          {
            "type": "p",
            "text": "Por padrão, um jogador joga cartas de loot de sua mão. No entanto, habilidades e efeitos podem permitir que um jogador jogue uma carta de loot de outra zona."
          }
        ]
      },
      {
        "title": "Prevenir",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Prevenir** é uma ação feita em morte ou dano."
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Se uma habilidade ou efeito instruir você a **prevenir dano**, esse dano é removido da pilha."
              },
              {
                "text": "Se uma habilidade ou efeito instruir você a **prevenir morte**, essa morte é removida da pilha e o objeto que teria morrido cura até ter pelo menos 1 HP♥, a menos que aquela habilidade ou efeito especifique quanto HP♥ é curado em vez disso."
              }
            ]
          }
        ]
      },
      {
        "title": "Recarregar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Recarregar** é uma ação feita em objetos. Para recarregar um objeto, ele é alterado para um estado carregado (virado na vertical)."
          }
        ]
      },
      {
        "title": "Rerolar",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "**Rerolar** é uma ação que tem dois significados."
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Para rerolar uma **rolagem de dado**, um jogador simplesmente rola aquele dado novamente. Observe que rerolar uma rolagem de dado modificará o resultado da rolagem existente em vez de criar uma segunda rolagem separada."
              },
              {
                "text": "Para rerolar um **item**, você o destrói e, se fizer isso, o jogador que controlava aquele item ganha +1 tesouro. Se o item era controlado pela loja (ou seja, era um item da loja), nenhum jogador ganha tesouro. Em vez disso, a loja ‘ganha o tesouro’ e você coloca a carta do topo do Deck de Tesouro no espaço da loja em que o item destruído estava."
              }
            ]
          }
        ]
      },
      {
        "title": "Votação",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Algumas habilidades envolvem **votação**. Uma habilidade que envolve um **voto** primeiro especificará quem participa da votação, por exemplo “cada jogador” ou “cada jogador vivo”. Cada jogador envolvido na votação então dará seu voto, escolhendo uma opção conforme especificado pela habilidade (ex.: escolher um item em jogo, um jogador, entre opções especificadas como direita ou esquerda, etc.). Os jogadores votam na ordem dos turnos, começando pelo jogador que controla a habilidade. Se nenhum jogador controlar a habilidade, a votação começará com o jogador ativo. Uma vez que um jogador tenha dado seu voto, ele não pode mudá-lo."
          }
        ]
      }
    ]
  },
  {
    "id": "turn_structure",
    "title": "Estrutura do Turno",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Cada turno é dividido em três fases: a Fase Inicial, a Fase de Ação e a Fase Final. Os jogadores realizam turnos em sentido horário e, portanto, ao final da Fase Final de um jogador, o turno é passado para o jogador à sua esquerda."
          }
        ]
      },
      {
        "title": "A Fase Inicial",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              {
                "text": "**A Etapa de Recarga**. O jogador ativo **recarrega** (vira na vertical) os objetos que controla. Quaisquer objetos controlados pelo jogo (com exceção dos itens da loja) também **recarregam**."
              },
              {
                "text": "Habilidades que são engatilhadas no início do turno são engatilhadas, então a prioridade passa entre todos os jogadores."
              },
              {
                "text": "**A Etapa de Loot**. O jogador ativo faz loot 1. Ao final desta etapa, a prioridade passa entre todos os jogadores e então a fase de ação começa."
              }
            ]
          }
        ]
      },
      {
        "title": "A Fase de Ação",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Quando a fase de ação começa, o jogador ativo recebe uma **jogada de loot** que dura até o final do turno. Durante a fase de ação, enquanto não houver nada na pilha (ou seja, não estiver em resposta a nada), o jogador ativo tem prioridade por padrão e pode escolher:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Declarar um ataque"
              },
              {
                "text": "Declarar uma compra"
              },
              {
                "text": "Encerrar o turno"
              }
            ]
          },
          {
            "type": "p",
            "text": "Por padrão, o jogador ativo pode fazer no máximo um ataque e uma compra a cada turno. Os jogadores podem fazer quantas ou tão poucas das ações acima quanto desejarem em qualquer turno."
          },
          {
            "type": "p",
            "text": "Enquanto tiver prioridade, o jogador ativo também pode ativar quaisquer habilidades ativadas que controle, ou jogar uma carta de loot seja usando sua **jogada de loot** do turno ou usando uma habilidade que lhe permita jogar uma carta de loot, como a habilidade ↷ da maioria das cartas de personagem. A prioridade passará se ele ativar uma habilidade ou jogar uma carta de loot, bem como depois de declarar que está atacando, comprando ou encerrando o turno."
          },
          {
            "type": "p",
            "text": "Quando um jogador declara que está encerrando o turno, depois que a prioridade tiver passado, a **fase final** começa."
          }
        ]
      },
      {
        "title": "A Fase Final",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              {
                "text": "Habilidades que são engatilhadas no final do turno são engatilhadas, então a prioridade passa entre todos os jogadores."
              },
              {
                "text": "Se o jogador ativo tiver mais cartas de loot em sua mão do que seu **tamanho máximo de mão** (10 por padrão), ele descarta cartas de loot até ficar com tantas cartas em sua mão quanto seu tamanho máximo de mão."
              },
              {
                "text": "Se estiver jogando com o Deck de Salas, e se um monstro morreu durante o turno, o jogador ativo pode colocar uma sala no descarte."
              },
              {
                "text": "O turno termina e é passado para o próximo jogador. Todos os objetos com atributo de HP♥ curam até o HP♥ máximo, incluindo quaisquer jogadores mortos, e habilidades e efeitos que duram até o final do turno terminam."
              }
            ]
          },
          {
            "type": "p",
            "text": "Um efeito ou habilidade que encerra o turno força o **início da fase final**, mas não impedirá que nada do listado acima aconteça. Um efeito ou habilidade que encerra o turno não remove nada da **pilha**."
          }
        ]
      },
      {
        "title": "Rodada",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Uma rodada dura do início do turno de um jogador até o início do próximo turno dele, com cada outro jogador tendo realizado um turno nesse intervalo. Para cada jogador e quaisquer objetos que ele controle, uma rodada é definida em relação ao seu próprio turno. Para o jogo e quaisquer objetos controlados pelo jogo (não controlados por nenhum jogador), uma rodada é definida em relação ao turno do jogador inicial."
          },
          {
            "type": "p",
            "text": "Quaisquer turnos extras adicionados por habilidades ou recompensas não afetam o ponto de início ou fim de uma rodada. Da mesma forma, turnos pulados não têm efeito na duração de uma rodada – aquele jogador ainda é considerado como tendo tido seu turno quando se trata de acompanhar uma rodada, mesmo que na prática não tenha chegado a jogar o turno."
          }
        ]
      }
    ]
  },
  {
    "id": "attacking",
    "title": "Atacando",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "O jogador ativo pode declarar um ataque durante sua fase de ação enquanto a pilha estiver vazia."
          },
          {
            "type": "p",
            "text": "Quando um jogador declara um ataque, antes de escolher o que atacar, a prioridade passa. Assim que a prioridade tiver passado, aquele jogador pode então escolher atacar um monstro em um espaço de monstro, ou a carta do topo do Deck de Monstros."
          },
          {
            "type": "p",
            "text": "Habilidades podem ser engatilhadas por declarações de ataque ou interagir de outra forma com elas. Algumas habilidades são engatilhadas ou interagem com a própria declaração de ataque, antes que um alvo seja escolhido. Outras são engatilhadas ou interagem com declarações de ataque contra um alvo específico e, portanto, depois que um alvo foi escolhido. Se uma habilidade procura por um ataque sendo declarado contra um **monstro** especificamente, ela não será engatilhada nem interagirá com um ataque declarado contra o **Deck de Monstros**, mesmo que a carta do topo se torne um monstro assim que revelada e colocada em um espaço. Se uma carta tiver uma habilidade que é engatilhada ou interage com um ataque sendo declarado contra ela (ex.: “Quando um ataque é declarado contra isto”), aquela habilidade será engatilhada ou terá efeito tanto se a carta já estiver em jogo em um espaço quanto se for revelada como a carta do topo quando o Deck de Monstros é atacado."
          },
          {
            "type": "p",
            "text": "Por padrão, o jogador ativo pode atacar uma vez por turno. Efeitos e habilidades podem modificar o número de ataques que o jogador ativo pode fazer. Matar um monstro fora de um ataque (ex.: com uma habilidade ou carta de loot) não conta como um jogador fazendo um ataque."
          },
          {
            "type": "p",
            "text": "Se você atacar a carta do topo do Deck de Monstros, você a coloca no topo de um espaço de monstro, cobrindo o monstro que está nele. Quaisquer monstros que sejam cobertos não estão mais em jogo. Se a carta colocada no espaço de monstro for um evento, suas habilidades são engatilhadas ao entrar em jogo e ela é colocada no descarte quando elas tiverem resolvido. Se um jogador atacar o topo do deck e for um monstro que não pode ser atacado, ele coloca aquele monstro em um espaço de monstro e cancela o ataque. Se a carta revelada for uma carta com bloco de atributos, mas tiver uma habilidade que especifica que ela não pode ser atacada, o ataque é cancelado."
          },
          {
            "type": "p",
            "text": "Em alguns casos, outros objetos (como jogadores, itens ou salas) podem ser atacados. Se for esse o caso, o jogador ativo pode escolher atacá-los em vez de um monstro ou o topo do Deck de Monstros quando declarar um ataque."
          },
          {
            "type": "p",
            "text": "Cada **ataque** consiste em múltiplas **rolagens de ataque**. Uma vez que um ataque tenha começado, o jogador atacante rola repetidamente um D6 contra seu alvo escolhido, mais comumente um monstro. Uma vez que você começou um ataque, está comprometido até a morte! O ataque só terminará quando o jogador atacante ou o alvo do ataque morrer, ou se o atacante ou o objeto atacado tiver 0 HP♥ antes que uma rolagem de ataque fosse feita. Os jogadores podem usar o D8 para acompanhar o HP♥ do monstro que estão atacando."
          },
          {
            "type": "p",
            "text": "Rolagens de dado feitas como parte de um ataque são chamadas de **rolagens de ataque**. Dano causado como resultado de uma rolagem de ataque é chamado de **dano de combate**. Se o resultado da rolagem de ataque for igual ou maior que a evasão do alvo, o jogador atacante acerta e causa **dano de combate** igual ao seu ataque ao alvo (essa quantidade de dano de combate é colocada na pilha, direcionada ao alvo). Se o resultado da rolagem de ataque for menor que a evasão do alvo, o jogador atacante erra e **dano de combate** igual ao ataque do alvo é colocado na pilha, direcionado ao jogador atacante (o alvo causa essa quantidade de dano de combate ao jogador atacante). O dano é causado ao alvo apropriado quando isso então resolve e sai da pilha. Se esse dano reduzir o jogador atacante ou o objeto atacado a 0 HP♥, a morte dele é colocada na pilha. Um ataque termina quando o jogador ou o alvo morre, ou se o jogador atacante ou o objeto atacado tiver 0 HP♥ antes que a próxima rolagem de ataque fosse feita. Um ataque também pode terminar sendo cancelado. Isso pode acontecer diretamente por uma habilidade ou efeito, ou por meio de uma habilidade ou efeito movendo o turno para a fase final."
          },
          {
            "type": "p",
            "text": "Quando um ataque termina devido à morte de um jogador ou monstro (ou um ataque sendo cancelado), quaisquer rolagens de ataque não resolvidas e dano de combate são removidos da **pilha**. Isso significa que você poderia, por exemplo, responder a uma rolagem de ataque que erraria se resolvesse e jogar uma bomba, matando um monstro com apenas 1 HP♥ restante antes que ele matasse você. Da mesma forma, porém, tenha cuidado – outro jogador pode responder à sua rolagem de dado, que acertaria se resolvesse, para matar você e encerrar o ataque antes que você possa matar o monstro, privando-o de sua recompensa!"
          },
          {
            "type": "p",
            "text": "Em alguns casos, jogadores podem ser instruídos a fazer rolagens de ataque por uma habilidade mesmo quando não são o jogador atacante. Como eles não são o jogador atacante, o ataque não terminará se eles morrerem. Jogadores mortos não podem fazer rolagens de ataque, no entanto, mesmo se não forem o jogador atacante. Como de costume, o ataque termina se o jogador atacante morrer e, portanto, nenhuma rolagem de ataque adicional seria feita por nenhum jogador."
          },
          {
            "type": "p",
            "text": "Em alguns casos raros, um jogador e um monstro podem sofrer dano letal exatamente ao mesmo tempo. Nesses casos, a morte do monstro resolveria primeiro, seguida pela do jogador."
          }
        ]
      }
    ]
  },
  {
    "id": "purchasing",
    "title": "Compras",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "O jogador ativo pode declarar uma compra durante sua fase de ação enquanto a pilha estiver vazia. Isso significa que um jogador não poderia fazer uma compra durante um ataque, ou enquanto sua morte está na pilha, por exemplo."
          },
          {
            "type": "p",
            "text": "Quando um jogador declara uma compra, antes de escolher o que comprar, a prioridade passa. Os jogadores podem então escolher comprar um item da loja em um espaço da loja, ou a carta do topo do Deck de Tesouro. Habilidades podem ser engatilhadas ou interagir de outra forma com declarações de compra, seja antes ou depois que um alvo seja escolhido, exatamente da mesma maneira que declarações de ataque."
          },
          {
            "type": "p",
            "text": "Neste ponto, o custo do que está sendo comprado é determinado. Por padrão, custa 10¢ comprar tanto um item da loja quanto o topo do Deck de Tesouro. Se um jogador não puder pagar o custo neste ponto, a compra termina e ele falha em comprar um item. Se ele puder pagar o custo, ele ganha o controle do que quer que tenha escolhido comprar."
          },
          {
            "type": "p",
            "text": "Por padrão, o jogador ativo pode comprar uma vez por turno. Efeitos e habilidades podem modificar o número de compras que o jogador ativo pode fazer."
          }
        ]
      }
    ]
  },
  {
    "id": "refilling_slots",
    "title": "Reabastecendo Espaços",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Cada espaço da loja, espaço de monstro e espaço de sala (se você estiver jogando com o Deck de Salas) deve ter pelo menos uma carta nele em todos os momentos. Sempre que um espaço fica vazio, ele é reabastecido com a carta do topo de seu respectivo deck. Isso normalmente acontece na próxima vez em que qualquer jogador ganharia prioridade. Quando um espaço de monstro ficou vazio devido à morte de um monstro, o espaço será reabastecido depois que todas as etapas da morte do monstro tiverem ocorrido e depois que quaisquer habilidades engatilhadas que foram engatilhadas pela morte daquele monstro tiverem resolvido (veja **Morte de Monstro**)."
          },
          {
            "type": "p",
            "text": "Ao reabastecer um espaço de monstro, é possível encontrar múltiplos eventos seguidos. O jogador ativo continuará resolvendo-os até que um monstro acabe no espaço."
          },
          {
            "type": "p",
            "text": "O jogador ativo reabastecerá quaisquer espaços e resolverá quaisquer eventos que forem colocados em espaços de monstro mesmo que esteja morto."
          },
          {
            "type": "p",
            "text": "Existem várias habilidades que podem fazer você expandir o número de um determinado tipo de espaço durante o jogo. Quaisquer novos espaços adicionados dessa maneira são tratados exatamente da mesma forma que qualquer outro, e também devem ser reabastecidos quando vazios."
          }
        ]
      }
    ]
  },
  {
    "id": "death",
    "title": "Morte",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Se um jogador ou monstro tiver 0 HP♥ em qualquer momento, sua morte é colocada na **pilha** na próxima vez em que qualquer jogador receberia prioridade. Se não conseguir **prevenir** ou **cancelar** essa morte até o momento em que ela **resolve**, seguem-se as etapas para morte de jogador ou morte de monstro abaixo."
          },
          {
            "type": "p",
            "text": "O acima também é verdade para quaisquer outros objetos (ex.: itens ou salas atacáveis) que possuam um atributo de HP♥. Nesses casos, siga a série de etapas para **Morte de Monstro** abaixo, substituindo a palavra ‘monstro’ pelo tipo de objeto relevante. Por exemplo, habilidades engatilhadas que são engatilhadas quando um **‘monstro’** morre não seriam engatilhadas, pois não foi um **‘monstro’** que morreu."
          },
          {
            "type": "p",
            "text": "Objetos eternos não podem morrer. Se um objeto Eterno tiver 0 HP♥, o jogo não tentará colocar sua morte na pilha."
          }
        ]
      },
      {
        "title": "Morte de Monstro",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Quando um monstro morre, a ordem das etapas a seguir é a seguinte:"
          },
          {
            "type": "ol",
            "items": [
              {
                "text": "Ele é movido de seu espaço de monstro para uma zona de espera temporária."
              },
              {
                "text": "Habilidades que são engatilhadas quando um monstro morre, mas não após ganhar recompensas, são engatilhadas aqui."
              },
              {
                "text": "O jogador ativo ganha quaisquer recompensas do monstro."
              },
              {
                "text": "Habilidades que são engatilhadas quando um monstro morre, após ganhar recompensas, são engatilhadas aqui."
              },
              {
                "text": "Se o monstro tiver um ícone de alma👻, ele se torna uma alma e o jogador ativo o ganha."
              },
              {
                "text": "Caso contrário, ele é movido para o descarte."
              },
              {
                "text": "Reabasteça os espaços de monstro, se aplicável."
              }
            ]
          },
          {
            "type": "p",
            "text": "A prioridade passará se quaisquer habilidades engatilhadas forem adicionadas à pilha, como de costume, mas fora isso nenhuma das etapas acima usa a pilha – elas simplesmente acontecem imediatamente assim que a etapa anterior é concluída."
          },
          {
            "type": "p",
            "text": "Se um monstro que não pode ser colocado no descarte (ex.: devido a uma habilidade que ele possui) for morto, ele será em vez disso simplesmente colocado de volta no espaço de monstro em que estava durante a etapa 6 acima."
          },
          {
            "type": "p",
            "text": "Quando um objeto atacável que não é um monstro morre, as etapas a seguir são as mesmas acima, mas com ‘monstro’ sendo substituído pelo tipo de objeto em questão."
          }
        ]
      },
      {
        "title": "Morte de Jogador",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Morrer consiste em 4 etapas. Isso difere se o jogador que está morrendo for o jogador ativo."
          },
          {
            "type": "p",
            "text": "Quando um jogador ativo morre, quaisquer declarações de compra, ataque ou encerramento que ele fizer param, quaisquer ataques em que ele esteja são cancelados, e ele passa para as etapas de morte. Habilidades que são engatilhadas quando um jogador morre especificarão se são engatilhadas antes ou depois que a penalidade de morte for paga, onde for relevante. Em quaisquer outros casos, se não for especificado, habilidades que são engatilhadas quando um jogador morre serão engatilhadas antes da etapa de penalidade de morte."
          },
          {
            "type": "p",
            "text": "**Etapa de Penalidade de Morte:**"
          },
          {
            "type": "p",
            "text": "Para executar a **penalidade de morte**, o jogador que morreu:"
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Escolhe um item não-eterno que controla (seu **item de penalidade de morte**) e o destrói"
              },
              {
                "text": "Descarta uma carta de loot"
              },
              {
                "text": "Perde 1¢"
              },
              {
                "text": "Desativa cada objeto que controla com uma habilidade ↷."
              }
            ]
          },
          {
            "type": "p",
            "text": "Se um jogador não-ativo estiver passando pelas etapas de morte, ele para após esta etapa. Se for um jogador ativo, ele segue para a próxima etapa."
          },
          {
            "type": "p",
            "text": "**Etapa de Limpeza:**"
          },
          {
            "type": "p",
            "text": "Esta etapa não termina até que tudo o que está atualmente na pilha resolva. Quaisquer espaços vazios também devem ser reabastecidos."
          },
          {
            "type": "p",
            "text": "**Etapa Final:**"
          },
          {
            "type": "p",
            "text": "O turno é definido para a **fase final**. A fase final em si é então executada normalmente."
          },
          {
            "type": "p",
            "text": "Um jogador só pode morrer uma vez por turno. Jogadores mortos não podem ser curados por habilidades ou efeitos. Todos os jogadores, incluindo jogadores mortos, curam até o máximo ao final de cada turno. Se um jogador morreu no turno de outro jogador, ele curaria e ficaria vivo novamente quando o turno passasse para o próximo jogador. Isso significa que um jogador pode morrer múltiplas vezes, uma vez por turno, antes de voltar a ter um turno próprio."
          }
        ]
      }
    ]
  },
  {
    "id": "bartering",
    "title": "Barganha",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Four Souls é um jogo social, e os jogadores são encorajados a negociar ¢ e favores uns com os outros durante o jogo. Qualquer número de ¢ pode ser negociado por quase qualquer favor, mas ambos os jogadores envolvidos sempre têm que concordar com o acordo. Jogadores não podem negociar itens ou cartas de loot. A barganha não usa a pilha."
          },
          {
            "type": "p",
            "text": "Por exemplo, o Jogador 2 poderia se oferecer para rerolar a rolagem de dado do Jogador 1, usando uma de suas cartas de loot, se o Jogador 1 lhe der 4¢. A intenção por trás de uma troca proposta nem sempre precisa ser nobre, no entanto! Por exemplo, como alternativa ao acima, o Jogador 2 poderia ameaçar rerolar a rolagem de dado do Jogador 1 se o Jogador 1 **não** lhe der 4¢, em uma situação na qual o Jogador 1 não gostaria de ter que rerolar."
          },
          {
            "type": "p",
            "text": "Você não precisa cumprir suas promessas, mas fique avisado: se você voltar atrás na sua palavra, perderá a confiança dos outros e potencialmente se tornará um alvo!"
          }
        ]
      }
    ]
  },
  {
    "id": "dice_rolls",
    "title": "Rolagens de Dado",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "**A Anatomia de uma Rolagem de Dado**"
          },
          {
            "type": "p",
            "text": "Você frequentemente precisará rolar um dado, seja ao fazer rolagens de ataque ou quando instruído por várias habilidades e cartas de loot. Todas as rolagens usam um D6. Uma rolagem de dado nunca pode ir acima de 6 ou abaixo de 1. Se você tentar adicionar 1 a uma rolagem de 6, ela simplesmente permanece 6. Se você tentar subtrair 1 de uma rolagem de 1, ela simplesmente permanece 1."
          },
          {
            "type": "p",
            "text": "Rolagens de dado agem de uma maneira única na pilha, o que é detalhado abaixo:"
          },
          {
            "type": "ol",
            "items": [
              {
                "text": "Primeiro, quando um jogador é instruído a rolar um dado, ele o rola antes de colocá-lo na pilha. Se aquele jogador for instruído a rolar mais de um dado, eles são rolados neste momento."
              },
              {
                "text": "Depois que é colocado na pilha, habilidades que são engatilhadas por um dado sendo rolado são engatilhadas."
              },
              {
                "text": "Enquanto estiver na pilha, habilidades e loot podem modificar a rolagem."
              },
              {
                "text": "Depois que todos os jogadores passarem a prioridade, a rolagem tentará resolver. Quaisquer habilidades que são engatilhadas quando um jogador rolaria um número são engatilhadas aqui. Se aquela habilidade mudar o resultado da rolagem, retorne à etapa 3."
              },
              {
                "text": "Conforme a rolagem resolve, quaisquer efeitos contínuos que modificam rolagens de dado mudam o resultado da rolagem. Neste ponto, a rolagem está resolvida e nada pode ser feito a ela. Quaisquer habilidades que são engatilhadas quando um jogador rola um número são engatilhadas."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "priority",
    "title": "Prioridade",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Prioridade determina qual jogador pode agir em qualquer dado momento. Isso significa que os jogadores podem potencialmente responder a eventos que estão ocorrendo no jogo, e uns aos outros, mesmo quando não é o seu turno."
          },
          {
            "type": "p",
            "text": "Quando as regras dizem que a prioridade passa, a prioridade é primeiro dada ao jogador ativo e então passada entre todos os outros jogadores na ordem dos turnos. Quando um jogador coloca um loot, habilidade ou rolagem na pilha, a prioridade passa, começando por aquele jogador, e então novamente prosseguindo na ordem dos turnos."
          },
          {
            "type": "p",
            "text": "Enquanto um jogador tem prioridade, ele pode realizar quantas (ou tão poucas!) ações (ex.: ativar um item ou jogar uma carta de loot) quanto quiser antes de passar a prioridade para o próximo jogador para que ele tenha a chance de responder."
          },
          {
            "type": "p",
            "text": "Quando um jogador tem prioridade, ele pode ativar habilidades ou jogar cartas de loot. Além disso, o jogador ativo pode declarar uma compra, declarar um ataque ou encerrar o turno se tiver prioridade, não houver nada na pilha e estiver na **fase de ação**."
          },
          {
            "type": "p",
            "text": "É somente quando cada jogador passa a prioridade em sucessão (ou seja, ninguém quer fazer mais nada) que o jogo progride: o que quer que esteja no topo da **pilha** resolve (seu efeito é executado), ou o jogo avança para a próxima etapa ou fase."
          },
          {
            "type": "p",
            "text": "Nota: Existem momentos em que ninguém tem prioridade, por exemplo antes da **Etapa de Recarga** no início do turno de um jogador, ou após a etapa 1 da **fase final**. Os jogadores não podem jogar loot ou habilidades durante esses momentos."
          },
          {
            "type": "p",
            "text": "Na maioria das vezes não é necessário acompanhar a prioridade religiosamente. É apenas em situações mais complexas, por exemplo quando múltiplos jogadores querem responder à mesma coisa ao mesmo tempo, que você pode precisar dar mais atenção a isso."
          }
        ]
      }
    ]
  },
  {
    "id": "the_stack",
    "title": "A Pilha",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Loot, habilidades e rolagens não afetam o jogo imediatamente. Em vez disso, eles são colocados em uma área de espera chamada **a pilha. A pilha** é um conceito importante que determina a ordem dos efeitos e permite que os jogadores reajam uns aos outros e ao jogo."
          },
          {
            "type": "p",
            "text": "**A pilha** é uma zona para onde loot, habilidades, rolagens de dado e outras coisas vão para **resolver**. **Resolver** significa que a coisa na pilha sai da pilha e seu efeito é executado pelo jogador ou jogadores instruídos a fazê-lo."
          },
          {
            "type": "p",
            "text": "Cada coisa adicionada à pilha é adicionada ao topo. Isso significa que a pilha **resolve de cima para baixo**, ou seja, em ordem de **último a entrar, primeiro a sair**. Isso significa que coisas na pilha resolverão na ordem inversa em que foram adicionadas a ela."
          },
          {
            "type": "p",
            "text": "Um loot ou habilidade **resolve** quando cada jogador passa a **prioridade** em sucessão a partir do jogador que colocou aquele loot ou habilidade na pilha, sem que esse próprio jogador também coloque mais nada na pilha (ou seja, ninguém pode/quer responder com mais nada, veja **Prioridade**). A prioridade passa cada vez que algo resolve. Isso significa que os jogadores podem adicionar novas coisas à **pilha** conforme coisas saem dela, ou seja, tudo na pilha não precisa resolver de uma só vez. No entanto, nenhuma coisa individual pode ser interrompida enquanto está resolvendo."
          },
          {
            "type": "p",
            "text": "Se a pilha estiver vazia quando todos os jogadores passarem a prioridade, o jogo progride para a próxima etapa ou fase do turno conforme apropriado. A **fase de ação** de um jogador é uma exceção a isso: o jogo só avançará para a **fase final** quando o jogador ativo decidir encerrar seu turno, ou uma habilidade encerrar o turno."
          },
          {
            "type": "p",
            "text": "A pilha pode parecer complicada à primeira vista, mas na verdade é bastante intuitiva e deve ficar muito mais clara quando você começar a jogar o jogo. Pode ser útil pensar na pilha como uma pilha física real de cartas. Conforme coisas são adicionadas a ela, você empilha as ‘cartas’ umas sobre as outras. Quando as coisas começam a resolver e sair da pilha, para descobrir o que acontece a seguir, você pega a carta do topo da pilha e faz o que ela diz. Cada vez que você tira algo, os jogadores têm a chance de colocar mais cartas. Isso continua até que a pilha esteja vazia e ninguém queira jogar mais nenhuma carta."
          },
          {
            "type": "p",
            "text": "O Jogador 1 teve The Relic engatilhado. Em resposta, o Jogador 2 tentou usar Sleight of Hand para colocar uma carta ruim no topo, mas o Jogador 1 jogou Butter Bean em Sleight of Hand. Eles resolvem na ordem inversa: Butter Bean cancela a habilidade de Sleight of Hand, então o Jogador 1 faz loot de The Relic."
          },
          {
            "type": "p",
            "text": "Alvos de habilidades são escolhidos quando elas são colocadas na pilha, e não na resolução. Se o alvo não for mais válido no momento em que aquela habilidade resolver, ela simplesmente falhará (fizzle) (não terá efeito). Da mesma forma, se uma habilidade disser ‘escolha um-’, você escolhe uma das opções (indicadas com um símbolo •) quando a habilidade é colocada na pilha, e não na resolução. Um jogador não poderia escolher uma certa opção e depois mudar de ideia mais tarde."
          },
          {
            "type": "p",
            "text": "Se uma habilidade for removida da pilha, ela não resolve. Se um loot sendo jogado for removido da pilha por uma habilidade, ele não resolve e é movido para qualquer zona determinada pela habilidade. Se um loot ou habilidade for **cancelado**, então ele é removido da pilha sem resolver. Cartas de loot removidas da pilha dessa maneira vão para o descarte de loot."
          }
        ]
      }
    ]
  },
  {
    "id": "winning_the_game",
    "title": "Vencendo o Jogo",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Por padrão, um jogador precisa controlar um valor de almas de 4 para vencer. Vencer dessa maneira não usa a pilha e é verificado entre as coisas que resolvem na pilha. Efeitos podem modificar o valor de almas necessário para vencer."
          },
          {
            "type": "p",
            "text": "Se um jogador vencer, cada outro jogador perde. Se mais de um jogador vencer ao mesmo tempo, o jogo termina em empate entre esses jogadores. Um jogador vencer ou o jogo terminar em empate encerra o jogo."
          },
          {
            "type": "p",
            "text": "Uma habilidade pode fazer com que um jogador vença o jogo. Ele vence depois que aquela habilidade resolve."
          }
        ]
      }
    ]
  },
  {
    "id": "solitaire_co_op_mode",
    "title": "Modo Solitário / Cooperativo",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Para preparar o jogo, você seleciona aleatoriamente dois personagens do deck de personagens junto com seus itens iniciais. Você então compra duas mãos separadas de três cartas de loot e 3¢, uma para cada um desses personagens. Não misture as mãos, mas você pode deixar as cartas de loot viradas para cima. Prepare os decks de monstros, loot e tesouro normalmente. Coloque duas cartas de tesouro e duas cartas de monstro viradas para cima ao lado de seus respectivos decks normalmente. Coloque o D8 em uma área facilmente visível com o lado 8 para cima."
          },
          {
            "type": "p",
            "text": "Você joga com ambos os personagens, e a partida prossegue normalmente, jogando um personagem de cada vez. Você joga um personagem, depois o segundo personagem na mesma ordem durante todo o jogo. Quando os turnos de ambos os personagens terminarem, o D8 diminui em um. Se um personagem morrer durante seu turno, o d8 também diminui em um. Você não pode trocar ¢ entre personagens no modo solitário. Todas as outras regras para mortes de personagens, efeitos, respostas e jogabilidade permanecem inalteradas."
          },
          {
            "type": "p",
            "text": "O objetivo é coletar quatro almas entre os dois personagens antes que o d8 chegue a zero. Se conseguir, você vence. Se não conseguir, você perde."
          }
        ]
      },
      {
        "title": "Preparação",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "A preparação é majoritariamente normal (veja **Preparação**). Se você estiver jogando solitário, ainda distribui duas cartas de personagem durante a preparação."
          },
          {
            "type": "p",
            "text": "Ao final da preparação, você coloca o D8 com o lado oito virado para cima. Este é o **contador de tempo (timer)**."
          },
          {
            "type": "p",
            "text": "Você não joga com nenhuma **alma bônus** no modo solitário ou cooperativo, portanto não coloque nenhuma durante a preparação."
          }
        ]
      },
      {
        "title": "Jogando o Jogo",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Ao jogar o modo solitário, uma pessoa controla ambos os personagens. No cooperativo, cada personagem é controlado por uma pessoa diferente. Para fins de habilidades e escolha de alvos, cada personagem é considerado um **jogador** separado, mesmo que ambos sejam controlados pela mesma pessoa!"
          },
          {
            "type": "p",
            "text": "Assim que você tiver decidido o personagem inicial, o jogo prossegue normalmente. No solitário, cada personagem realiza turnos exatamente como se fossem controlados por mais de uma pessoa. A ordem dos turnos dos personagens permanecerá a mesma por toda a partida."
          },
          {
            "type": "p",
            "text": "Ao final de cada **rodada**, quando os turnos de ambos os personagens terminarem, o contador de tempo diminui em um. O contador de tempo também diminui em um cada vez que um personagem morre durante seu turno. O objetivo é alcançar quatro almas entre os dois personagens antes que o contador de tempo chegue a zero! Se o contador de tempo chegar a zero, você perde."
          },
          {
            "type": "p",
            "text": "Alcançar quatro almas é o objetivo para a dificuldade **normal**. Se você quiser mais desafio, pode tentar jogar na dificuldade **difícil** ou **ultra difícil**, alcançando 6 ou 8 almas, respectivamente. Outra maneira de aumentar a dificuldade é limitar o número de almas que cada personagem pode controlar, por exemplo, a um máximo de 4 no **difícil** ou **ultra difícil**, significando que as almas obtidas precisam ser distribuídas entre os dois personagens."
          }
        ]
      },
      {
        "title": "Outras Regras",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Cada personagem tem uma reserva de ¢ e uma mão separadas, mesmo que sejam controlados pela mesma pessoa. Nem a reserva de ¢ nem a mão de cada personagem devem ser misturadas, mas você pode jogar com as cartas de loot em cada mão viradas para cima. Isso também significa que você não pode trocar ¢ entre personagens no modo solitário ou cooperativo."
          },
          {
            "type": "p",
            "text": "Quando quaisquer almas são ganhas, cada personagem é considerado um jogador separado, mesmo que controlado pela mesma pessoa, como acima. Isso significa que cada personagem acabará com suas próprias almas, que não devem ser misturadas. Não há limite para o número de almas que cada um pode controlar."
          },
          {
            "type": "p",
            "text": "Após a etapa 3 da fase final (quando o jogador ativo pode escolher colocar uma sala no descarte se um monstro morreu durante o turno), se a carta do topo de um espaço de sala não tiver mudado por uma rodada inteira, coloque aquela sala no descarte."
          },
          {
            "type": "p",
            "text": "Cartas com o ícone de 3+ jogadores devem ser removidas. Se você se deparar com uma carta com esse ícone enquanto joga, simplesmente coloque-a de lado e substitua-a por outra carta do mesmo tipo."
          },
          {
            "type": "p",
            "text": "Todas as outras regras permanecem inalteradas em relação à jogabilidade competitiva padrão."
          }
        ]
      }
    ]
  },
  {
    "id": "four_souls_challenges",
    "title": "Desafios de Four Souls",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Vários **Desafios de Four Souls** podem ser encontrados e baixados no site da Maestro Media (maestromedia.com). Os **Desafios de Four Souls** representam maneiras novas e envolventes de jogar no modo Solitário e Cooperativo, usando suas cartas existentes. Eles frequentemente também possuem uma variante competitiva!"
          },
          {
            "type": "p",
            "text": "Cada desafio terá seu próprio conjunto específico de regras, mas também há algumas novas regras que se aplicam a todos os desafios."
          }
        ]
      },
      {
        "title": "Espaço de Chefe Final",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "**Espaços de chefe final** são um novo tipo especial de espaço que existe separadamente dos espaços de monstro regulares."
          },
          {
            "type": "p",
            "text": "Um monstro em um espaço de chefe final não pode ser coberto e também não pode sair do espaço por nenhum motivo a menos que seja morto, salvo especificação em contrário."
          },
          {
            "type": "p",
            "text": "Um monstro em um espaço de chefe final ainda é considerado um **monstro**, exatamente como se estivesse em um espaço de monstro, e pode ser escolhido como alvo por quaisquer habilidades ou loot que escolham monstros como alvo. Um monstro em um espaço de chefe final também é considerado um **chefe final**."
          },
          {
            "type": "p",
            "text": "Ao declarar um ataque, o jogador ativo pode escolher declarar um ataque contra um monstro em um espaço de chefe final."
          },
          {
            "type": "p",
            "text": "Um monstro em espaços de chefe final possui **armadura de chefe**. Isso significa que se um monstro em um espaço de chefe final fosse morto diretamente por uma habilidade (em vez de sofrer dano), ou se fosse sofrer uma única instância de mais de 3 de dano não-combate, em vez disso ele sofre 3 de dano."
          },
          {
            "type": "p",
            "text": "Se um monstro em um espaço de chefe final for derrotado, ele morre normalmente. O desafio em questão dirá o que acontece a seguir – frequentemente significará que você venceu o desafio!"
          }
        ]
      },
      {
        "title": "Espaços de Lacaio",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "**Espaços de lacaio** são um novo tipo especial de espaço que existe separadamente dos espaços de monstro regulares."
          },
          {
            "type": "p",
            "text": "Um monstro em um espaço de lacaio não pode sair daquele espaço por nenhum motivo a menos que seja morto, salvo especificação em contrário."
          },
          {
            "type": "p",
            "text": "Monstros em um espaço de lacaio ainda são considerados **monstros**, exatamente como se estivessem em um espaço de monstro, e podem ser escolhidos como alvo por quaisquer habilidades ou loot que escolham monstros como alvo. Um monstro em um espaço de lacaio também é considerado um **lacaio**."
          },
          {
            "type": "p",
            "text": "Ao declarar um ataque, o jogador ativo pode escolher declarar um ataque contra um monstro em um espaço de lacaio."
          },
          {
            "type": "p",
            "text": "Se você for instruído a colocar um monstro em um espaço de lacaio, você expande os espaços de lacaio em 1 e coloca aquele monstro naquele novo espaço de lacaio, salvo especificação em contrário. Você só pode colocar uma carta em um espaço de lacaio quando especificamente instruído a fazê-lo."
          },
          {
            "type": "p",
            "text": "Se um monstro em um espaço de lacaio for derrotado, ele morre normalmente. Espaços de lacaio são temporários, no entanto, e portanto não são reabastecidos quando ficam vazios."
          },
          {
            "type": "p",
            "text": "Se um **evento** for colocado em um espaço de lacaio, suas habilidades são engatilhadas e ele é colocado no descarte quando elas tiverem resolvido, exatamente da mesma forma como se tivesse sido colocado em um espaço de monstro."
          }
        ]
      },
      {
        "title": "O Contador de Tempo",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Ao jogar um desafio, o contador de tempo só diminui ao **final de cada rodada**, ou quando você for instruído de outra forma. Ele **não** diminui cada vez que um personagem morre, como acontece no jogo solitário/cooperativo regular (a menos que o desafio em questão diga que sim!)."
          }
        ]
      },
      {
        "title": "Vencendo um Desafio",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "O objetivo de um desafio estará listado, e o desafio só é vencido quando esse objetivo é cumprido. Se qualquer outra habilidade escolhesse um jogador como vencedor ou encerrasse o jogo de outra forma, você simplesmente continua jogando até que o objetivo seja alcançado ou o desafio seja perdido."
          }
        ]
      }
    ]
  },
  {
    "id": "deck_ratios",
    "title": "Proporções de Deck",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "**The Binding of Isaac: Four Souls** pode ser jogado usando todas as cartas que você possui. Alternativamente, porém, você pode montar e jogar com decks menores de 100 cartas para cada um dos decks de Tesouro, Loot e Monstros. Isso permitirá que os decks sejam menos difíceis de manusear durante a partida, além de garantir que o equilíbrio de cada deck seja aproximadamente o pretendido – por exemplo, fazendo com que você não consiga comprar três **chefes épicos** do Deck de Monstros seguidos caso tenha tido extremo azar!"
          },
          {
            "type": "p",
            "text": "Como você decide quais cartas usar ao jogar com proporções de deck fica totalmente a seu critério. Você pode selecionar manualmente as cartas de cada tipo se desejar, talvez até escolhendo intencionalmente cartas que tenham sinergia entre si. Alternativamente, você pode embaralhar aleatoriamente as cartas de cada tipo em grupos separados, selecionando o número correto de cada e embaralhando todas juntas para formar seu deck final."
          },
          {
            "type": "p",
            "text": "Abaixo está um guia para ajudar você a descobrir quais cartas fazem parte de qual categoria. Para quaisquer casos extremos, você pode consultar a página daquela carta em nosso site, foursouls.com, que informará de qual categoria aquela carta é considerada parte, ou simplesmente escolher colocá-la onde fizer mais sentido para você."
          }
        ]
      },
      {
        "title": "Deck de Tesouro",
        "level": 2,
        "blocks": []
      },
      {
        "title": "Proporção do Deck",
        "level": 3,
        "blocks": [
          {
            "type": "table",
            "rows": [
              [
                "**Tesouro**",
                "**Número**"
              ],
              [
                "Itens Passivos",
                "44"
              ],
              [
                "Itens Ativos",
                "40"
              ],
              [
                "Itens Pagos",
                "10"
              ],
              [
                "Itens de Uso Único",
                "5"
              ],
              [
                "Itens de Alma",
                "1"
              ]
            ]
          }
        ]
      },
      {
        "title": "Itens Passivos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Itens passivos são itens que não possuem habilidades ativadas. Itens passivos têm bordas prateadas."
          }
        ]
      },
      {
        "title": "Itens Ativos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Itens ativos são itens que possuem pelo menos uma habilidade ↷. Itens ativos e pagos ambos têm bordas douradas."
          }
        ]
      },
      {
        "title": "Itens Pagos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Itens pagos são itens que possuem pelo menos uma habilidade $. Itens ativos e pagos ambos têm bordas douradas."
          },
          {
            "type": "p",
            "text": "Existem algumas cartas que possuem tanto habilidades ↷ quanto $. Nesses casos extremos, conforme a regra geral acima, você pode simplesmente escolher uma das duas categorias por conta própria, ou consultar a página daquela carta em nosso site (foursouls.com)."
          }
        ]
      },
      {
        "title": "Itens de Uso Único",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Itens de uso único são itens que precisam se autodestruir para ter efeito, seja como parte da habilidade ou como custo de ativação."
          },
          {
            "type": "ul",
            "items": [
              {
                "text": "Para o primeiro caso, o modelo usado é “↷ Destrua isto. Se você fizer isso,”."
              },
              {
                "text": "Para o segundo caso, o modelo usado é “$ Destrua isto:”."
              }
            ]
          }
        ]
      },
      {
        "title": "Itens de Alma",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Um item que possui um ícone de alma👻 e pode conceder uma alma é um item de alma. Isso tem precedência sobre qualquer outra coisa – por exemplo, um item de uso único que pode se tornar uma alma é considerado um item de alma."
          }
        ]
      },
      {
        "title": "Proporção de Loot",
        "level": 2,
        "blocks": []
      },
      {
        "title": "Proporção do Deck",
        "level": 3,
        "blocks": [
          {
            "type": "table",
            "rows": [
              [
                "**Loot**",
                "**Número**"
              ],
              [
                "Pennies (1 Centavo)",
                "2"
              ],
              [
                "2 Cents",
                "6"
              ],
              [
                "3 Cents",
                "11"
              ],
              [
                "4 Cents",
                "12"
              ],
              [
                "Nickels (5 Centavos)",
                "6"
              ],
              [
                "Butter Beans",
                "5"
              ],
              [
                "Bombas (Bombs)",
                "6"
              ],
              [
                "Baterias (Batteries)",
                "6"
              ],
              [
                "Dice Shards/Soul Hearts",
                "5"
              ],
              [
                "Pílulas/Runas (Pills/Runes)",
                "6"
              ],
              [
                "Cartas de Tarô + Cartas Coringa Diversas",
                "23"
              ],
              [
                "Acessórios (Trinkets)",
                "11"
              ],
              [
                "Lost Soul",
                "1"
              ]
            ]
          }
        ]
      },
      {
        "title": "Pennies",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "A maioria das cartas penny simplesmente tem a habilidade de loot ‘Ganhe 1¢’. Existem algumas cartas penny que também podem ter efeitos adicionais, no entanto. Cartas de loot incluídas nesta categoria têm ‘Penny’ em seu nome."
          }
        ]
      },
      {
        "title": "2, 3 e 4 centavos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de 2, 3 e 4¢ têm habilidades de loot de ‘Ganhe 2/3/4¢’, respectivamente. Essas cartas de loot podem ser identificadas por seus nomes, que incluirão ‘2 Cents’, ‘3 Cents’ e ‘4 Cents’, respectivamente."
          }
        ]
      },
      {
        "title": "Nickels",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "A maioria dos Nickels tem a habilidade de loot ‘Ganhe 5¢’. Semelhante aos pennies, existem alguns que também podem ter efeitos adicionais. Cartas de loot incluídas nesta categoria têm ‘Nickel’ em seu nome."
          }
        ]
      },
      {
        "title": "Butter Beans",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Butter Beans podem ser usados para cancelar a habilidade ativada de um item ou uma carta de loot sendo jogada. Cartas de loot incluídas nesta categoria têm ‘Butter Bean’ em seu nome."
          }
        ]
      },
      {
        "title": "Bombas",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Bombas podem ser usadas para causar dano a monstros ou jogadores. Cartas de loot incluídas nesta categoria têm ‘Bomb’ em seu nome."
          }
        ]
      },
      {
        "title": "Baterias",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Baterias podem ser usadas para recarregar itens. Cartas de loot incluídas nesta categoria têm ‘Battery’ em seu nome."
          }
        ]
      },
      {
        "title": "Dice Shards/Soul Hearts",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Esta categoria é composta por dois tipos de carta de loot."
          },
          {
            "type": "p",
            "text": "Dice Shards podem ser usados para rerolar rolagens de dado. Cartas de loot incluídas nesta categoria têm ‘Dice Shard’ em seu nome."
          },
          {
            "type": "p",
            "text": "Soul Hearts podem ser usados para prevenir dano. Cartas de loot incluídas nesta categoria têm ‘Soul Heart’ ou ‘Black Heart’ em seu nome."
          }
        ]
      },
      {
        "title": "Pílulas/Runas",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Esta categoria é composta por dois tipos de carta de loot."
          },
          {
            "type": "p",
            "text": "Pílulas têm uma variedade de diferentes habilidades de loot, geralmente envolvendo uma rolagem de dado. Cartas de loot incluídas nesta categoria têm ‘Pills’ em seu nome."
          },
          {
            "type": "p",
            "text": "Runas também têm uma variedade de diferentes habilidades de loot. Cartas de loot incluídas nesta categoria podem ser identificadas por sua arte. Se você não tiver certeza, pode sempre consultar o site (foursouls.com)."
          }
        ]
      },
      {
        "title": "Cartas de Tarô + Cartas Coringa Diversas",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de Tarô e cartas coringa diversas é uma categoria abrangente. Qualquer carta de loot que não esteja incluída em uma das outras categorias será incluída aqui."
          }
        ]
      },
      {
        "title": "Acessórios (Trinkets)",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Acessórios (Trinkets) são cartas de loot que se tornam itens quando sua habilidade de loot resolve. Cartas de loot incluídas nesta categoria possuem a habilidade de palavra-chave ‘Acessório (Trinket)’. A maioria também tem borda prateada, correspondendo à de um item passivo."
          }
        ]
      },
      {
        "title": "Lost Soul",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "The Lost Soul é uma carta de loot que pode se tornar uma alma quando jogada. Cartas de loot incluídas nesta categoria têm ‘Lost Soul’ em seu nome."
          }
        ]
      },
      {
        "title": "Deck de Monstros",
        "level": 2,
        "blocks": []
      },
      {
        "title": "Proporção do Deck",
        "level": 3,
        "blocks": [
          {
            "type": "table",
            "rows": [
              [
                "**Monstro**",
                "**Número**"
              ],
              [
                "Inimigos Básicos",
                "30"
              ],
              [
                "Inimigos Amaldiçoados",
                "9"
              ],
              [
                "Inimigos Sagrados/Encantados",
                "9"
              ],
              [
                "Chefes",
                "30"
              ],
              [
                "Chefes Épicos",
                "1"
              ],
              [
                "Eventos Bons",
                "8"
              ],
              [
                "Eventos Ruins",
                "8"
              ],
              [
                "Maldições",
                "5"
              ]
            ]
          }
        ]
      },
      {
        "title": "Inimigos Básicos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "A maioria das cartas de monstro com um bloco de atributos, mas sem um ícone de alma👻, são inimigos básicos. Inimigos básicos podem ser atacados e tendem a conceder recompensas quando mortos."
          }
        ]
      },
      {
        "title": "Inimigos Amaldiçoados",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Inimigos amaldiçoados são semelhantes a inimigos básicos por não terem um ícone de alma👻. Inimigos amaldiçoados têm habilidades que afetam globalmente o jogo sempre que estão em jogo. Cartas de monstro incluídas nesta categoria têm ‘Cursed’ em seu nome."
          }
        ]
      },
      {
        "title": "Inimigos Sagrados/Encantados",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Inimigos sagrados são semelhantes a inimigos amaldiçoados, exceto que suas habilidades tendem a ser coisas amplamente positivas para os jogadores, em vez de negativas. Cartas de monstro incluídas nesta categoria têm ‘Holy’ em seu nome."
          },
          {
            "type": "p",
            "text": "Inimigos encantados forçam os jogadores a escolher outro jogador para receber algum tipo de benefício quando morrem. Cartas de monstro incluídas nesta categoria têm ‘Charmed’ em seu nome."
          }
        ]
      },
      {
        "title": "Chefes",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Chefes tendem a ser mais difíceis de matar do que outros monstros, mas concedem recompensas maiores, além de geralmente almas! Cartas de chefe, portanto, geralmente têm um ícone de alma👻 nelas."
          }
        ]
      },
      {
        "title": "Chefes Épicos",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Chefes Épicos tendem a ser ainda mais difíceis de matar do que Chefes regulares! Eles também concedem recompensas maiores do que chefes regulares e tendem a ter efeitos que mudam o jogo quando são derrotados. Isso frequentemente se deve a terem um valor de alma de 2, mas alguns Chefes Épicos têm outras maneiras de causar um efeito significativo no estado da partida."
          }
        ]
      },
      {
        "title": "Eventos Bons",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cartas de monstro sem bloco de atributos são conhecidas como cartas de evento, e podem ser subdivididas ainda mais para fins de proporções de deck. Eventos bons são cartas de evento que amplamente têm um resultado benéfico para o jogador ativo."
          }
        ]
      },
      {
        "title": "Eventos Ruins",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Eventos ruins são cartas de evento que amplamente têm um resultado negativo para o jogador ativo."
          },
          {
            "type": "p",
            "text": "Vale notar que muitos eventos podem ter resultados bons ou ruins, ou ser bons em certas situações, mas não em outras. A regra geral de simplesmente escolher uma categoria, ou consultar o site (foursouls.com), aplica-se aqui para qualquer um sobre o qual você tenha dúvida."
          }
        ]
      },
      {
        "title": "Maldições",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Maldições são um tipo específico de carta de evento que são dadas a um jogador à escolha do jogador ativo quando reveladas. Cartas de monstro incluídas nesta categoria possuem a habilidade de palavra-chave ‘Maldição’."
          }
        ]
      },
      {
        "title": "Experimente as Suas!",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Os valores acima representam as proporções padrão de deck, mas você também pode experimentar e tentar as suas próprias! Talvez você queira uma partida com mais cartas coringa no Deck de Loot? Ou mais maldições no Deck de Monstros? Simplesmente ajuste os números acima e divirta-se!"
          }
        ]
      }
    ]
  },
  {
    "id": "variants",
    "title": "Variantes",
    "sections": [
      {
        "title": "Mini-draft para dois jogadores",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Recomenda-se, se você jogar uma partida competitiva com dois jogadores (ou seja, 1v1), que comece o jogo com um ‘mini-draft’ de itens."
          },
          {
            "type": "p",
            "text": "Prepare o jogo normalmente e, em seguida, abra as 3 cartas do topo do Deck de Tesouro. O primeiro jogador ganha um dos itens e, depois, o outro jogador ganha um dos itens restantes. Coloque a última carta no fundo do Deck de Tesouro. Repita esse processo, alternando quem escolhe primeiro, até que ambos os jogadores tenham 2 itens além de seu item inicial, e então jogue normalmente."
          },
          {
            "type": "p",
            "text": "Você também pode jogar a variante mini-draft com mais jogadores se quiser uma partida com um início mais rápido! Simplesmente aumente o número de cartas de tesouro abertas (para uma a mais que o número de jogadores – ex.: se jogar com 4 jogadores, você abriria 5 cartas a cada vez). Para o primeiro item, o Jogador 1 (o jogador selecionado para ter o primeiro turno) escolhe primeiro, seguido por cada outro jogador na ordem dos turnos. Para o segundo item, o jogador que acabou de escolher por último escolhe primeiro, seguido por cada outro jogador na ordem inversa dos turnos."
          }
        ]
      },
      {
        "title": "Apenas Eden",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Nesta variante, em vez de receber uma carta de personagem aleatória no início do jogo, cada jogador recebe um Eden. Se você tiver menos cartas de Eden do que jogadores, pode usar qualquer outra carta de personagem como substituto."
          }
        ]
      }
    ]
  },
  {
    "id": "errata",
    "title": "Errata",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Para algumas cartas, uma errata oficial pode ser emitida após terem sido impressas. Essas cartas podem ser encontradas no site de Four Souls, foursouls.com. Nesses casos raros, a carta deve funcionar como a versão corrigida no site, independentemente do que diz a carta impressa."
          },
          {
            "type": "p",
            "text": "Da mesma forma, se houver qualquer dúvida sobre como uma carta traduzida deve funcionar, a versão em inglês da carta deve ser usada como guia para o funcionamento pretendido, por questão de consistência entre cada versão do jogo."
          }
        ]
      }
    ]
  },
  {
    "id": "key_terms",
    "title": "Termos-Chave",
    "sections": [
      {
        "title": "Ativar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Jogadores ativam habilidades ↷ e $ para colocá-las na pilha."
          }
        ]
      },
      {
        "title": "Jogador Ativo",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "O jogador cujo turno está em andamento."
          }
        ]
      },
      {
        "title": "Emboscada",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Quando uma emboscada resolve, ela se torna um monstro em um espaço de monstro que não está sendo atacado. O jogador ativo deve fazer um ataque adicional contra ele neste turno (veja **Habilidades de Palavra-Chave**)."
          }
        ]
      },
      {
        "title": "Atacar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Atacar é uma ação que um jogador pode fazer contra um alvo de ataque válido, mais comumente um monstro (veja **Atacando**)."
          }
        ]
      },
      {
        "title": "Rolagem de Ataque",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Rolagens de dado que são feitas como parte de um ataque são **rolagens de ataque**."
          }
        ]
      },
      {
        "title": "Cancelar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Cancelar é uma ação feita em coisas na pilha. Para cancelar algo, remova-o da pilha. Aquela coisa não tem efeito."
          }
        ]
      },
      {
        "title": "Dano de Combate",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Dano que é causado como resultado de uma rolagem de ataque é chamado de **dano de combate**."
          }
        ]
      },
      {
        "title": "Marcadores",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Sinalizadores que você coloca em certas cartas. Eles podem ser representados por qualquer coisa que você quiser (fichas, moedas, dados, etc.) (veja **Marcadores**)."
          }
        ]
      },
      {
        "title": "Maldição",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Quando uma maldição entra em jogo, o jogador ativo a dá para um jogador. Quando aquele jogador morre, ele a coloca no descarte (veja **Habilidades de Palavra-Chave**)."
          }
        ]
      },
      {
        "title": "Desativar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Vire um objeto de lado."
          }
        ]
      },
      {
        "title": "Destruir/Matar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Defina o atributo de HP♥ de um objeto em jogo para 0, se ele tiver um. Mova-o para o descarte apropriado de qualquer maneira."
          }
        ]
      },
      {
        "title": "Morrer",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "O jogo destrói/mata um objeto especificado em jogo."
          }
        ]
      },
      {
        "title": "Descartar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Mova uma carta de loot da sua mão para o descarte de loot."
          }
        ]
      },
      {
        "title": "Eterno",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Objetos eternos não podem ser destruídos nem colocados no descarte (veja **Habilidades de Palavra-Chave**)."
          }
        ]
      },
      {
        "title": "Expandir espaços",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Aumente o número de espaços do tipo de espaço especificado pelo número especificado."
          }
        ]
      },
      {
        "title": "Virar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Para virar um objeto, vire-o para sua face traseira, caso possua uma. Para virar uma rolagem de dado, mude o resultado da rolagem para 7 menos o resultado atual."
          }
        ]
      },
      {
        "title": "Ganhar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Mova um objeto ou recurso que está sob o controle do jogo para sob seu próprio controle (veja **Ganhar e Dar**)."
          }
        ]
      },
      {
        "title": "Dar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Mova um objeto ou recurso especificado, escolhido pelo jogador que o está dando, do controle de um jogador para o controle de outro jogador."
          }
        ]
      },
      {
        "title": "Guppy",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Isto serve como um marcador para algumas habilidades específicas."
          }
        ]
      },
      {
        "title": "Curar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "O objeto alvo recupera essa quantidade de HP♥. Um objeto não pode curar além de seu HP♥ máximo."
          }
        ]
      },
      {
        "title": "Indomável",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Monstros indomáveis não podem ser cobertos. Se fossem ser colocados em um espaço de monstro, expanda os espaços de monstro em 1 e coloque-os naquele novo espaço (veja **Habilidades de Palavra-Chave**)."
          }
        ]
      },
      {
        "title": "Subir/Descer de Nível",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Para subir de nível, coloque um **marcador de nível** naquele objeto. Para descer de nível, remova um **marcador de nível**, se possível."
          }
        ]
      },
      {
        "title": "Loot",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Mova o número especificado de cartas de loot do topo do Deck de Loot para sua mão."
          }
        ]
      },
      {
        "title": "Perder ¢",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Mova o número especificado de ¢ da sua reserva de ¢ para a reserva de ¢ do jogo. Se você não tiver o número especificado de ¢, você apenas perde o máximo de ¢ possível."
          }
        ]
      },
      {
        "title": "Pagar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Para pagar ¢, você move o número especificado de ¢ da sua reserva de ¢ para a reserva de ¢ do jogo. Se você não tiver ¢ suficientes para pagar, não pode pagar. Para pagar ♥, você perde essa quantidade de ♥. Se você não tiver ♥ suficiente para pagar, não pode pagar. Isso não altera seu HP♥ máximo."
          }
        ]
      },
      {
        "title": "Jogar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Mova uma carta de loot da sua mão para a pilha."
          }
        ]
      },
      {
        "title": "Prevenir",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Para prevenir dano, remova esse dano da pilha. Para prevenir morte, remova essa morte da pilha e cure até ter pelo menos 1 HP♥."
          }
        ]
      },
      {
        "title": "Recarregar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Retorne um objeto desativado para um estado carregado (virado na vertical)."
          }
        ]
      },
      {
        "title": "Rerolar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Para rerolar uma rolagem de dado, role aquele dado novamente. Para rerolar um item, você o destrói e, se fizer isso, o substitui pela carta do topo do Deck de Tesouro."
          }
        ]
      },
      {
        "title": "Role-",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Role um dado e coloque-o na pilha (veja **Habilidades de Palavra-Chave**)."
          }
        ]
      },
      {
        "title": "Rodada",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Uma rodada dura do início do turno de um jogador até o início do próximo turno dele, com cada outro jogador tendo realizado um turno nesse intervalo."
          }
        ]
      },
      {
        "title": "Roubar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Um alvo **dá** a você um objeto ou recurso especificado, escolhido por você."
          }
        ]
      },
      {
        "title": "Trocar",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Dois jogadores **dão** simultaneamente um ao outro um objeto ou recurso especificado."
          }
        ]
      },
      {
        "title": "Acessório (Trinket)",
        "level": 3,
        "blocks": [
          {
            "type": "p",
            "text": "Quando um acessório (trinket) resolve, ele se torna um item sob o controle do jogador que o jogou (veja **Habilidades de Palavra-Chave**)."
          }
        ]
      }
    ]
  },
  {
    "id": "faq",
    "title": "FAQ",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "Algo ainda não está claro? Há uma chance de a seção de FAQ em foursouls.com ter a resposta para você! Cada página individual de carta também exibirá FAQs sobre aquela carta específica, caso existam."
          },
          {
            "type": "p",
            "text": "Se você ainda não conseguir encontrar uma resposta, o site também permite enviar uma pergunta diretamente à equipe de Four Souls. Você receberá uma resposta para sua pergunta, e ela pode até aparecer como um futuro FAQ no site!"
          }
        ]
      }
    ]
  },
  {
    "id": "credits",
    "title": "Créditos",
    "sections": [
      {
        "title": null,
        "blocks": [
          {
            "type": "p",
            "text": "**Design Principal e Direção de Arte** – Edmund McMillen"
          },
          {
            "type": "p",
            "text": "**Design Adicional e Produção** – Danielle McMillen"
          },
          {
            "type": "p",
            "text": "**Design Adicional** – Tyler Glaiel"
          },
          {
            "type": "p",
            "text": "**Regras, Design Adicional e Produção** – Sevenut (@Sevenut)"
          },
          {
            "type": "p",
            "text": "**Regras, Design Adicional e Produção** – Charlie Gill (@YuggyHD)"
          },
          {
            "type": "p",
            "text": "**Livreto de Regras Condensado** – Jon Paull (@jonzo11)"
          },
          {
            "type": "p",
            "text": "**Layout/Arte de Fundo e Ilustração** – @TikaraTheMew"
          },
          {
            "type": "p",
            "text": "**Design do Verso das Cartas e Ilustração** – @KrystalFlamingo"
          },
          {
            "type": "p",
            "text": "**Design de Figuras e Ilustração** – @Rojen241"
          },
          {
            "type": "p",
            "text": "**Ilustração** – @Wormchild, @Tar_Head, @HamBerry_art, @Yazawa_Akio e @orisghost"
          },
          {
            "type": "p",
            "text": "**Editores do Livro de Regras** – @egghorse e Cody Underwood"
          },
          {
            "type": "p",
            "text": "**Website (foursouls.com)** – Sean Roberts (@kizzycocoa)"
          },
          {
            "type": "p",
            "text": "**Desenvolvimento de Negócios (Maestro Media)** – Javon Frazier, Dustin Wessel, Matthew Hoffman, Lucy Martinez, Rachel Weisberg, Wade Piche, Michał Zwierzyński, Charlie Gill, Cody Underwood"
          },
          {
            "type": "p",
            "text": "**Testadores** – Jackson Moore, Tyler Glaiel, Danielle McMillen, George Fan, Eli Evans, Acacia Evans, Jay Lewis, Graeme Little, Leon Masters, Dan Zaelit, Cole O’Brien, Doug O’Brien, Crystal Evans, Joe Evans, Alex Austin, Caitlyn Yantis, Peach McMillen, e agradecimentos especiais aos nossos playtesters do servidor do Discord da Maestro Media. **Editor do Livreto em PDF** – @Kyek; *Layout:* @keraldi"
          }
        ]
      }
    ]
  }
];
