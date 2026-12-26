import {
  CardInstance,
  GameLogEntry,
  MatchActionType,
  MatchBoardState,
  MatchStageId,
  MatchStep,
} from '../types/game';
import { getCard } from './cards';
import { sfx } from '../utils/sound';

let seq = 5000;
function uid(prefix: string): string {
  seq += 1;
  return `${prefix}_${seq}`;
}

function inst(
  cardId: string,
  opts: Partial<Omit<CardInstance, 'uid' | 'cardId'>> = {}
): CardInstance {
  return {
    uid: uid(cardId),
    cardId,
    tapped: false,
    damage: 0,
    counters: 0,
    ...opts,
  };
}

function pushLog(board: MatchBoardState, tone: GameLogEntry['tone'], en: string, ptBR: string) {
  board.logs = [{ id: uid('log'), tone, text: { en, 'pt-BR': ptBR } }, ...board.logs.slice(0, 24)];
}

function clearSpeech(board: MatchBoardState) {
  board.seats.cain.speech = null;
  board.seats.judas.speech = null;
  board.seats.maggy.speech = null;
}

export function countSouls(souls: CardInstance[]): number {
  return souls.reduce((acc, s) => acc + (getCard(s.cardId).souls ?? 1), 0);
}

export function createInitialMatchBoard(): MatchBoardState {
  return {
    phase: 'setup',
    activeSeat: 'cain',
    prioritySeat: 'cain',
    turnNumber: 1,
    seats: {
      player: {
        id: 'player',
        name: { en: 'You (Isaac)', 'pt-BR': 'Você (Isaac)' },
        isHuman: true,
        character: inst('isaac', { tapped: true }),
        items: [inst('the_d6')],
        curses: [],
        souls: [],
        hand: [inst('cents_4'), inst('cents_3'), inst('butter_bean')],
        coins: 3,
        hp: 2,
        maxHp: 2,
        attack: 1,
        lootPlaysLeft: 1,
        deadThisTurn: false,
      },
      cain: {
        id: 'cain',
        name: { en: 'Cain', 'pt-BR': 'Cain' },
        character: inst('cain', { tapped: true }),
        items: [inst('sleight_of_hand')],
        curses: [],
        souls: [],
        hand: [inst('cents_3'), inst('bomb'), inst('cents_4')],
        coins: 3,
        hp: 2,
        maxHp: 2,
        attack: 1,
        lootPlaysLeft: 1,
        deadThisTurn: false,
      },
      judas: {
        id: 'judas',
        name: { en: 'Judas', 'pt-BR': 'Judas' },
        character: inst('judas', { tapped: true }),
        items: [inst('book_of_belial')],
        curses: [],
        souls: [],
        hand: [inst('dice_shard'), inst('cents_3'), inst('bomb')],
        coins: 3,
        hp: 2,
        maxHp: 2,
        attack: 1,
        lootPlaysLeft: 1,
        deadThisTurn: false,
      },
      maggy: {
        id: 'maggy',
        name: { en: 'Maggy', 'pt-BR': 'Maggy' },
        character: inst('maggy', { tapped: true }),
        items: [inst('yum_heart')],
        curses: [],
        souls: [],
        hand: [inst('cents_3'), inst('soul_heart'), inst('cents_4')],
        coins: 3,
        hp: 2,
        maxHp: 2,
        attack: 1,
        lootPlaysLeft: 1,
        deadThisTurn: false,
      },
    },
    shopSlots: [inst('meat'), inst('the_relic')],
    monsterSlots: [
      { slotIndex: 0, cards: [inst('fly')] },
      { slotIndex: 1, cards: [inst('gaper')] },
    ],
    roomSlot: inst('eternal_chest_room'),
    bonusSouls: [
      { card: inst('soul_of_guppy'), claimedBy: null },
      { card: inst('soul_of_greed'), claimedBy: null },
      { card: inst('soul_of_gluttony'), claimedBy: null },
    ],
    lootDeckCount: 88,
    treasureDeckCount: 98,
    monsterDeckCount: 98,
    roomDeckCount: 59,
    stack: [],
    combatTargetSlot: null,
    activeBarter: null,
    winner: null,
    logs: [
      {
        id: uid('log'),
        tone: 'info',
        text: {
          en: '4-player table ready! First player to collect 4 Souls wins.',
          'pt-BR': 'Mesa de 4 jogadores pronta! Quem juntar 4 Almas primeiro vence.',
        },
      },
    ],
  };
}

export const MATCH_STEPS: MatchStep[] = [
  {
    id: 'm_welcome',
    stage: 'setup',
    title: { en: 'Welcome to the table!', 'pt-BR': 'Bem-vindo à mesa!' },
    body: {
      en: 'You are Isaac at the bottom. Cain (left), Judas (top), and Maggy (right) are playing with you. First to 4 Souls wins!',
      'pt-BR': 'Você é o Isaac aqui embaixo. Cain (esquerda), Judas (topo) e Maggy (direita) estão jogando com você. Quem fizer 4 Almas vence!',
    },
    tip: {
      en: 'Tip: Hover any card and click the magnifying glass (or right-click) anytime to zoom in.',
      'pt-BR': 'Dica: Passe o mouse em qualquer carta e clique na lupa (ou botão direito) pra ler de perto.',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'center-table',
    preferredSide: 'center',
    ctaLabel: { en: 'Look at Setup', 'pt-BR': 'Ver o Setup' },
  },
  {
    id: 'm_setup_tapped',
    stage: 'setup',
    title: { en: 'Why is everyone tapped?', 'pt-BR': 'Por que os personagens começam virados?' },
    body: {
      en: 'Everyone starts with 3¢, 3 Loot, a ready Eternal Starting Item (The D6), and a TAPPED (↷) Character so nobody plays extra loot before their first turn.',
      'pt-BR': 'Todo mundo começa com 3¢, 3 cartas de Loot, o Item Inicial Eterno pronto (O D6) e o Personagem VIRADO (↷), pra ninguém jogar loot extra antes do próprio turno.',
    },
    tip: {
      en: 'Cain is on the table, and Cain’s special rule says he ALWAYS goes first!',
      'pt-BR': 'Como o Cain está na partida, a regra dele diz que ele SEMPRE começa jogando!',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'seat-cain',
    preferredSide: 'right',
    ctaLabel: { en: 'Watch Cain’s Turn', 'pt-BR': 'Ver turno do Cain' },
  },
  {
    id: 'm_cain_turn',
    stage: 'setup',
    title: { en: 'Cain plays his turn', 'pt-BR': 'Cain jogou o turno dele' },
    body: {
      en: 'Cain recharged, drew 1 Loot, used Sleight of Hand to peek at the top of the Monster Deck, killed the Fly (+1¢), and passed the turn to you!',
      'pt-BR': 'Cain recarregou, comprou 1 Loot, usou Mãos-Ágeis pra espiar o topo do Deck de Monstros, matou a Mosca (+1¢) e passou a vez pra você!',
    },
    tip: {
      en: 'Notice the empty Monster Slot refilled automatically from the Monster Deck.',
      'pt-BR': 'Repare que o espaço vazio do monstro foi reposto na hora pelo Deck de Monstros.',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'seat-cain',
    preferredSide: 'right',
    ctaLabel: { en: 'Start My Turn', 'pt-BR': 'Começar meu turno' },
  },
  {
    id: 'm_recharge',
    stage: 'turn_shop',
    title: { en: 'Start of Turn: Recharge!', 'pt-BR': 'Início do Turno: Recarregar!' },
    body: {
      en: 'It’s your turn! Step 1 is always Recharge — click "Recharge (↻)" to ready Isaac and all your tapped items.',
      'pt-BR': 'É a sua vez! O passo 1 é sempre Recarregar — clique em "Recarregar (↻)" para desvirar o Isaac e seus itens.',
    },
    expectedAction: 'RECHARGE_START',
    anchorId: 'recharge-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_loot_step',
    stage: 'turn_shop',
    title: { en: 'Draw 1 Loot Card', 'pt-BR': 'Compre 1 carta de Loot' },
    body: {
      en: 'Next, click the blue Loot Deck to draw your mandatory start-of-turn card.',
      'pt-BR': 'Agora clique no Deck azul de Loot para comprar sua carta obrigatória do início do turno.',
    },
    expectedAction: 'LOOT_STEP',
    anchorId: 'loot-deck',
    preferredSide: 'top',
  },
  {
    id: 'm_play_4c',
    stage: 'turn_shop',
    title: { en: 'Play your free Loot card', 'pt-BR': 'Jogue seu Loot grátis' },
    body: {
      en: 'On your turn you get 1 free Loot play. Click "4 Cents!" in your hand to jump from 3¢ to 7¢.',
      'pt-BR': 'No seu turno você pode jogar 1 Loot de graça. Clique em "4 centavos!" na sua mão para ir de 3¢ para 7¢.',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'cents_4',
    anchorId: 'hand-card-cents_4',
    preferredSide: 'top',
  },
  {
    id: 'm_tap_isaac_1',
    stage: 'turn_shop',
    title: { en: 'Tap Isaac for a 2nd Loot play', 'pt-BR': 'Vire o Isaac para jogar um 2º Loot' },
    body: {
      en: 'You have 7¢ and Shop items cost 10¢. Click Isaac to tap (↷) him and play an extra Loot card this turn!',
      'pt-BR': 'Você tem 7¢ e itens da Loja custam 10¢. Clique no Isaac para virá-lo (↷) e ganhar +1 jogada de Loot!',
    },
    tip: {
      en: 'Later you can save this tap to play a surprise card during another player’s turn!',
      'pt-BR': 'Em partidas reais, você também pode guardar essa virada pra jogar carta surpresa no turno dos outros!',
    },
    expectedAction: 'TAP_CHARACTER',
    anchorId: 'player-character',
    preferredSide: 'top',
  },
  {
    id: 'm_play_3c',
    stage: 'turn_shop',
    title: { en: 'Hit 10¢!', 'pt-BR': 'Chegue a 10¢!' },
    body: {
      en: 'Play "3 Cents!" from your hand to reach 10¢.',
      'pt-BR': 'Jogue "3 centavos!" da sua mão para completar 10¢.',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'cents_3',
    anchorId: 'hand-card-cents_3',
    preferredSide: 'top',
  },
  {
    id: 'm_buy_meat',
    stage: 'turn_shop',
    title: { en: 'Buy Meat! from the Shop (10¢)', 'pt-BR': 'Compre Carne! na Loja (10¢)' },
    body: {
      en: 'You get 1 Shop purchase per turn when the stack is empty. Click "Meat!" (+1 to attack rolls) to buy it!',
      'pt-BR': 'Você pode fazer 1 compra por turno com a pilha vazia. Clique em "Carne!" (+1 em ataques) para comprar!',
    },
    tip: {
      en: 'You can also buy the blind top card of the Treasure Deck for 10¢.',
      'pt-BR': 'Você também pode comprar a carta fechada do topo do Deck de Tesouro por 10¢.',
    },
    expectedAction: 'BUY_SHOP_SLOT',
    expectedSlot: 0,
    anchorId: 'shop-slot-0',
    preferredSide: 'bottom',
  },
  {
    id: 'm_attack_gaper',
    stage: 'combat_stack',
    title: { en: 'Attack the Gaper!', 'pt-BR': 'Ataque o Gaper!' },
    body: {
      en: 'You get 1 Attack per turn. Click Gaper (2 HP, hit on 4+)! Once combat starts, you fight until one of you dies.',
      'pt-BR': 'Você tem 1 Ataque por turno. Clique no Gaper (2 HP, acerta com 4+)! Começou o combate, é até um dos dois morrer.',
    },
    expectedAction: 'ATTACK_MONSTER_SLOT',
    expectedSlot: 1,
    anchorId: 'monster-slot-1',
    preferredSide: 'bottom',
  },
  {
    id: 'm_roll_gaper_miss',
    stage: 'combat_stack',
    title: { en: 'Roll the Attack Die', 'pt-BR': 'Role o Dado de Ataque' },
    body: {
      en: 'Click "Roll Attack D6" to roll against Gaper’s 4+ evasion.',
      'pt-BR': 'Clique em "Rolar Dado" para tentar tirar 4+ contra o Gaper.',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_d6_reroll',
    stage: 'combat_stack',
    title: { en: 'Rolls wait on the Stack — use The D6!', 'pt-BR': 'O dado espera na Pilha — use O D6!' },
    body: {
      en: 'You rolled a 2 (even with Meat! +1 = 3, still a miss!). Before it resolves and hits you, click The D6 to reroll it!',
      'pt-BR': 'Você tirou 2 (mesmo com Carne! +1 = 3, ainda erra!). Antes do dado resolver e você levar dano, clique em O D6 para rerolar!',
    },
    expectedAction: 'ACTIVATE_ITEM',
    expectedCardId: 'the_d6',
    anchorId: 'player-item-0',
    preferredSide: 'top',
  },
  {
    id: 'm_resolve_gaper_1',
    stage: 'combat_stack',
    title: { en: 'Resolve the Stack!', 'pt-BR': 'Resolva a Pilha!' },
    body: {
      en: 'Nobody else responds. Click "Pass / Resolve Top" — The D6 rerolls into a 3, and Meat! adds +1 making it 4 (HIT)!',
      'pt-BR': 'Ninguém respondeu. Clique em "Passar / Resolver Topo" — O D6 rerola pra 3, e Carne! soma +1 virando 4 (ACERTO)!',
    },
    tip: {
      en: 'Dice rolls are ALWAYS clamped between 1 and 6 (a 6 + 1 stays 6; a 1 - 1 stays 1).',
      'pt-BR': 'Rolagens SEMPRE travam entre 1 e 6 (6 + 1 continua 6; 1 - 1 continua 1).',
    },
    expectedAction: 'PASS_PRIORITY',
    anchorId: 'pass-priority-btn',
    preferredSide: 'bottom',
  },
  {
    id: 'm_finish_gaper',
    stage: 'combat_stack',
    title: { en: 'Finish Gaper (1 HP left)', 'pt-BR': 'Finalize o Gaper (falta 1 HP)' },
    body: {
      en: 'Click "Roll Attack D6" again to finish Gaper, grab 3¢, and pass the turn to Judas and Maggy!',
      'pt-BR': 'Clique em "Rolar Dado" de novo para matar o Gaper, pegar 3¢ e passar o turno para Judas e Maggy!',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_bots_round',
    stage: 'combat_stack',
    title: { en: 'Judas & Maggy took their turns!', 'pt-BR': 'Judas e Maggy jogaram!' },
    body: {
      en: 'Judas attacked the Boss Monstro, left him at 1 HP, and died! Maggy used Yum Heart to stay safe and passed. Now it’s your turn — Monstro is wide open at 1 HP for 1 Soul!',
      'pt-BR': 'Judas atacou o chefe Monstro, deixou ele com 1 de vida e morreu! Maggy usou Coração Mordido, passou a vez, e agora o Monstro está dando sopa com 1 HP valendo 1 Alma!',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'monster-slot-0',
    preferredSide: 'bottom',
    ctaLabel: { en: 'Attack Monstro!', 'pt-BR': 'Atacar o Monstro!' },
  },
  {
    id: 'm_monstro_roll',
    stage: 'combat_stack',
    title: { en: 'Roll for Soul #1!', 'pt-BR': 'Role pela Alma #1!' },
    body: {
      en: 'Click "Roll Attack D6" against Monstro (1 HP left, 4+ to hit). Watch what Judas does!',
      'pt-BR': 'Clique em "Rolar Dado" contra o Monstro (1 HP, 4+ pra acertar). Olha o que o Judas vai fazer!',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_judas_belial_tap',
    stage: 'combat_stack',
    title: { en: 'Judas sabotaged your roll!', 'pt-BR': 'Judas sabotou seu dado!' },
    body: {
      en: 'You rolled 4, and Judas jumped onto the Stack with Book of Belial (-1, turning your 4 into a 3 miss!). You have 0 free loots left — tap Isaac (↷) so you can answer with Butter Bean!',
      'pt-BR': 'Você tirou 4 e o Judas jogou Bíblia Satânica (-1, virando erro!) no topo da Pilha! Como você não tem loot grátis, vire o Isaac (↷) pra responder com Feijão Branco!',
    },
    expectedAction: 'TAP_CHARACTER',
    anchorId: 'player-character',
    preferredSide: 'top',
  },
  {
    id: 'm_play_butter_bean',
    stage: 'combat_stack',
    title: { en: 'Cancel it with Butter Bean!', 'pt-BR': 'Cancele com Feijão Branco!' },
    body: {
      en: 'Click "Butter Bean!" in your hand! It goes on the VERY TOP of the Stack so it resolves BEFORE Book of Belial.',
      'pt-BR': 'Clique em "Feijão Branco!" na sua mão! Ele entra no TOPO da Pilha e resolve ANTES da Bíblia Satânica.',
    },
    tip: {
      en: 'The Stack is LIFO (Last In, First Out): whoever reacts last resolves first.',
      'pt-BR': 'A Pilha funciona de cima pra baixo: a última carta jogada sempre resolve primeiro.',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'butter_bean',
    anchorId: 'hand-card-butter_bean',
    preferredSide: 'top',
  },
  {
    id: 'm_resolve_butter_bean',
    stage: 'combat_stack',
    title: { en: 'Resolve Butter Bean! & Claim Soul #1', 'pt-BR': 'Resolva o Feijão Branco! e pegue a Alma #1' },
    body: {
      en: 'Click "Pass / Resolve Top"! Butter Bean cancels Book of Belial, your 4 hits Monstro, and you claim your first Soul!',
      'pt-BR': 'Clique em "Passar / Resolver Topo"! O Feijão Branco cancela o livro do Judas, seu 4 acerta o Monstro e você ganha sua 1ª Alma!',
    },
    expectedAction: 'PASS_PRIORITY',
    anchorId: 'pass-priority-btn',
    preferredSide: 'bottom',
  },
  {
    id: 'm_duke_roll_miss',
    stage: 'tricks_death',
    title: { en: 'Next Round: 1 HP vs 1 HP Boss!', 'pt-BR': 'Próxima Rodada: 1 HP vs 1 HP!' },
    body: {
      en: 'Next round you are fighting Duke of Flies — both of you are at 1 HP! Click "Roll Attack D6".',
      'pt-BR': 'Na rodada seguinte você está contra O Duque das Moscas — os dois com 1 de vida! Clique em "Rolar Dado".',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_bomb_fizzle',
    stage: 'tricks_death',
    title: { en: 'Fatal 1! Save yourself with Bomb!', 'pt-BR': 'Tirou 1 fatal! Salve-se com Bomba!' },
    body: {
      en: 'If that 1 resolves, you die! Play "Bomb!" on top of the Stack — it kills Duke of Flies FIRST, ending combat and making your missed roll FIZZLE harmlessly!',
      'pt-BR': 'Se esse 1 resolver, você morre! Jogue "Bomba!" em cima na Pilha — ela mata o Duque PRIMEIRO, encerra o combate e o erro FALHA (fizzle) sem te dar dano!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'bomb',
    anchorId: 'hand-card-bomb',
    preferredSide: 'top',
  },
  {
    id: 'm_resolve_bomb_fizzle',
    stage: 'tricks_death',
    title: { en: 'Watch the fatal miss fizzle!', 'pt-BR': 'Veja o erro fatal falhar!' },
    body: {
      en: 'Click "Pass / Resolve Top" to blow up Duke of Flies, survive at 1 HP, and claim Soul #2!',
      'pt-BR': 'Clique em "Passar / Resolver Topo" pra explodir o Duque, sobreviver com 1 HP e conquistar a Alma #2!',
    },
    expectedAction: 'PASS_PRIORITY',
    anchorId: 'pass-priority-btn',
    preferredSide: 'bottom',
  },
  {
    id: 'm_deck_event_troll',
    stage: 'tricks_death',
    title: { en: 'Attack the Monster Deck (blind!)', 'pt-BR': 'Ataque o Deck de Monstros (no escuro!)' },
    body: {
      en: 'You can also attack the face-down Monster Deck instead of a face-up slot. Click the dark Monster Deck to see what happens when you flip an Event!',
      'pt-BR': 'Você também pode atacar o Deck fechado de Monstros. Clique no Deck escuro para ver o que acontece quando sai um Evento!',
    },
    expectedAction: 'ATTACK_MONSTER_DECK',
    anchorId: 'monster-deck',
    preferredSide: 'bottom',
  },
  {
    id: 'm_soul_heart_prevent',
    stage: 'tricks_death',
    title: { en: 'Event: Troll Bombs! (2 damage)', 'pt-BR': 'Evento: Bombas Troll! (2 de dano)' },
    body: {
      en: 'Events trigger immediately and go to discard. Play "Soul Heart" to prevent 1 of the 2 damage (a Replacement Effect — never uses the stack again). With 1 HP, the remaining 1 damage will still kill you!',
      'pt-BR': 'Eventos ativam na hora e vão pro descarte. Jogue "Coração da alma" para prevenir 1 dos 2 de dano (substituição fora da pilha). Com 1 HP, o outro 1 ainda vai te matar!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'soul_heart',
    anchorId: 'hand-card-soul_heart',
    preferredSide: 'top',
  },
  {
    id: 'm_death_penalty',
    stage: 'tricks_death',
    title: { en: 'You died! Pay the Death Penalty', 'pt-BR': 'Você morreu! Pague a Penalidade de Morte' },
    body: {
      en: 'When you die: destroy 1 non-Eternal item, discard 1 loot, lose 1¢, and tap everything. The D6 is ETERNAL (safe!), so click "Mr. Boom" to sacrifice it.',
      'pt-BR': 'Ao morrer: destrua 1 item não-Eterno, descarte 1 loot, perca 1¢ e vire tudo. O D6 é ETERNO (intocável!), então clique em "Mr. Boom" para sacrificá-lo.',
    },
    tip: {
      en: 'Because you died on your turn, your turn ends — and at end of turn ALL players and monsters heal to full HP!',
      'pt-BR': 'Como morreu no seu turno, a vez passa — e no fim de todo turno TODOS os jogadores e monstros curam a vida toda!',
    },
    expectedAction: 'CHOOSE_DEATH_PENALTY',
    expectedCardId: 'mr_boom',
    anchorId: 'player-item-1',
    preferredSide: 'top',
  },
  {
    id: 'm_trinket_play',
    stage: 'advanced',
    title: { en: 'Trinkets: Loot that becomes an Item', 'pt-BR': 'Trinkets: Loot que vira Item na mesa' },
    body: {
      en: 'Click "Counterfeit Penny" in your hand! Trinkets are played as Loot, then stay on your board as Silver Passive Items (+1¢ whenever you gain ¢).',
      'pt-BR': 'Clique em "Moeda falsificada" na sua mão! Trinkets são jogados como Loot e ficam na mesa como Itens Passivos (+1¢ sempre que ganhar moedas).',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'counterfeit_penny',
    anchorId: 'hand-card-counterfeit_penny',
    preferredSide: 'top',
  },
  {
    id: 'm_paid_tapped',
    stage: 'advanced',
    title: { en: 'Paid ($) abilities work even while tapped!', 'pt-BR': 'Habilidades Pagas ($) funcionam mesmo viradas!' },
    body: {
      en: 'Look at Battery Pack — it’s TAPPED (↷) with 2 counters (★ 2). Click it anyway! Paid ($) abilities ignore tap state and recharge ALL your items!',
      'pt-BR': 'Olha o Pacote de Baterias — está VIRADO (↷) com 2 marcadores (★ 2). Clique nele mesmo assim! Custos ($) ignoram estar virado e recarregam TODOS os seus itens!',
    },
    expectedAction: 'ACTIVATE_PAID_ITEM',
    expectedCardId: 'battery_pack',
    anchorId: 'player-item-1',
    preferredSide: 'top',
  },
  {
    id: 'm_cover_and_curse',
    stage: 'advanced',
    title: { en: 'Covered Monsters, Curses & Indomitable', 'pt-BR': 'Monstro Coberto, Maldição e Indomável' },
    body: {
      en: 'Attacking the Monster Deck puts new monsters ON TOP of a slot (covering the one underneath, which pauses its effects). Meanwhile, you flipped "Curse of Greed" — send it to Judas! He’ll lose 4¢ every turn until he dies.',
      'pt-BR': 'Atacar o Deck de Monstros coloca o novo monstro EM CIMA de um espaço (o de baixo fica "Coberto" e inativo). Além disso, saiu "Maldição da Ganância" — mande ela pro Judas! Ele perde 4¢ todo turno até morrer.',
    },
    tip: {
      en: 'Notice Dogma (Indomitable) also opened a 3rd permanent Monster Slot instead of covering!',
      'pt-BR': 'Repare que o Dogma (Indomável) também abriu um 3º espaço permanente de monstro em vez de cobrir!',
    },
    expectedAction: 'ASSIGN_CURSE',
    anchorId: 'seat-judas',
    preferredSide: 'bottom',
  },
  {
    id: 'm_room_barter',
    stage: 'advanced',
    title: { en: 'Rooms (Requiem) & Bartering', 'pt-BR': 'Salas (Requiem) e Barganha' },
    body: {
      en: 'Click the active Room ("Eternal Chest") to roll for a free Treasure — and Judas will offer you a Barter deal!',
      'pt-BR': 'Clique na Sala ativa ("Baú Eterno") pra rolar por um Tesouro grátis — e o Judas vai te propor uma Barganha!',
    },
    expectedAction: 'ACTIVATE_ROOM',
    anchorId: 'room-slot',
    preferredSide: 'left',
  },
  {
    id: 'm_accept_barter',
    stage: 'advanced',
    title: { en: 'Accept the off-stack Barter deal', 'pt-BR': 'Aceite a Barganha fora da pilha' },
    body: {
      en: 'Bartering happens anytime and NEVER uses the stack. Only ¢ and non-binding favors can be traded — and coins given in a Barter do NOT trigger Counterfeit Penny!',
      'pt-BR': 'Barganha acontece a qualquer hora e NUNCA usa a pilha. Só vale trocar ¢ e promessas não-obrigatórias — e moedas de Barganha NÃO ativam a Moeda Falsificada!',
    },
    expectedAction: 'ACCEPT_BARTER',
    anchorId: 'accept-barter-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_swap_room',
    stage: 'advanced',
    title: { en: 'End of Turn: Swap the Room!', 'pt-BR': 'Fim do Turno: Troque a Sala!' },
    body: {
      en: 'Whenever a monster died during your turn, you may discard the Room at End Phase to reveal a new one. Click "Swap Room"!',
      'pt-BR': 'Sempre que um monstro morreu no seu turno, você pode descartar a Sala no fim do turno para revelar outra. Clique em "Trocar Sala"!',
    },
    expectedAction: 'DISCARD_ROOM',
    anchorId: 'discard-room-btn',
    preferredSide: 'left',
  },
  {
    id: 'm_guppy_trinket',
    stage: 'victory',
    title: { en: 'Final Turn: Trigger a Bonus Soul!', 'pt-BR': 'Turno Final: Dispare uma Alma Bônus!' },
    body: {
      en: 'You already have Guppy’s Head (1/2 Guppy items). Play "Guppy’s Hairball" to reach 2 Guppy items and unlock Soul of Guppy!',
      'pt-BR': 'Você já tem a Cabeça do Guppy (1/2 itens Guppy). Jogue "Bola de pelo do guppy" pra chegar em 2 itens Guppy e liberar a Alma do Guppy!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'guppys_hairball',
    anchorId: 'hand-card-guppys_hairball',
    preferredSide: 'top',
  },
  {
    id: 'm_claim_guppy',
    stage: 'victory',
    title: { en: 'Claim Soul of Guppy (Soul #3!)', 'pt-BR': 'Pegue a Alma do Guppy (Alma #3!)' },
    body: {
      en: 'Click the glowing "Soul of Guppy" Bonus Soul! Once claimed, it’s yours even if you lose your Guppy items later.',
      'pt-BR': 'Clique na Alma Bônus "Alma do Guppy" brilhando! Depois que você pega, ela é sua mesmo se perder os itens depois.',
    },
    expectedAction: 'CLAIM_BONUS_SOUL',
    expectedCardId: 'soul_of_guppy',
    anchorId: 'bonus-soul-soul_of_guppy',
    preferredSide: 'left',
  },
  {
    id: 'm_win_mom',
    stage: 'victory',
    title: { en: 'Finish Mom! (2 Souls) — Win the Game!', 'pt-BR': 'Finalize Mamãe! (2 Almas) — Vença o Jogo!' },
    body: {
      en: 'Epic Boss Mom! has 1 HP left and is worth 2 Souls on 1 card! Tap Bomb! in your hand to defeat her — remember: on YOUR turn, you ALWAYS get the monster’s rewards and souls even if someone else deals the killing blow!',
      'pt-BR': 'O Chefe Épico Mamãe! tem 1 HP restante e vale 2 Almas em 1 carta! Clique em "Bomba!" na sua mão pra derrotá-la — lembre: no SEU turno, você SEMPRE ganha as almas e recompensas, mesmo se outro jogador der o golpe final!',
    },
    tip: {
      en: 'The instant anyone reaches 4+ Souls, the game ends immediately!',
      'pt-BR': 'No instante em que alguém chega em 4+ Almas, a partida acaba imediatamente!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'bomb',
    anchorId: 'hand-card-bomb',
    preferredSide: 'top',
  },
];

export function getStageStartStepIndex(stage: MatchStageId): number {
  const idx = MATCH_STEPS.findIndex((s) => s.stage === stage);
  return idx >= 0 ? idx : 0;
}

export function buildBoardForStep(targetStepIndex: number): MatchBoardState {
  let board = createInitialMatchBoard();
  for (let i = 0; i < targetStepIndex; i += 1) {
    const step = MATCH_STEPS[i];
    const res = executeMatchStep(board, i, step.expectedAction, step.expectedCardId, step.expectedSlot, true);
    board = res.board;
  }
  return board;
}

export function executeMatchStep(
  prevBoard: MatchBoardState,
  stepIndex: number,
  action: MatchActionType,
  cardId?: string,
  slotIndex?: number,
  silent = false
): { board: MatchBoardState; completed: boolean } {
  const step = MATCH_STEPS[stepIndex];
  if (!step) return { board: prevBoard, completed: false };
  if (action !== step.expectedAction) return { board: prevBoard, completed: false };
  if (step.expectedCardId && cardId && cardId !== step.expectedCardId) return { board: prevBoard, completed: false };
  if (typeof step.expectedSlot === 'number' && typeof slotIndex === 'number' && slotIndex !== step.expectedSlot) {
    return { board: prevBoard, completed: false };
  }

  const board: MatchBoardState = JSON.parse(JSON.stringify(prevBoard));
  clearSpeech(board);
  const play = (fn: () => void) => {
    if (!silent) fn();
  };

  switch (step.id) {
    case 'm_welcome':
      play(() => sfx.cardPlay());
      return { board, completed: true };
    case 'm_setup_tapped': {
      play(() => sfx.dice());
      board.seats.cain.character.tapped = false;
      board.seats.cain.items[0].tapped = true;
      board.seats.cain.coins += 1;
      board.lootDeckCount -= 1;
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards = [inst('big_spider')];
      board.seats.cain.speech = {
        en: 'Peeked top 5 with Sleight of Hand & squashed Fly (+1¢). Your turn, Isaac!',
        'pt-BR': 'Espiei o topo com Mãos-Ágeis e matei a Mosca (+1¢). Sua vez, Isaac!',
      };
      pushLog(board, 'action', 'Cain recharged, used Sleight of Hand, killed Fly (+1¢), and passed turn.', 'Cain recarregou, usou Mãos-Ágeis, matou a Mosca (+1¢) e passou a vez.');
      return { board, completed: true };
    }
    case 'm_cain_turn':
      play(() => sfx.stepDone());
      board.activeSeat = 'player';
      board.prioritySeat = 'player';
      board.phase = 'start_recharge';
      return { board, completed: true };
    case 'm_recharge':
      play(() => sfx.tap());
      board.seats.player.character.tapped = false;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.phase = 'start_loot';
      pushLog(board, 'action', 'You recharged Isaac and all your items.', 'Você recarregou Isaac e todos os seus itens.');
      return { board, completed: true };
    case 'm_loot_step':
      play(() => sfx.cardPlay());
      board.lootDeckCount -= 1;
      board.seats.player.hand.push(inst('bomb'));
      board.phase = 'action';
      pushLog(board, 'action', 'Start Phase: Looted 1 card (Bomb!).', 'Fase Inicial: Comprou 1 carta (Bomba!).');
      return { board, completed: true };
    case 'm_play_4c':
      play(() => sfx.coin());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'cents_4');
      board.seats.player.coins += 4;
      board.seats.player.lootPlaysLeft = 0;
      pushLog(board, 'action', 'Played 4 Cents! (Free Loot) → 7¢.', 'Jogou 4 centavos! (Loot grátis) → 7¢.');
      return { board, completed: true };
    case 'm_tap_isaac_1':
      play(() => sfx.tap());
      board.seats.player.character.tapped = true;
      board.seats.player.lootPlaysLeft = 1;
      pushLog(board, 'action', 'Tapped Isaac (↷) for +1 Loot Play.', 'Virou Isaac (↷) para +1 jogada de Loot.');
      return { board, completed: true };
    case 'm_play_3c':
      play(() => sfx.coin());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'cents_3');
      board.seats.player.coins += 3;
      board.seats.player.lootPlaysLeft = 0;
      pushLog(board, 'action', 'Played 3 Cents! → 10¢.', 'Jogou 3 centavos! → 10¢.');
      return { board, completed: true };
    case 'm_buy_meat': {
      play(() => sfx.stepDone());
      const bought = board.shopSlots[0];
      if (bought) {
        board.seats.player.coins -= 10;
        board.seats.player.items.push(bought);
        board.treasureDeckCount -= 1;
        board.shopSlots[0] = inst('spoon_bender');
      }
      pushLog(board, 'action', 'Bought Meat! (10¢). Shop refilled with Spoon Bender.', 'Comprou Carne! (10¢). Loja reposta com Dobrador de Colher.');
      return { board, completed: true };
    }
    case 'm_attack_gaper':
      play(() => sfx.cardPlay());
      board.phase = 'combat';
      board.combatTargetSlot = 1;
      pushLog(board, 'combat', 'Attacked Gaper (2 HP, 4+ evasion)!', 'Atacou o Gaper (2 HP, esquiva 4+)!');
      return { board, completed: true };
    case 'm_roll_gaper_miss':
      play(() => sfx.dice());
      board.stack.push({
        id: uid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs Gaper', 'pt-BR': 'Dado de Ataque vs Gaper' },
        description: {
          en: 'Rolled 2 (+1 Meat! = 3 — misses 4+!). Waiting on the Stack before resolving.',
          'pt-BR': 'Tirou 2 (+1 Carne! = 3 — erra 4+!). Esperando na Pilha antes de resolver.',
        },
        diceValue: 2,
        diceStep: 3,
        diceTargetEvasion: 4,
      });
      pushLog(board, 'stack', 'Rolled 2 vs Gaper (on the Stack).', 'Tirou 2 contra o Gaper (na Pilha).');
      return { board, completed: true };
    case 'm_d6_reroll':
      play(() => sfx.tap());
      board.seats.player.items[0].tapped = true;
      board.stack.push({
        id: uid('stk'),
        kind: 'ability',
        controller: 'player',
        cardId: 'the_d6',
        title: { en: 'The D6 (↷): Reroll Attack Die', 'pt-BR': 'O D6 (↷): Rerolar Dado' },
        description: {
          en: 'Placed on TOP of the Stack! Resolves before the 2 can hit you.',
          'pt-BR': 'Colocado no TOPO da Pilha! Resolve antes do 2 te causar dano.',
        },
      });
      return { board, completed: true };
    case 'm_resolve_gaper_1': {
      play(() => sfx.hit());
      board.stack = [];
      const gaper = board.monsterSlots[1].cards[0];
      if (gaper) gaper.damage = 1;
      pushLog(board, 'combat', 'The D6 rerolled 2 → 3 (+1 Meat! = 4 HIT!). Gaper is at 1 HP.', 'O D6 rerolou 2 → 3 (+1 Carne! = 4 ACERTO!). Gaper caiu para 1 HP.');
      return { board, completed: true };
    }
    case 'm_finish_gaper':
      play(() => sfx.stepDone());
      board.seats.player.coins += 3;
      board.combatTargetSlot = null;
      board.phase = 'action';
      board.turnNumber = 2;
      board.seats.judas.character.tapped = true;
      board.seats.judas.coins = 2;
      board.seats.judas.speech = {
        en: 'Ugh, Monstro killed me with 1 HP left! Don’t you dare steal my kill…',
        'pt-BR': 'Agh, o Monstro me matou faltando 1 HP! Nem pense em roubar meu chefe…',
      };
      board.seats.maggy.items[0].tapped = true;
      board.seats.maggy.speech = {
        en: 'Healed with Yum Heart and passed. Go for it, Isaac!',
        'pt-BR': 'Me curei com Coração Mordido e passei. Vai lá, Isaac!',
      };
      board.monsterSlots[0].cards = [inst('monstro', { damage: 3 })];
      board.monsterSlots[1].cards = [inst('big_spider')];
      board.seats.player.character.tapped = false;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.seats.player.lootPlaysLeft = 0;
      pushLog(board, 'combat', 'Rolled 6 (+1 clamped to 6!) and killed Gaper (+3¢). Judas left Monstro at 1 HP!', 'Tirou 6 (+1 travado em 6!) e matou Gaper (+3¢). Judas deixou Monstro com 1 HP!');
      return { board, completed: true };
    case 'm_bots_round':
      play(() => sfx.cardPlay());
      board.phase = 'combat';
      board.combatTargetSlot = 0;
      return { board, completed: true };
    case 'm_monstro_roll':
      play(() => sfx.dice());
      board.stack.push({
        id: uid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs Monstro', 'pt-BR': 'Dado de Ataque vs Monstro' },
        description: { en: 'Rolled 4 (meets 4+ Evasion!).', 'pt-BR': 'Tirou 4 (atinge Esquiva 4+!).' },
        diceValue: 4,
        diceStep: 3,
        diceTargetEvasion: 4,
      });
      board.seats.judas.items[0].tapped = true;
      board.seats.judas.speech = {
        en: 'Not so fast! Book of Belial: -1 to your roll!',
        'pt-BR': 'Nem pensar! Bíblia Satânica: -1 na sua rolagem!',
      };
      board.stack.push({
        id: uid('stk'),
        kind: 'ability',
        controller: 'judas',
        cardId: 'book_of_belial',
        title: { en: 'Judas: Book of Belial (-1)', 'pt-BR': 'Judas: Bíblia Satânica (-1)' },
        description: {
          en: 'Turns your 4 into a 3 MISS unless you cancel it!',
          'pt-BR': 'Transforma seu 4 em 3 ERRO se você não cancelar!',
        },
      });
      pushLog(board, 'danger', 'Judas responded with Book of Belial (-1) on top of the Stack!', 'Judas respondeu com Bíblia Satânica (-1) no topo da Pilha!');
      return { board, completed: true };
    case 'm_judas_belial_tap':
      play(() => sfx.tap());
      board.seats.player.character.tapped = true;
      board.seats.player.lootPlaysLeft = 1;
      return { board, completed: true };
    case 'm_play_butter_bean':
      play(() => sfx.cardPlay());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'butter_bean');
      board.seats.player.lootPlaysLeft = 0;
      board.stack.push({
        id: uid('stk'),
        kind: 'loot',
        controller: 'player',
        cardId: 'butter_bean',
        title: { en: 'Butter Bean! → Cancel Book of Belial', 'pt-BR': 'Feijão Branco! → Cancelar Bíblia Satânica' },
        description: {
          en: 'Top of the Stack! Resolves FIRST and cancels Judas’s Book.',
          'pt-BR': 'Topo da Pilha! Resolve PRIMEIRO e cancela o livro do Judas.',
        },
      });
      return { board, completed: true };
    case 'm_resolve_butter_bean':
      play(() => sfx.soul());
      board.stack = [];
      board.seats.player.souls.push(inst('monstro'));
      board.seats.player.coins += 6;
      board.seats.judas.speech = { en: 'Nooo! My Monstro!!', 'pt-BR': 'Nããão! Meu Monstro!!' };
      board.turnNumber = 3;
      board.phase = 'combat';
      board.combatTargetSlot = 0;
      board.seats.player.hp = 1;
      board.seats.player.character.tapped = false;
      board.seats.player.lootPlaysLeft = 1;
      board.seats.player.items = [inst('the_d6'), inst('mr_boom'), inst('meat')];
      board.seats.player.hand = [inst('bomb'), inst('soul_heart'), inst('cents_3')];
      board.monsterSlots[0].cards = [inst('duke_of_flies', { damage: 3 })];
      pushLog(board, 'soul', 'Butter Bean! canceled Book of Belial — Monstro defeated (+6¢, Soul #1)!', 'Feijão Branco! cancelou o livro — Monstro derrotado (+6¢, Alma #1)!');
      return { board, completed: true };
    case 'm_duke_roll_miss':
      play(() => sfx.dice());
      board.stack.push({
        id: uid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Fatal Miss vs Duke of Flies!', 'pt-BR': 'Erro Fatal vs Duque das Moscas!' },
        description: {
          en: 'Rolled 1 (misses 3+)! If this resolves, Duke deals 1 lethal damage to you.',
          'pt-BR': 'Tirou 1 (erra 3+)! Se resolver, o Duque te dá 1 de dano letal.',
        },
        diceValue: 1,
        diceStep: 3,
        diceTargetEvasion: 3,
      });
      return { board, completed: true };
    case 'm_bomb_fizzle':
      play(() => sfx.cardPlay());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'bomb');
      board.seats.player.lootPlaysLeft = 0;
      board.stack.push({
        id: uid('stk'),
        kind: 'damage',
        controller: 'player',
        cardId: 'bomb',
        title: { en: 'Bomb! → 1 Damage to Duke of Flies', 'pt-BR': 'Bomba! → 1 de Dano no Duque' },
        description: { en: 'Resolves FIRST on top of the fatal 1!', 'pt-BR': 'Resolve PRIMEIRO em cima do 1 fatal!' },
      });
      return { board, completed: true };
    case 'm_resolve_bomb_fizzle':
      play(() => sfx.soul());
      board.stack = [];
      board.seats.player.souls.push(inst('duke_of_flies'));
      board.monsterSlots[0].cards = [inst('big_spider', { damage: 2 })];
      board.combatTargetSlot = null;
      board.phase = 'action';
      board.seats.player.lootPlaysLeft = 1;
      board.seats.cain.speech = { en: 'Nice bomb! The fatal miss fizzled!', 'pt-BR': 'Boa bomba! O erro fatal falhou (fizzle)!' };
      pushLog(board, 'soul', 'Bomb! killed Duke of Flies! Fatal 1 fizzled — Soul #2 claimed!', 'Bomba! matou O Duque! O 1 fatal falhou — Alma #2 conquistada!');
      return { board, completed: true };
    case 'm_deck_event_troll':
      play(() => sfx.hit());
      board.monsterDeckCount -= 1;
      board.stack.push({
        id: uid('stk'),
        kind: 'event',
        controller: 'game',
        cardId: 'troll_bombs',
        title: { en: 'Event: Troll Bombs! (2 Damage)', 'pt-BR': 'Evento: Bombas Troll! (2 de Dano)' },
        description: { en: 'Deals 2 damage to you! Events go straight to discard.', 'pt-BR': 'Causa 2 de dano em você! Eventos vão direto pro descarte.' },
      });
      pushLog(board, 'danger', 'Monster Deck flipped Event: Troll Bombs! (2 damage).', 'Deck de Monstros revelou Evento: Bombas Troll! (2 de dano).');
      return { board, completed: true };
    case 'm_soul_heart_prevent':
      play(() => sfx.death());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'soul_heart');
      board.stack = [];
      board.seats.player.hp = 0;
      board.seats.player.deadThisTurn = true;
      pushLog(board, 'danger', 'Soul Heart prevented 1 damage (2 → 1), but at 1 HP you still died! Pay Death Penalty.', 'Coração da alma preveniu 1 de dano (2 → 1), mas com 1 HP você morreu! Pague a Penalidade.');
      return { board, completed: true };
    case 'm_death_penalty':
      play(() => sfx.stepDone());
      board.seats.player.items = [
        inst('the_d6', { tapped: true }),
        inst('battery_pack', { tapped: true, counters: 2 }),
        inst('meat'),
      ];
      board.seats.player.coins = Math.max(0, board.seats.player.coins - 1);
      board.seats.player.hp = board.seats.player.maxHp;
      board.seats.player.deadThisTurn = false;
      board.seats.player.character.tapped = false;
      board.seats.player.lootPlaysLeft = 1;
      board.monsterSlots.forEach((s) => s.cards.forEach((c) => (c.damage = 0)));
      board.seats.player.hand = [inst('counterfeit_penny'), inst('guppys_hairball'), inst('bomb')];
      board.turnNumber = 4;
      board.phase = 'action';
      pushLog(board, 'info', 'Death Penalty paid (Mr. Boom destroyed; The D6 stayed safe as Eternal!). End of turn: everyone healed to full HP!', 'Penalidade paga (Mr. Boom destruído; O D6 ficou salvo por ser Eterno!). Fim do turno: todos curaram HP total!');
      return { board, completed: true };
    case 'm_trinket_play':
      play(() => sfx.cardPlay());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'counterfeit_penny');
      board.seats.player.items.push(inst('counterfeit_penny'));
      pushLog(board, 'action', 'Counterfeit Penny entered play as a Silver Passive Item (+1¢ on coin gains)!', 'Moeda falsificada entrou na mesa como Item Passivo (+1¢ ao ganhar moedas)!');
      return { board, completed: true };
    case 'm_paid_tapped': {
      play(() => sfx.tap());
      const bp = board.seats.player.items.find((i) => i.cardId === 'battery_pack');
      if (bp) bp.counters = 0;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.monsterSlots[0].cards.push(inst('fly'));
      board.monsterSlots.push({ slotIndex: 2, indomitableExpanded: true, cards: [inst('delirium_indomitable')] });
      pushLog(board, 'action', 'Paid ($) Battery Pack worked while tapped — recharged all items! Fly covered Slot 1 and Dogma (Indomitable) opened Slot 3!', 'Pacote de Baterias ($) funcionou virado — recarregou tudo! Mosca cobriu Espaço 1 e Dogma (Indomável) abriu o Espaço 3!');
      return { board, completed: true };
    }
    case 'm_cover_and_curse':
      play(() => sfx.cancel());
      board.seats.judas.curses.push(inst('curse_of_greed'));
      board.seats.judas.speech = { en: 'Curse of Greed on me?! -4¢ every turn?!', 'pt-BR': 'Maldição da Ganância em mim?! -4¢ todo turno?!' };
      pushLog(board, 'danger', 'Assigned Curse of Greed to Judas! (Discarded only when he dies).', 'Enviou Maldição da Ganância para Judas! (Só sai quando ele morrer).');
      return { board, completed: true };
    case 'm_room_barter':
      play(() => sfx.dice());
      board.seats.player.items.push(inst('guppys_head'));
      board.activeBarter = {
        active: true,
        askCoins: 3,
        message: {
          en: 'Pay me 3¢ right now and I promise I won’t ruin your next roll with Dice Shard!',
          'pt-BR': 'Me dá 3¢ agora que eu prometo não estragar seu próximo dado com Fragmento de Dado!',
        },
        promise: { en: 'Non-binding promise', 'pt-BR': 'Promessa não-obrigatória' },
      };
      pushLog(board, 'action', 'Room Eternal Chest rolled 6 → Gained Guppy’s Head! Judas proposed a Barter deal.', 'Sala Baú Eterno rolou 6 → Ganhou Cabeça do Guppy! Judas propôs uma Barganha.');
      return { board, completed: true };
    case 'm_accept_barter':
      play(() => sfx.coin());
      board.activeBarter = null;
      board.seats.player.coins = Math.max(0, board.seats.player.coins - 3);
      board.seats.judas.coins += 3;
      board.seats.judas.speech = { en: 'Deal! Pleasure doing business.', 'pt-BR': 'Fechado! Bom negócio.' };
      board.monsterSlots[0].cards.pop();
      board.phase = 'end_room';
      pushLog(board, 'info', 'Barter completed off-stack (-3¢ to Judas). Fly defeated — uncovered Big Spider beneath it!', 'Barganha fechada fora da pilha (-3¢ pro Judas). Mosca morreu e revelou a Aranha Grande que estava coberta!');
      return { board, completed: true };
    case 'm_swap_room':
      play(() => sfx.cardPlay());
      board.roomSlot = inst('isaacs_blessing');
      board.roomDeckCount -= 1;
      board.phase = 'action';
      board.turnNumber = 5;
      board.monsterSlots[0].cards = [inst('moms_heart', { damage: 4 })];
      board.seats.maggy.speech = { en: 'Mom! is at 1 HP — worth 2 Souls!', 'pt-BR': 'Mamãe! está com 1 HP — vale 2 Almas!' };
      pushLog(board, 'action', 'Swapped Room to Isaac’s Blessing! Epic Boss Mom! (2 Souls) is at 1 HP!', 'Trocou a Sala para Bênção do Isaac! Chefe Épico Mamãe! (2 Almas) está com 1 HP!');
      return { board, completed: true };
    case 'm_guppy_trinket':
      play(() => sfx.cardPlay());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'guppys_hairball');
      board.seats.player.items.push(inst('guppys_hairball'));
      pushLog(board, 'soul', '2/2 Guppy items in play — Soul of Guppy triggered!', '2/2 itens Guppy em jogo — Alma do Guppy disparou!');
      return { board, completed: true };
    case 'm_claim_guppy': {
      play(() => sfx.soul());
      const bs = board.bonusSouls.find((b) => b.card.cardId === 'soul_of_guppy');
      if (bs) {
        bs.claimedBy = 'player';
        board.seats.player.souls.push(bs.card);
      }
      pushLog(board, 'soul', 'Claimed Bonus Soul: Soul of Guppy! (3/4 Souls!)', 'Conquistou Alma Bônus: Alma do Guppy! (3/4 Almas!)');
      return { board, completed: true };
    }
    case 'm_win_mom':
      play(() => sfx.soul());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'bomb');
      board.monsterSlots[0].cards = [];
      board.seats.player.souls.push(inst('moms_heart'));
      board.winner = 'player';
      board.seats.cain.speech = { en: 'GG Isaac!', 'pt-BR': 'GG Isaac!' };
      board.seats.judas.speech = { en: 'Rematch!!', 'pt-BR': 'Revanche!!' };
      board.seats.maggy.speech = { en: 'Well played!', 'pt-BR': 'Jogou demais!' };
      pushLog(board, 'soul', 'Mom! defeated (+2 Souls → 5 Souls)! Immediate State-Based Check: YOU WIN!', 'Mamãe! derrotada (+2 Almas → 5 Almas)! Checagem imediata: VOCÊ VENCEU!');
      return { board, completed: true };
    default:
      return { board, completed: false };
  }
}
