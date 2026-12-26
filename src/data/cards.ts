import { CardDef, Lang } from '../types/game';

export type DeckBackKind = 'treasure' | 'loot' | 'monster' | 'bonus_soul' | 'character' | 'room';

export function getCardImageUrl(cardId: string, lang: Lang): string {
  const folder = lang === 'pt-BR' ? 'pt' : 'en';
  return `/cards/${folder}/${cardId}.webp`;
}

export function getDeckBackUrl(kind: DeckBackKind): string {
  return `/cards/backs/${kind}.webp`;
}

export const CARDS: Record<string, CardDef> = {
  // Characters
  isaac: {
    id: 'isaac',
    type: 'character',
    name: { en: 'Isaac', 'pt-BR': 'Isaac' },
    stats: { hp: 2, attack: 1 },
    summary: {
      en: 'Tap (↷) to play an extra loot card on any turn. Starts with The D6.',
      'pt-BR': 'Vire (↷) para jogar 1 carta de loot extra em qualquer turno. Começa com O D6.',
    },
  },
  cain: {
    id: 'cain',
    type: 'character',
    name: { en: 'Cain', 'pt-BR': 'Cain' },
    stats: { hp: 2, attack: 1 },
    summary: {
      en: 'Always goes first! Starts with Sleight of Hand.',
      'pt-BR': 'Sempre joga primeiro! Começa com Mãos-Ágeis.',
    },
  },
  judas: {
    id: 'judas',
    type: 'character',
    name: { en: 'Judas', 'pt-BR': 'Judas' },
    stats: { hp: 2, attack: 1 },
    summary: {
      en: 'Starts with Book of Belial — loves messing with other players’ dice rolls.',
      'pt-BR': 'Começa com Bíblia Satânica (Book of Belial) — adora atrapalhar o dado dos outros.',
    },
  },
  maggy: {
    id: 'maggy',
    type: 'character',
    name: { en: 'Maggy', 'pt-BR': 'Maggy' },
    stats: { hp: 2, attack: 1 },
    summary: {
      en: 'Starts with Yum Heart to prevent damage.',
      'pt-BR': 'Começa com Coração Mordido (Yum Heart) para prevenir dano.',
    },
  },

  // Starting Eternal Items
  the_d6: {
    id: 'the_d6',
    type: 'starting_item',
    name: { en: 'The D6', 'pt-BR': 'O D6' },
    keywords: ['eternal'],
    summary: {
      en: 'Eternal. Tap (↷): Reroll any dice roll before it resolves.',
      'pt-BR': 'Eterno. Vire (↷): Rerole qualquer dado antes dele resolver.',
    },
  },
  book_of_belial: {
    id: 'book_of_belial',
    type: 'starting_item',
    name: { en: 'Book of Belial', 'pt-BR': 'Bíblia Satânica' },
    keywords: ['eternal'],
    summary: {
      en: 'Eternal. Tap (↷): Add or subtract 1 from any dice roll.',
      'pt-BR': 'Eterno. Vire (↷): Adicione ou subtraia 1 de uma rolagem.',
    },
  },
  sleight_of_hand: {
    id: 'sleight_of_hand',
    type: 'starting_item',
    name: { en: 'Sleight of Hand', 'pt-BR': 'Mãos-Ágeis' },
    keywords: ['eternal'],
    summary: {
      en: 'Eternal. Tap (↷): Look at the top 5 cards of a deck and reorder them.',
      'pt-BR': 'Eterno. Vire (↷): Olhe as 5 cartas do topo de um deck e reordene.',
    },
  },
  yum_heart: {
    id: 'yum_heart',
    type: 'starting_item',
    name: { en: 'Yum Heart', 'pt-BR': 'Coração Mordido' },
    keywords: ['eternal'],
    summary: {
      en: 'Eternal. Tap (↷): Prevent the next instance of damage a player or monster would take this turn. Recharges at the end of your turn.',
      'pt-BR': 'Eterno. Vire (↷): Previne o próximo dano em um jogador ou monstro neste turno. Recarrega no fim do seu turno.',
    },
  },

  // Treasures
  meat: {
    id: 'meat',
    type: 'treasure_passive',
    name: { en: 'Meat!', 'pt-BR': 'Carne!' },
    summary: {
      en: 'Passive: +1 to all your attack rolls (clamped between 1 and 6).',
      'pt-BR': 'Passivo: +1 nas suas rolagens de ataque (sempre limitado entre 1 e 6).',
    },
  },
  the_relic: {
    id: 'the_relic',
    type: 'treasure_passive',
    name: { en: 'The Relic', 'pt-BR': 'Relíquia' },
    summary: {
      en: 'Triggered: Whenever any player’s final resolved roll is ①, loot 1.',
      'pt-BR': 'Gatilho: Sempre que o resultado final de qualquer rolagem for ①, compre 1 loot.',
    },
  },
  battery_pack: {
    id: 'battery_pack',
    type: 'treasure_paid',
    name: { en: 'Battery Pack', 'pt-BR': 'Pacote de Baterias' },
    summary: {
      en: 'At the end of your turn, put a counter on this. Paid ($): Remove 2 counters to recharge every item a player controls.',
      'pt-BR': 'No fim do seu turno, coloque 1 marcador aqui. Pago ($): Remova 2 marcadores para recarregar todos os itens de um jogador.',
    },
  },
  guppys_head: {
    id: 'guppys_head',
    type: 'treasure_active',
    name: { en: "Guppy's Head", 'pt-BR': 'Cabeça do Guppy' },
    keywords: ['guppy'],
    summary: {
      en: 'Guppy item. Tap (↷): Target player gives you 1 loot card.',
      'pt-BR': 'Item Guppy. Vire (↷): Um jogador escolhido te dá 1 carta de loot.',
    },
  },
  bum_bo: {
    id: 'bum_bo',
    type: 'treasure_paid',
    name: { en: 'Bum-bo!', 'pt-BR': 'Bum-bo!' },
    summary: {
      en: 'Paid ($): Pay 1¢ to put a counter on this. Counters = Level!',
      'pt-BR': 'Pago ($): Pague 1¢ para colocar 1 marcador. Os marcadores aumentam o Nível dele!',
    },
  },
  mr_boom: {
    id: 'mr_boom',
    type: 'treasure_active',
    name: { en: 'Mr. Boom', 'pt-BR': 'Mr. Boom' },
    summary: {
      en: 'Tap (↷): Deal 1 damage to a monster. Non-Eternal (can be lost on death).',
      'pt-BR': 'Vire (↷): Cause 1 de dano a um monstro. Não é Eterno (pode ser destruído ao morrer).',
    },
  },
  spoon_bender: {
    id: 'spoon_bender',
    type: 'treasure_active',
    name: { en: 'Spoon Bender', 'pt-BR': 'Dobrador de Colher' },
    summary: {
      en: 'Tap (↷): Add 1 to any dice roll.',
      'pt-BR': 'Vire (↷): Adicione 1 a qualquer rolagem de dado.',
    },
  },

  // Loot & Trinkets
  cents_3: {
    id: 'cents_3',
    type: 'loot',
    name: { en: '3 Cents!', 'pt-BR': '3 centavos!' },
    summary: { en: 'Gain 3¢.', 'pt-BR': 'Ganhe 3¢.' },
  },
  cents_4: {
    id: 'cents_4',
    type: 'loot',
    name: { en: '4 Cents!', 'pt-BR': '4 centavos!' },
    summary: { en: 'Gain 4¢.', 'pt-BR': 'Ganhe 4¢.' },
  },
  cents_5: {
    id: 'cents_5',
    type: 'loot',
    name: { en: 'A Nickel!', 'pt-BR': '5 centavos!' },
    summary: { en: 'Gain 5¢.', 'pt-BR': 'Ganhe 5¢.' },
  },
  butter_bean: {
    id: 'butter_bean',
    type: 'loot',
    name: { en: 'Butter Bean!', 'pt-BR': 'Feijão Branco!' },
    summary: {
      en: 'Cancel an active (↷) or paid ($) item effect or a loot card on the stack.',
      'pt-BR': 'Cancela o efeito (↷) ou ($) de um item ou uma carta de loot que esteja na pilha.',
    },
  },
  bomb: {
    id: 'bomb',
    type: 'loot',
    name: { en: 'Bomb!', 'pt-BR': 'Bomba!' },
    summary: {
      en: 'Deal 1 damage to a monster or player.',
      'pt-BR': 'Cause 1 de dano em um monstro ou jogador.',
    },
  },
  lil_battery: {
    id: 'lil_battery',
    type: 'loot',
    name: { en: 'Lil Battery', 'pt-BR': 'Bateria pequena' },
    summary: { en: 'Recharge an item.', 'pt-BR': 'Recarregue um item.' },
  },
  dice_shard: {
    id: 'dice_shard',
    type: 'loot',
    name: { en: 'Dice Shard', 'pt-BR': 'Fragmento de dado' },
    summary: { en: 'Reroll any dice roll.', 'pt-BR': 'Rerole qualquer rolagem de dado.' },
  },
  soul_heart: {
    id: 'soul_heart',
    type: 'loot',
    name: { en: 'Soul Heart', 'pt-BR': 'Coração da alma' },
    summary: {
      en: 'Prevent the next 1 damage a player would take this turn.',
      'pt-BR': 'Previna o próximo 1 de dano que um jogador sofreria neste turno.',
    },
  },
  the_lost_soul: {
    id: 'the_lost_soul',
    type: 'loot',
    name: { en: 'The Lost Soul', 'pt-BR': 'Alma Perdida' },
    souls: 1,
    summary: {
      en: 'When played, becomes a Soul immediately.',
      'pt-BR': 'Quando jogada, vira uma Alma imediatamente.',
    },
  },
  counterfeit_penny: {
    id: 'counterfeit_penny',
    type: 'trinket',
    name: { en: 'Counterfeit Penny', 'pt-BR': 'Moeda falsificada' },
    keywords: ['trinket'],
    summary: {
      en: 'Trinket: Enters play as a passive item. Whenever you gain ¢, gain +1¢.',
      'pt-BR': 'Trinket: Entra em jogo como item passivo. Sempre que ganhar ¢, ganhe +1¢.',
    },
  },
  guppys_hairball: {
    id: 'guppys_hairball',
    type: 'trinket',
    name: { en: "Guppy's Hairball", 'pt-BR': 'Bola de pelo do guppy' },
    keywords: ['trinket', 'guppy'],
    summary: {
      en: 'Trinket + Guppy: Enters play as a Guppy item (counts toward Soul of Guppy!).',
      'pt-BR': 'Trinket + Guppy: Entra em jogo como item Guppy (conta para a Alma do Guppy!).',
    },
  },

  // Monsters & Bosses
  fly: {
    id: 'fly',
    type: 'monster',
    name: { en: 'Fly', 'pt-BR': 'Mosca' },
    stats: { hp: 1, evasion: 2, attack: 1 },
    summary: { en: 'Easy 1 HP monster. Reward: 1¢.', 'pt-BR': 'Monstro fácil de 1 HP. Recompensa: 1¢.' },
  },
  gaper: {
    id: 'gaper',
    type: 'monster',
    name: { en: 'Gaper', 'pt-BR': 'Gaper' },
    stats: { hp: 2, evasion: 4, attack: 1 },
    summary: {
      en: '2 HP, hit on 4+. If killed on a roll of 6, you must attack the Monster Deck again. Reward: 3¢.',
      'pt-BR': '2 HP, acerta com 4+. Se morrer em um 6, você deve atacar o Deck de Monstros de novo. Recompensa: 3¢.',
    },
  },
  big_spider: {
    id: 'big_spider',
    type: 'monster',
    name: { en: 'Big Spider', 'pt-BR': 'Aranha Grande' },
    stats: { hp: 3, evasion: 4, attack: 1 },
    summary: {
      en: '3 HP, hit on 4+. When this dies, the active player may attack the Monster Deck an additional time. Reward: Loot 1.',
      'pt-BR': '3 HP, acerta com 4+. Quando morre, você pode atacar o Deck de Monstros mais uma vez. Recompensa: 1 Loot.',
    },
  },
  monstro: {
    id: 'monstro',
    type: 'boss',
    name: { en: 'Monstro', 'pt-BR': 'Monstro' },
    stats: { hp: 4, evasion: 4, attack: 1 },
    souls: 1,
    summary: { en: 'Boss! 4 HP, hit on 4+. Reward: 6¢ and 1 Soul.', 'pt-BR': 'Chefe! 4 HP, acerta com 4+. Recompensa: 6¢ e 1 Alma.' },
  },
  duke_of_flies: {
    id: 'duke_of_flies',
    type: 'boss',
    name: { en: 'The Duke of Flies', 'pt-BR': 'O Duque das Moscas' },
    stats: { hp: 4, evasion: 3, attack: 1 },
    souls: 1,
    summary: {
      en: 'Boss! 4 HP, hit on 3+. Whenever it would take damage, roll: on 1, prevent it. Reward: Loot 2 and 1 Soul.',
      'pt-BR': 'Chefe! 4 HP, acerta com 3+. Ao levar dano, role o dado: no 1, previne o dano. Recompensa: 2 Loots e 1 Alma.',
    },
  },
  delirium_indomitable: {
    id: 'delirium_indomitable',
    type: 'boss',
    name: { en: 'Dogma', 'pt-BR': 'Dogma' },
    stats: { hp: 4, evasion: 3, attack: 3 },
    summary: {
      en: 'Boss! 4 HP, hit on 3+, 3 ATK. When attacked, discards all other monsters. Reward: +2 Treasure.',
      'pt-BR': 'Chefe! 4 HP, acerta com 3+, 3 ATQ. Ao ser atacado, descarta os outros monstros. Recompensa: +2 Tesouros.',
    },
  },
  moms_heart: {
    id: 'moms_heart',
    type: 'epic_boss',
    name: { en: 'Mom!', 'pt-BR': 'Mamãe!' },
    stats: { hp: 5, evasion: 4, attack: 2 },
    souls: 2,
    summary: {
      en: 'Epic Boss! Worth 2 Souls on 1 card + 1 Treasure.',
      'pt-BR': 'Chefe Épico! Vale 2 Almas em 1 carta + 1 Tesouro.',
    },
  },

  // Events & Curses
  troll_bombs: {
    id: 'troll_bombs',
    type: 'event',
    name: { en: 'Troll Bombs!', 'pt-BR': 'Bombas Troll!' },
    summary: {
      en: 'Event: Take 2 damage! Goes straight to discard.',
      'pt-BR': 'Evento: Sofra 2 de dano! Vai direto para o descarte.',
    },
  },
  curse_of_greed: {
    id: 'curse_of_greed',
    type: 'curse',
    name: { en: 'Curse of Greed', 'pt-BR': 'Maldição da Ganância' },
    keywords: ['curse'],
    summary: {
      en: 'Curse: Give to any player. They lose 4¢ at the end of their turn until they die.',
      'pt-BR': 'Maldição: Escolha um jogador. Ele perde 4¢ no fim do turno até morrer.',
    },
  },
  ambush_fly: {
    id: 'ambush_fly',
    type: 'event',
    name: { en: 'Ambush!', 'pt-BR': 'A Emboscada' },
    keywords: ['ambush'],
    summary: {
      en: 'Forces extra attacks before you can end your turn!',
      'pt-BR': 'Força ataques extras antes de poder encerrar o turno!',
    },
  },

  // Rooms (Horizontal cards!)
  isaacs_blessing: {
    id: 'isaacs_blessing',
    type: 'room',
    name: { en: "Isaac's Blessing", 'pt-BR': 'Bênção do Isaac' },
    isHorizontal: true,
    summary: {
      en: 'Room: Whenever any player rolls a 1 or 6, they may reroll it.',
      'pt-BR': 'Sala: Sempre que alguém rolar 1 ou 6, pode rerolar.',
    },
  },
  eternal_chest_room: {
    id: 'eternal_chest_room',
    type: 'room',
    name: { en: 'Eternal Chest', 'pt-BR': 'Baú Eterno' },
    isHorizontal: true,
    summary: {
      en: 'Room ($): Discard 1 loot card and roll for coins or a free Treasure!',
      'pt-BR': 'Sala ($): Descarte 1 carta de loot e role o dado por moedas ou +1 Tesouro!',
    },
  },

  // Bonus Souls
  soul_of_guppy: {
    id: 'soul_of_guppy',
    type: 'bonus_soul',
    name: { en: 'Soul of Guppy', 'pt-BR': 'Alma do Guppy' },
    souls: 1,
    summary: {
      en: 'Bonus Soul: First player with 2+ Guppy items claims this.',
      'pt-BR': 'Alma Bônus: Primeiro jogador com 2+ itens Guppy ganha esta alma.',
    },
  },
  soul_of_greed: {
    id: 'soul_of_greed',
    type: 'bonus_soul',
    name: { en: 'Soul of Greed', 'pt-BR': 'Alma da Ganância' },
    souls: 1,
    summary: {
      en: 'Bonus Soul: First player to reach 25¢ claims this.',
      'pt-BR': 'Alma Bônus: Primeiro jogador a juntar 25¢ ganha esta alma.',
    },
  },
  soul_of_gluttony: {
    id: 'soul_of_gluttony',
    type: 'bonus_soul',
    name: { en: 'Soul of Gluttony', 'pt-BR': 'Alma da Gula' },
    souls: 1,
    summary: {
      en: 'Bonus Soul: First player with 10+ loot cards in hand claims this.',
      'pt-BR': 'Alma Bônus: Primeiro jogador com 10+ cartas na mão ganha esta alma.',
    },
  },
};

export function getCard(cardId: string): CardDef {
  return CARDS[cardId] ?? CARDS.fly;
}
