import { CardDef } from '../types/game';

export const CARDS: Record<string, CardDef> = {
  // ================= CHARACTERS =================
  isaac: {
    id: 'isaac',
    type: 'character',
    name: { en: 'Isaac', 'pt-BR': 'Isaac' },
    artKey: 'isaac',
    stats: { hp: 2, attack: 1 },
    abilities: [
      {
        type: 'tap',
        text: {
          en: 'Play an additional loot card this turn.',
          'pt-BR': 'Jogue uma carta de loot adicional neste turno.',
        },
      },
    ],
    flavor: {
      en: 'Starts with The D6. Starts deactivated on Turn 1!',
      'pt-BR': 'Começa com O D6. Começa desativado no Turno 1!',
    },
    border: 'character',
    setTag: 'BASE',
  },
  judas: {
    id: 'judas',
    type: 'character',
    name: { en: 'Judas', 'pt-BR': 'Judas' },
    artKey: 'judas',
    stats: { hp: 2, attack: 1 },
    abilities: [
      {
        type: 'tap',
        text: {
          en: 'Play an additional loot card this turn.',
          'pt-BR': 'Jogue uma carta de loot adicional neste turno.',
        },
      },
    ],
    flavor: {
      en: 'Starts with Book of Belial. Loves meddling on your stack.',
      'pt-BR': 'Começa com Livro de Belial. Adora atrapalhar sua pilha.',
    },
    border: 'character',
    setTag: 'BASE',
  },

  // ================= STARTING ITEMS (ETERNAL) =================
  the_d6: {
    id: 'the_d6',
    type: 'starting_item',
    name: { en: 'The D6', 'pt-BR': 'O D6' },
    artKey: 'the_d6',
    keywords: ['eternal'],
    abilities: [
      {
        type: 'tap',
        text: {
          en: 'Choose a dice roll. Reroll it.',
          'pt-BR': 'Escolha um dado lançado. Então role ele novamente.',
        },
      },
    ],
    flavor: {
      en: 'Eternal — Cannot be destroyed, discarded, stolen, or rerolled.',
      'pt-BR': 'Eterno — Não pode ser destruído, descartado, roubado ou rerolado.',
    },
    border: 'gold',
    setTag: 'START',
  },
  book_of_belial: {
    id: 'book_of_belial',
    type: 'starting_item',
    name: { en: 'Book of Belial', 'pt-BR': 'Livro de Belial' },
    artKey: 'book_of_belial',
    keywords: ['eternal'],
    abilities: [
      {
        type: 'tap',
        text: {
          en: 'Add or subtract 1 from a dice roll.',
          'pt-BR': 'Adicione ou subtraia 1 de uma rolagem de dado.',
        },
      },
    ],
    flavor: {
      en: "Judas' Eternal starting item.",
      'pt-BR': 'Item inicial Eterno de Judas.',
    },
    border: 'gold',
    setTag: 'START',
  },

  // ================= TREASURES (PASSIVE, ACTIVE, PAID) =================
  meat: {
    id: 'meat',
    type: 'treasure_passive',
    name: { en: 'Meat!', 'pt-BR': 'Carne!' },
    artKey: 'meat',
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'You have +1 to attack rolls.',
          'pt-BR': 'Você tem +1 nas jogadas de ataque.',
        },
      },
    ],
    flavor: {
      en: 'Continuous effect applied at Step 5 of dice resolution.',
      'pt-BR': 'Efeito contínuo aplicado no Passo 5 da resolução de dados.',
    },
    border: 'silver',
    setTag: 'BASE',
  },
  the_relic: {
    id: 'the_relic',
    type: 'treasure_passive',
    name: { en: 'The Relic', 'pt-BR': 'Relíquia' },
    artKey: 'the_relic',
    abilities: [
      {
        type: 'triggered',
        triggerNum: 1,
        text: {
          en: 'Each time a player rolls a ①, loot 1.',
          'pt-BR': 'Cada vez que um jogador rolar ①, ganhe 1 loot.',
        },
      },
    ],
    flavor: {
      en: 'Circled numbers trigger only after the dice roll resolves at Step 5.',
      'pt-BR': 'Números circulados ativam apenas após a rolagem resolver no Passo 5.',
    },
    border: 'silver',
    setTag: 'BASE',
  },
  battery_pack: {
    id: 'battery_pack',
    type: 'treasure_paid',
    name: { en: 'Battery Pack', 'pt-BR': 'Pacote de Baterias' },
    artKey: 'battery_pack',
    abilities: [
      {
        type: 'triggered',
        text: {
          en: 'At the end of your turn, put a counter on this.',
          'pt-BR': 'No final do seu turno, coloque 1 marcador nisto.',
        },
      },
      {
        type: 'paid',
        costLabel: { en: 'Remove 2 counters', 'pt-BR': 'Remova 2 marcadores' },
        text: {
          en: 'Recharge each item a player controls.',
          'pt-BR': 'Recarregue cada item que um jogador controla.',
        },
      },
    ],
    flavor: {
      en: 'Paid ($) abilities can be used multiple times & even while deactivated!',
      'pt-BR': 'Habilidades Pagas ($) podem ser usadas várias vezes e mesmo desativado!',
    },
    border: 'gold',
    setTag: 'REQ',
  },
  guppys_head: {
    id: 'guppys_head',
    type: 'treasure_active',
    name: { en: "Guppy's Head", 'pt-BR': 'Cabeça do Guppy' },
    artKey: 'guppys_head',
    keywords: ['guppy'],
    abilities: [
      {
        type: 'tap',
        text: {
          en: 'Choose a player. They give you a loot card from their hand.',
          'pt-BR': 'Escolha um jogador. Ele lhe dá uma carta de loot da mão dele.',
        },
      },
    ],
    flavor: {
      en: 'Guppy item! Controls 2+ Guppy items to claim Soul of Guppy.',
      'pt-BR': 'Item Guppy! Controle 2+ itens Guppy para reivindicar Alma do Guppy.',
    },
    border: 'gold',
    setTag: 'BASE',
  },
  bum_bo: {
    id: 'bum_bo',
    type: 'treasure_paid',
    name: { en: 'Bum-bo!', 'pt-BR': 'Bum-bo!' },
    artKey: 'bum_bo',
    abilities: [
      {
        type: 'paid',
        costLabel: { en: 'Pay 1¢', 'pt-BR': 'Pague 1¢' },
        text: {
          en: 'Put a counter on this.',
          'pt-BR': 'Coloque um marcador nisto.',
        },
      },
      {
        type: 'passive',
        text: {
          en: 'Lv 1+: +1 to attack rolls.  Lv 10+: +1 ATK.  Lv 25+: You may attack an additional time.',
          'pt-BR': 'Nv 1+: +1 em ataques.  Nv 10+: +1 ATQ.  Nv 25+: Pode atacar +1 vez.',
        },
      },
    ],
    flavor: {
      en: 'Bum-bo want coin! Example of Level counters (counters = level).',
      'pt-BR': 'Bum-bo quer moeda! Exemplo de marcadores de Nível.',
    },
    border: 'gold',
    setTag: 'BASE',
  },
  mr_boom: {
    id: 'mr_boom',
    type: 'treasure_active',
    name: { en: 'Mr. Boom', 'pt-BR': 'Sr. Boom' },
    artKey: 'mr_boom',
    abilities: [
      {
        type: 'tap',
        text: {
          en: 'Deal 1 damage to a monster.',
          'pt-BR': 'Cause 1 de dano a um monstro.',
        },
      },
    ],
    flavor: {
      en: 'Non-Eternal item — can be sacrificed during the Death Penalty.',
      'pt-BR': 'Item não-Eterno — pode ser destruído na Penalidade de Morte.',
    },
    border: 'gold',
    setTag: 'BASE',
  },
  spoon_bender: {
    id: 'spoon_bender',
    type: 'treasure_active',
    name: { en: 'Spoon Bender', 'pt-BR': 'Entortador de Colher' },
    artKey: 'spoon_bender',
    abilities: [
      {
        type: 'tap',
        text: {
          en: 'Add 1 to any dice roll.',
          'pt-BR': 'Adicione 1 a qualquer rolagem de dado.',
        },
      },
    ],
    border: 'gold',
    setTag: 'BASE',
  },

  // ================= LOOT CARDS & TRINKETS =================
  cents_3: {
    id: 'cents_3',
    type: 'loot',
    name: { en: '3 Cents!', 'pt-BR': '3 centavos!' },
    artKey: 'cents_3',
    abilities: [
      {
        type: 'loot',
        text: { en: 'Gain 3¢.', 'pt-BR': 'Ganhe 3¢.' },
      },
    ],
    border: 'loot',
    setTag: 'LOOT',
  },
  cents_4: {
    id: 'cents_4',
    type: 'loot',
    name: { en: '4 Cents!', 'pt-BR': '4 centavos!' },
    artKey: 'cents_4',
    abilities: [
      {
        type: 'loot',
        text: { en: 'Gain 4¢.', 'pt-BR': 'Ganhe 4¢.' },
      },
    ],
    border: 'loot',
    setTag: 'LOOT',
  },
  cents_5: {
    id: 'cents_5',
    type: 'loot',
    name: { en: '5 Cents!', 'pt-BR': '5 centavos!' },
    artKey: 'cents_5',
    abilities: [
      {
        type: 'loot',
        text: { en: 'Gain 5¢.', 'pt-BR': 'Ganhe 5¢.' },
      },
    ],
    border: 'loot',
    setTag: 'LOOT',
  },
  butter_bean: {
    id: 'butter_bean',
    type: 'loot',
    name: { en: 'Butter Bean!', 'pt-BR': 'Feijão Branco!' },
    artKey: 'butter_bean',
    abilities: [
      {
        type: 'loot',
        text: {
          en: 'Cancel the ↷ or $ effect of an item or a loot card being played.',
          'pt-BR': 'Cancele o efeito ↷ ou $ de um item ou de uma carta de loot que esteja sendo jogada.',
        },
      },
    ],
    flavor: {
      en: 'Resolves first on top of the LIFO Stack!',
      'pt-BR': 'Resolve primeiro no topo da Pilha LIFO!',
    },
    border: 'loot',
    setTag: 'LOOT',
  },
  bomb: {
    id: 'bomb',
    type: 'loot',
    name: { en: 'Bomb!', 'pt-BR': 'Bomba!' },
    artKey: 'bomb',
    abilities: [
      {
        type: 'loot',
        text: {
          en: 'Deal 1 damage to a monster or player.',
          'pt-BR': 'Dê 1 de dano em um monstro ou jogador.',
        },
      },
    ],
    flavor: {
      en: 'Respond before a fatal miss resolves to kill the monster first!',
      'pt-BR': 'Responda antes de um erro fatal resolver para matar o monstro primeiro!',
    },
    border: 'loot',
    setTag: 'LOOT',
  },
  lil_battery: {
    id: 'lil_battery',
    type: 'loot',
    name: { en: 'Lil Battery', 'pt-BR': 'Bateria pequena' },
    artKey: 'lil_battery',
    abilities: [
      {
        type: 'loot',
        text: {
          en: 'Recharge an item.',
          'pt-BR': 'Recarregue um item.',
        },
      },
    ],
    border: 'loot',
    setTag: 'LOOT',
  },
  dice_shard: {
    id: 'dice_shard',
    type: 'loot',
    name: { en: 'Dice Shard', 'pt-BR': 'Fragmento de dado' },
    artKey: 'dice_shard',
    abilities: [
      {
        type: 'loot',
        text: {
          en: 'Choose a dice roll. Reroll it.',
          'pt-BR': 'Escolha uma rolagem de dado, então role novamente.',
        },
      },
    ],
    border: 'loot',
    setTag: 'LOOT',
  },
  soul_heart: {
    id: 'soul_heart',
    type: 'loot',
    name: { en: 'Soul Heart', 'pt-BR': 'Coração de Alma' },
    artKey: 'soul_heart',
    abilities: [
      {
        type: 'loot',
        text: {
          en: 'Choose a player. Prevent the next 1 damage they would take this turn.',
          'pt-BR': 'Escolha um jogador. Previna o próximo 1 de dano que ele sofreria neste turno.',
        },
      },
    ],
    flavor: {
      en: 'Replacement effect — replaces damage with 0 without using the stack again!',
      'pt-BR': 'Efeito de substituição — troca o dano por 0 sem usar a pilha novamente!',
    },
    border: 'loot',
    setTag: 'LOOT',
  },
  the_lost_soul: {
    id: 'the_lost_soul',
    type: 'loot',
    name: { en: 'The Lost Soul', 'pt-BR': 'Alma Perdida' },
    artKey: 'the_lost_soul',
    souls: 1,
    abilities: [
      {
        type: 'loot',
        text: {
          en: 'When this enters play, it becomes a soul.',
          'pt-BR': 'Quando isso entrar em jogo, torna-se uma alma.',
        },
      },
    ],
    border: 'loot',
    setTag: 'LOOT',
  },
  counterfeit_penny: {
    id: 'counterfeit_penny',
    type: 'trinket',
    name: { en: 'Counterfeit Penny', 'pt-BR': 'Moeda falsificada' },
    artKey: 'counterfeit_penny',
    keywords: ['trinket'],
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'Trinket. Whenever you would gain ¢, gain +1¢.',
          'pt-BR': 'Trinket. Ao ganhar ¢, ganhe +1¢.',
        },
      },
    ],
    flavor: {
      en: 'Played as a Loot card, enters play as a Silver Passive Item!',
      'pt-BR': 'Jogada como Loot, entra em jogo como um Item Passivo Prateado!',
    },
    border: 'silver',
    setTag: 'TRINKET',
  },
  guppys_hairball: {
    id: 'guppys_hairball',
    type: 'trinket',
    name: { en: "Guppy's Hairball", 'pt-BR': 'Bola de pelo do guppy' },
    artKey: 'guppys_hairball',
    keywords: ['trinket', 'guppy'],
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'Trinket. Guppy. Whenever you take damage, roll: on 6, prevent 1 damage.',
          'pt-BR': 'Trinket. Guppy. Ao sofrer dano, role: em 6, previna 1 de dano.',
        },
      },
    ],
    flavor: {
      en: 'Counts as a Guppy item once in play!',
      'pt-BR': 'Conta como um item Guppy quando entra em jogo!',
    },
    border: 'silver',
    setTag: 'TRINKET',
  },
  ambush_fly: {
    id: 'ambush_fly',
    type: 'ambush',
    name: { en: 'Dart Fly (Ambush)', 'pt-BR': 'Mosca Dardo (Emboscada)' },
    artKey: 'fly',
    keywords: ['ambush'],
    stats: { hp: 1, evasion: 3, attack: 1 },
    abilities: [
      {
        type: 'loot',
        text: {
          en: 'Ambush! Play onto a monster slot. The active player must attack this before ending their turn.',
          'pt-BR': 'Emboscada! Jogue em um espaço de monstro. O jogador ativo deve atacá-lo antes de encerrar o turno.',
        },
      },
    ],
    reward: { en: '2¢', 'pt-BR': '2¢' },
    border: 'monster',
    setTag: 'AMBUSH',
  },

  // ================= MONSTERS, BOSSES & EPIC BOSSES =================
  fly: {
    id: 'fly',
    type: 'monster',
    name: { en: 'Fly', 'pt-BR': 'Mosca' },
    artKey: 'fly',
    stats: { hp: 1, evasion: 2, attack: 1 },
    abilities: [],
    reward: { en: '1¢', 'pt-BR': '1¢' },
    border: 'monster',
    setTag: 'BASE',
  },
  gaper: {
    id: 'gaper',
    type: 'monster',
    name: { en: 'Gaper', 'pt-BR': 'Gaper' },
    artKey: 'gaper',
    stats: { hp: 2, evasion: 4, attack: 1 },
    abilities: [
      {
        type: 'triggered',
        text: {
          en: 'A classic basement enemy. Hit on 4+ to deal your ATK.',
          'pt-BR': 'Inimigo clássico do porão. Acerte com 4+ para causar seu ATQ.',
        },
      },
    ],
    reward: { en: '3¢', 'pt-BR': '3¢' },
    border: 'monster',
    setTag: 'BASE',
  },
  big_spider: {
    id: 'big_spider',
    type: 'monster',
    name: { en: 'Big Spider', 'pt-BR': 'Aranha Grande' },
    artKey: 'big_spider',
    stats: { hp: 3, evasion: 4, attack: 1 },
    abilities: [],
    reward: { en: 'Loot 1', 'pt-BR': 'Loot 1' },
    border: 'monster',
    setTag: 'BASE',
  },
  monstro: {
    id: 'monstro',
    type: 'boss',
    name: { en: 'Monstro', 'pt-BR': 'Monstro' },
    artKey: 'monstro',
    stats: { hp: 4, evasion: 4, attack: 1 },
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'Boss — Grants 1 Soul when defeated!',
          'pt-BR': 'Chefe — Concede 1 Alma quando derrotado!',
        },
      },
    ],
    reward: { en: '6¢', 'pt-BR': '6¢' },
    souls: 1,
    border: 'monster',
    setTag: 'BOSS',
  },
  duke_of_flies: {
    id: 'duke_of_flies',
    type: 'boss',
    name: { en: 'Duke of Flies', 'pt-BR': 'O Duque das Moscas' },
    artKey: 'duke_of_flies',
    stats: { hp: 4, evasion: 3, attack: 1 },
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'Boss — If killed by a Bomb while your fatal miss is on the stack, the miss fizzles!',
          'pt-BR': 'Chefe — Se morrer por uma Bomba com seu erro fatal na pilha, o erro falha!',
        },
      },
    ],
    reward: { en: 'Loot 2', 'pt-BR': 'Loot 2' },
    souls: 1,
    border: 'monster',
    setTag: 'BOSS',
  },
  delirium_indomitable: {
    id: 'delirium_indomitable',
    type: 'boss',
    name: { en: 'Dogma', 'pt-BR': 'Dogma' },
    artKey: 'dogma',
    keywords: ['indomitable'],
    stats: { hp: 4, evasion: 4, attack: 2 },
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'Indomitable — Permanently expands Monster Slots by +1 instead of covering an existing slot!',
          'pt-BR': 'Indomável — Expande permanentemente os Espaços de Monstro em +1 em vez de cobrir um espaço!',
        },
      },
    ],
    reward: { en: '+1 Treasure', 'pt-BR': '+1 Tesouro' },
    souls: 1,
    border: 'monster',
    setTag: 'REQ',
  },
  moms_heart: {
    id: 'moms_heart',
    type: 'epic_boss',
    name: { en: "Mom's Heart", 'pt-BR': 'Coração da Mãe' },
    artKey: 'moms_heart',
    stats: { hp: 6, evasion: 4, attack: 2 },
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'Epic Boss — Worth 2 Souls (counts as 1 soul card object, 2 toward winning)!',
          'pt-BR': 'Chefe Épico — Vale 2 Almas (conta como 1 objeto carta de alma, 2 para vencer)!',
        },
      },
    ],
    reward: { en: '+1 Treasure', 'pt-BR': '+1 Tesouro' },
    souls: 2,
    border: 'monster',
    setTag: 'EPIC',
  },

  // ================= EVENTS & CURSES =================
  troll_bombs: {
    id: 'troll_bombs',
    type: 'event',
    name: { en: 'Troll Bombs!', 'pt-BR': 'Bombas Troll!' },
    artKey: 'troll_bombs',
    abilities: [
      {
        type: 'triggered',
        text: {
          en: 'Take 2 damage! (Events trigger immediately & go to discard — never stay in a slot).',
          'pt-BR': 'Sofra 2 de dano! (Eventos ativam imediatamente e vão ao descarte).',
        },
      },
    ],
    border: 'monster',
    setTag: 'EVENT',
  },
  curse_of_greed: {
    id: 'curse_of_greed',
    type: 'curse',
    name: { en: 'Curse of Greed', 'pt-BR': 'Maldição da Ganância' },
    artKey: 'curse_of_greed',
    keywords: ['curse'],
    abilities: [
      {
        type: 'triggered',
        text: {
          en: 'Curse — Choose a player to receive this. At the end of their turn, they lose 4¢. Discarded when they die.',
          'pt-BR': 'Maldição — Escolha um jogador para receber isto. No final do turno dele, perde 4¢. Descartada quando ele morre.',
        },
      },
    ],
    border: 'curse',
    setTag: 'CURSE',
  },

  // ================= ROOMS (REQUIEM) =================
  isaacs_blessing: {
    id: 'isaacs_blessing',
    type: 'room',
    name: { en: "Isaac's Blessing", 'pt-BR': 'Bênção do Isaac' },
    artKey: 'isaacs_blessing',
    abilities: [
      {
        type: 'passive',
        text: {
          en: 'Room — Whenever a player would roll a 1 or 6, they may reroll it.',
          'pt-BR': 'Sala — Cada vez que um jogador rolar 1 ou 6, ele pode rolar novamente.',
        },
      },
    ],
    flavor: {
      en: 'If a monster died this turn, the active player may discard the Room at End Phase Step 3.',
      'pt-BR': 'Se um monstro morreu neste turno, o jogador ativo pode descartar a Sala no Passo 3 da Fase Final.',
    },
    border: 'room',
    setTag: 'ROOM',
  },
  eternal_chest_room: {
    id: 'eternal_chest_room',
    type: 'room',
    name: { en: 'Eternal Chest', 'pt-BR': 'Baú Eterno' },
    artKey: 'eternal_chest_room',
    abilities: [
      {
        type: 'paid',
        costLabel: { en: 'Discard 1 Loot', 'pt-BR': 'Descarte 1 Loot' },
        text: {
          en: 'Roll- 1-3: Gain 3¢. 4-6: Gain +1 Treasure!',
          'pt-BR': 'Role- 1-3: Ganhe 3¢. 4-6: Ganhe +1 Tesouro!',
        },
      },
    ],
    flavor: {
      en: 'Room abilities can be used by the active player during their turn.',
      'pt-BR': 'Habilidades de Sala podem ser usadas pelo jogador ativo durante o turno.',
    },
    border: 'room',
    setTag: 'ROOM',
  },

  // ================= BONUS SOULS =================
  soul_of_guppy: {
    id: 'soul_of_guppy',
    type: 'bonus_soul',
    name: { en: 'Soul of Guppy', 'pt-BR': 'Alma do Guppy' },
    artKey: 'soul_of_guppy',
    souls: 1,
    abilities: [
      {
        type: 'triggered',
        text: {
          en: 'The first player to control 2+ Guppy items gains this soul.',
          'pt-BR': 'O primeiro jogador a controlar 2+ itens Guppy ganha esta alma.',
        },
      },
    ],
    border: 'soul',
    setTag: 'BONUS',
  },
  soul_of_greed: {
    id: 'soul_of_greed',
    type: 'bonus_soul',
    name: { en: 'Soul of Greed', 'pt-BR': 'Alma da Ganância' },
    artKey: 'soul_of_greed',
    souls: 1,
    abilities: [
      {
        type: 'triggered',
        text: {
          en: 'The first player to have 25¢ or more gains this soul.',
          'pt-BR': 'O primeiro jogador a ter 25¢ ou mais ganha esta alma.',
        },
      },
    ],
    border: 'soul',
    setTag: 'BONUS',
  },
  soul_of_gluttony: {
    id: 'soul_of_gluttony',
    type: 'bonus_soul',
    name: { en: 'Soul of Gluttony', 'pt-BR': 'Alma da Gula' },
    artKey: 'soul_of_gluttony',
    souls: 1,
    abilities: [
      {
        type: 'triggered',
        text: {
          en: 'The first player to have 10+ loot cards in hand gains this soul.',
          'pt-BR': 'O primeiro jogador a ter 10+ cartas de loot na mão ganha esta alma.',
        },
      },
    ],
    border: 'soul',
    setTag: 'BONUS',
  },
};

export function getCard(cardId: string): CardDef {
  return CARDS[cardId] ?? CARDS.fly;
}
