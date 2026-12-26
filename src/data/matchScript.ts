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

function healAll(board: MatchBoardState) {
  (['player', 'cain', 'judas', 'maggy'] as const).forEach((id) => {
    board.seats[id].hp = board.seats[id].maxHp;
    board.seats[id].deadThisTurn = false;
  });
  board.monsterSlots.forEach((slot) => {
    slot.cards.forEach((c) => {
      c.damage = 0;
    });
  });
}

export function countSouls(souls: CardInstance[]): number {
  return souls.reduce((acc, s) => acc + (getCard(s.cardId).souls ?? 1), 0);
}

/**
 * Initial 4-player Tabletop setup (100% official rules):
 * - Clockwise turn order: Cain (Left) -> Judas (Top) -> Maggy (Right) -> You / Isaac (Bottom)
 * - Everyone starts with 3¢, 3 Loot cards, ready Eternal Starting Item, and TAPPED (↷) Character.
 * - 2 Shop items (Meat!, Mr. Boom), 2 Monsters (Fly, Gaper), 1 Room (Eternal Chest), 3 Bonus Souls.
 */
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
        hand: [inst('cents_5'), inst('cents_4'), inst('butter_bean')],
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
        hand: [inst('cents_4'), inst('cents_3'), inst('dice_shard')],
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
        hand: [inst('cents_3'), inst('guppys_hairball'), inst('the_lost_soul')],
        coins: 3,
        hp: 2,
        maxHp: 2,
        attack: 1,
        lootPlaysLeft: 1,
        deadThisTurn: false,
      },
    },
    shopSlots: [inst('meat'), inst('mr_boom')],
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
  // ================= STAGE 1: SETUP & ROUND 1 =================
  {
    id: 'm_welcome',
    stage: 'setup',
    title: { en: 'Welcome to Four Souls!', 'pt-BR': 'Bem-vindo ao Four Souls!' },
    body: {
      en: 'You are Isaac at the bottom of the table, playing against Cain, Judas, and Maggy. The goal is simple: be the first player to collect 4 Souls!',
      'pt-BR': 'Você é o Isaac aqui embaixo, jogando contra Cain, Judas e Maggy. O objetivo é simples: ser o primeiro a juntar 4 Almas!',
    },
    tip: {
      en: 'Hover any card and click the magnifying glass (or right-click) anytime to read it up close.',
      'pt-BR': 'Passe o mouse em qualquer carta e clique na lupa (ou botão direito) pra ler de perto.',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'center-table',
    preferredSide: 'center',
    ctaLabel: { en: 'See Starting Setup', 'pt-BR': 'Ver como o jogo começa' },
  },
  {
    id: 'm_setup',
    stage: 'setup',
    title: { en: 'How every match starts', 'pt-BR': 'Como toda partida começa' },
    body: {
      en: 'Everyone starts with 3¢, 3 Loot cards, an upright Eternal Starting Item (The D6), and a Character turned sideways (↷) so nobody plays extra cards before their first turn.',
      'pt-BR': 'Todo mundo começa com 3¢, 3 cartas de Loot, o Item Inicial Eterno em pé (O D6) e o Personagem virado de lado (↷), pra ninguém jogar carta extra antes do próprio turno.',
    },
    tip: {
      en: 'Cain’s card says he ALWAYS goes first! Turns then move clockwise: Cain → Judas → Maggy → You.',
      'pt-BR': 'A carta do Cain diz que ele SEMPRE começa! Depois a vez gira no sentido horário: Cain → Judas → Maggy → Você.',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'seat-cain',
    preferredSide: 'right',
    ctaLabel: { en: 'Watch Round 1 (Bots)', 'pt-BR': 'Ver Rodada 1 dos Bots' },
  },
  {
    id: 'm_round1_bots',
    stage: 'setup',
    title: { en: 'Round 1: Cain, Judas & Maggy played!', 'pt-BR': 'Rodada 1: Cain, Judas e Maggy jogaram!' },
    body: {
      en: 'Cain squashed the Fly (+1¢), and the empty monster spot refilled with Big Spider. Judas and Maggy each played coin cards and saved their strength. Now it’s YOUR Turn 1!',
      'pt-BR': 'Cain matou a Mosca (+1¢), e o espaço vazio de monstro já foi reposto pela Aranha Grande. Judas e Maggy juntaram moedas e passaram a vez. Agora é o SEU Turno 1!',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'center-table',
    preferredSide: 'center',
    ctaLabel: { en: 'Start My Turn 1', 'pt-BR': 'Começar meu Turno 1' },
  },

  // ================= STAGE 2: YOUR TURN 1 — PHASES, SHOP & COMBAT =================
  {
    id: 'm_t1_recharge',
    stage: 'turn_shop',
    title: { en: 'Turn Step 1: Recharge!', 'pt-BR': 'Passo 1 do Turno: Recarregar!' },
    body: {
      en: 'Every turn starts the same way: turn your character and all your sideways items upright so you can use them again. Click "Recharge (↻)"!',
      'pt-BR': 'Todo turno começa igual: coloque em pé seu personagem e todos os itens que estavam virados de lado. Clique em "Recarregar (↻)"!',
    },
    expectedAction: 'RECHARGE_START',
    anchorId: 'recharge-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_loot',
    stage: 'turn_shop',
    title: { en: 'Turn Step 2: Draw 1 Loot', 'pt-BR': 'Passo 2 do Turno: Comprar 1 Loot' },
    body: {
      en: 'Next, you always draw 1 card from the blue Loot Deck into your hand. Click the Loot Deck!',
      'pt-BR': 'Depois, você sempre compra 1 carta do Deck azul de Loot para a sua mão. Clique no Deck de Loot!',
    },
    expectedAction: 'LOOT_STEP',
    anchorId: 'loot-deck',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_play_5c',
    stage: 'turn_shop',
    title: { en: 'Action Phase: Play 1 Free Loot', 'pt-BR': 'Fase de Ação: 1 Loot grátis' },
    body: {
      en: 'Now you are in your Action Phase! Each turn you can play 1 Loot card for free. Click "A Nickel!" (5¢) to jump from 3¢ to 8¢.',
      'pt-BR': 'Agora começou sua Fase de Ação! Todo turno você pode jogar 1 carta de Loot de graça. Clique em "5 centavos!" para subir de 3¢ para 8¢.',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'cents_5',
    anchorId: 'hand-card-cents_5',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_tap_isaac',
    stage: 'turn_shop',
    title: { en: 'Turn Isaac sideways for a 2nd Loot', 'pt-BR': 'Vire o Isaac para jogar +1 Loot' },
    body: {
      en: 'Shop items cost 10¢, and you only have 8¢. Every character lets you turn them sideways (↷) to play 1 extra Loot card! Click Isaac.',
      'pt-BR': 'Itens da Loja custam 10¢ e você tem 8¢. Todo personagem tem o poder de virar de lado (↷) para jogar +1 carta de Loot! Clique no Isaac.',
    },
    tip: {
      en: 'You can also save Isaac’s tap to play a surprise card during another player’s turn!',
      'pt-BR': 'Você também pode guardar essa virada pra jogar uma carta surpresa no turno de outro jogador!',
    },
    expectedAction: 'TAP_CHARACTER',
    anchorId: 'player-character',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_play_4c',
    stage: 'turn_shop',
    title: { en: 'Pass 10¢!', 'pt-BR': 'Passe de 10¢!' },
    body: {
      en: 'Awesome — now you have an extra Loot play! Click "4 Cents!" to reach 12¢.',
      'pt-BR': 'Boa — agora você pode jogar mais 1 Loot! Clique em "4 centavos!" para chegar a 12¢.',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'cents_4',
    anchorId: 'hand-card-cents_4',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_buy_meat',
    stage: 'turn_shop',
    title: { en: 'Buy Meat! from the Shop (10¢)', 'pt-BR': 'Compre Carne! na Loja (10¢)' },
    body: {
      en: 'You may make 1 Shop purchase per turn when nothing is waiting on the Stack. Click "Meat!" — it gives you +1 on every attack dice roll!',
      'pt-BR': 'Você pode fazer 1 compra por turno (com a pilha vazia). Clique em "Carne!" — ela soma +1 em todos os seus dados de ataque!',
    },
    tip: {
      en: 'You can also buy the face-down top card of the Treasure Deck for 10¢.',
      'pt-BR': 'Se não gostar da Loja, também pode comprar a carta fechada do topo do Deck de Tesouro por 10¢.',
    },
    expectedAction: 'BUY_SHOP_SLOT',
    expectedSlot: 0,
    anchorId: 'shop-slot-0',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t1_attack_gaper',
    stage: 'turn_shop',
    title: { en: 'Attack the Gaper!', 'pt-BR': 'Ataque o Gaper!' },
    body: {
      en: 'You also get 1 Attack per turn! Click Gaper: it has 2 HP (♥), you need 4+ on the die (🎲) to hit it, and if you miss it hits you for 1 damage (⚔).',
      'pt-BR': 'Você também tem 1 Ataque por turno! Clique no Gaper: ele tem 2 de vida (♥), você precisa tirar 4+ no dado (🎲) pra acertar e leva 1 de dano (⚔) se errar.',
    },
    tip: {
      en: 'Once a fight starts, you keep rolling until either you or the monster reaches 0 HP!',
      'pt-BR': 'Começou a luta, não dá pra fugir: você rola o dado até você ou o monstro chegar a 0 de vida!',
    },
    expectedAction: 'ATTACK_MONSTER_SLOT',
    expectedSlot: 1,
    anchorId: 'monster-slot-1',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t1_roll_1',
    stage: 'turn_shop',
    title: { en: 'Roll the Attack Die', 'pt-BR': 'Role o Dado de Ataque' },
    body: {
      en: 'Click "Roll Attack D6" to try rolling 4+ against Gaper (remember: Meat! adds +1 to your roll).',
      'pt-BR': 'Clique em "Rolar Dado" para tentar tirar 4+ contra o Gaper (lembre: Carne! já soma +1 no seu resultado).',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_d6',
    stage: 'turn_shop',
    title: { en: 'Rolls wait on the Stack — use The D6!', 'pt-BR': 'O dado espera na Pilha — use O D6!' },
    body: {
      en: 'You rolled 2 (+1 Meat! = 3, still a miss!). Before a roll takes effect, it waits on The Stack so players can react. Click "The D6" to reroll it!',
      'pt-BR': 'Você tirou 2 (+1 Carne! = 3, ainda erra!). Todo dado espera na Pilha antes de acontecer pra dar chance de reagir. Clique em "O D6" para rolar de novo!',
    },
    expectedAction: 'ACTIVATE_ITEM',
    expectedCardId: 'the_d6',
    anchorId: 'player-item-0',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_resolve_d6',
    stage: 'turn_shop',
    title: { en: 'Resolve the top of the Stack!', 'pt-BR': 'Resolva o topo da Pilha!' },
    body: {
      en: 'The Stack works like a tower: whatever goes on TOP happens FIRST. Nobody else reacts, so click "Pass / Resolve Top" to reroll!',
      'pt-BR': 'A Pilha é como uma torre de cartas: o que entra no TOPO acontece PRIMEIRO. Ninguém reagiu, então clique em "Passar / Resolver Topo"!',
    },
    tip: {
      en: 'Final dice rolls are always locked between 1 and 6 (6 + 1 stays 6; 1 - 1 stays 1).',
      'pt-BR': 'O dado sempre trava entre 1 e 6 (6 + 1 continua 6; 1 - 1 continua 1).',
    },
    expectedAction: 'PASS_PRIORITY',
    anchorId: 'pass-priority-btn',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t1_roll_2',
    stage: 'turn_shop',
    title: { en: 'Finish Gaper (1 HP left)', 'pt-BR': 'Finalize o Gaper (falta 1 de vida)' },
    body: {
      en: 'The D6 rolled 3 (+1 Meat! = 4 HIT!) and Gaper dropped to 1 HP! Click "Roll Attack D6" again to defeat it and collect 3¢.',
      'pt-BR': 'O D6 tirou 3 (+1 Carne! = 4 ACERTO!) e o Gaper caiu para 1 de vida! Clique em "Rolar Dado" de novo para derrotá-lo e ganhar 3¢.',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t1_end',
    stage: 'turn_shop',
    title: { en: 'End your Turn 1', 'pt-BR': 'Encerre o seu Turno 1' },
    body: {
      en: 'Gaper is defeated (+3¢ → 5¢) and Boss Monstro took its spot! You already shopped and attacked this turn, so click "End Turn".',
      'pt-BR': 'Gaper derrotado (+3¢ → 5¢) e o chefe Monstro entrou no lugar! Você já comprou e atacou neste turno, então clique em "Passar a Vez".',
    },
    tip: {
      en: 'Important rule: At the end of EVERY turn, ALL players and ALL monsters heal back to full HP!',
      'pt-BR': 'Regra de ouro: No fim de TODO turno, TODOS os jogadores e TODOS os monstros recuperam a vida inteira!',
    },
    expectedAction: 'END_TURN',
    anchorId: 'end-turn-btn',
    preferredSide: 'top',
  },

  // ================= STAGE 3: TURN 2 — BOSS FIGHT, STACK WAR & SOUL #1 =================
  {
    id: 'm_t2_bots_recap',
    stage: 'combat_stack',
    title: { en: 'Round 2: Cain fought Monstro… and died!', 'pt-BR': 'Rodada 2: Cain enfrentou o Monstro… e morreu!' },
    body: {
      en: 'On Cain’s turn he hit Monstro twice, then missed twice and died! Because Cain’s turn ended, BOTH Cain and Monstro healed ALL THE WAY BACK to full HP (4/4)!',
      'pt-BR': 'No turno do Cain, ele acertou o Monstro 2 vezes, errou 2 e morreu! Como o turno do Cain acabou, TANTO o Cain quanto o Monstro curaram TODA a vida de volta (4/4 HP)!',
    },
    tip: {
      en: 'Damage NEVER carries over between turns — if you want Monstro’s Soul, you must beat all 4 HP on YOUR turn!',
      'pt-BR': 'Dano NUNCA sobra de um turno pro outro — pra pegar a Alma do Monstro, você precisa tirar os 4 de vida no SEU turno!',
    },
    expectedAction: 'CONTINUE',
    anchorId: 'monster-slot-1',
    preferredSide: 'bottom',
    ctaLabel: { en: 'Recharge & Start Turn 2', 'pt-BR': 'Recarregar e começar Turno 2' },
  },
  {
    id: 'm_t2_loot',
    stage: 'combat_stack',
    title: { en: 'Turn 2: Draw 1 Loot', 'pt-BR': 'Turno 2: Compre 1 Loot' },
    body: {
      en: 'Your cards recharged! Click the blue Loot Deck to draw your Turn 2 card.',
      'pt-BR': 'Suas cartas já recarregaram! Clique no Deck azul de Loot para comprar sua carta do Turno 2.',
    },
    expectedAction: 'LOOT_STEP',
    anchorId: 'loot-deck',
    preferredSide: 'top',
  },
  {
    id: 'm_t2_attack_monstro',
    stage: 'combat_stack',
    title: { en: 'Challenge Boss Monstro (4/4 HP)!', 'pt-BR': 'Enfrente o Chefe Monstro (4/4 HP)!' },
    body: {
      en: 'Monstro is at full 4 HP, hits on 4+, and rewards 6¢ + your 1st Soul! With Meat! (+1 to rolls), The D6, and Bomb! in hand, you’re ready. Click Monstro!',
      'pt-BR': 'O Monstro está com a vida cheia (4 HP), acerta no 4+ e dá 6¢ + sua 1ª Alma! Com Carne! (+1 no dado), O D6 e Bomba! na mão, você aguenta. Clique no Monstro!',
    },
    expectedAction: 'ATTACK_MONSTER_SLOT',
    expectedSlot: 1,
    anchorId: 'monster-slot-1',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t2_roll_1',
    stage: 'combat_stack',
    title: { en: 'Hit #1 against Monstro', 'pt-BR': 'Golpe #1 contra o Monstro' },
    body: {
      en: 'Click "Roll Attack D6" to land your first blow on Monstro!',
      'pt-BR': 'Clique em "Rolar Dado" para dar o primeiro golpe no Monstro!',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t2_play_bomb',
    stage: 'combat_stack',
    title: { en: 'Throw Bomb! during combat', 'pt-BR': 'Jogue Bomba! no meio da luta' },
    body: {
      en: 'Direct hit (5 + 1 = 6)! Monstro is at 3/4 HP. You can play Loot cards even mid-fight — click "Bomb!" (your free Loot) to knock Monstro down to 2/4 HP without rolling!',
      'pt-BR': 'Acertou (5 + 1 = 6)! Monstro caiu pra 3/4 HP. Você pode jogar Loot no meio do combate — clique em "Bomba!" (seu Loot grátis) pra tirar +1 de vida sem precisar rolar!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'bomb',
    anchorId: 'hand-card-bomb',
    preferredSide: 'top',
  },
  {
    id: 'm_t2_roll_2',
    stage: 'combat_stack',
    title: { en: 'Keep pushing (2/4 HP left)', 'pt-BR': 'Continue atacando (2/4 HP)' },
    body: {
      en: 'Boom! Monstro is down to 2/4 HP. Click "Roll Attack D6" again!',
      'pt-BR': 'Bum! Monstro caiu pra 2/4 HP. Clique em "Rolar Dado" de novo!',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t2_roll_3',
    stage: 'combat_stack',
    title: { en: 'Final hit for Soul #1!', 'pt-BR': 'Golpe final pela Alma #1!' },
    body: {
      en: 'Another hit (4 + 1 = 5)! Monstro has just 1 HP left. Click "Roll Attack D6" — and watch what Judas does!',
      'pt-BR': 'Outro acerto (4 + 1 = 5)! Falta só 1 de vida pro Monstro cair. Clique em "Rolar Dado" — e olha o que o Judas vai aprontar!',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t2_tap_isaac',
    stage: 'combat_stack',
    title: { en: 'Judas sabotaged your roll!', 'pt-BR': 'Judas sabotou seu dado!' },
    body: {
      en: 'You rolled 3 (+1 Meat! = 4 HIT), and Judas put Book of Belial (-1) on TOP of the Stack to turn it into a 3 MISS! Since you already used your free Loot, click Isaac (↷) to play a response!',
      'pt-BR': 'Você tirou 3 (+1 Carne! = 4 ACERTO), e o Judas jogou Bíblia Satânica (-1) no TOPO da Pilha pra virar 3 ERRO! Como já gastou seu Loot grátis, clique no Isaac (↷) pra poder responder!',
    },
    expectedAction: 'TAP_CHARACTER',
    anchorId: 'player-character',
    preferredSide: 'top',
  },
  {
    id: 'm_t2_butter_bean',
    stage: 'combat_stack',
    title: { en: 'Cancel it with Butter Bean!', 'pt-BR': 'Cancele com Feijão Branco!' },
    body: {
      en: 'Click "Butter Bean!" in your hand! It jumps on TOP of Judas’s book on the Stack so it resolves FIRST and cancels his sabotage.',
      'pt-BR': 'Clique em "Feijão Branco!" na sua mão! Ele entra EM CIMA do livro do Judas na Pilha, então acontece PRIMEIRO e cancela a sabotagem.',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'butter_bean',
    anchorId: 'hand-card-butter_bean',
    preferredSide: 'top',
  },
  {
    id: 'm_t2_resolve_monstro',
    stage: 'combat_stack',
    title: { en: 'Resolve the Stack & claim Soul #1!', 'pt-BR': 'Resolva a Pilha e pegue a Alma #1!' },
    body: {
      en: 'Click "Pass / Resolve Top"! Butter Bean cancels Book of Belial, your 4 hits Monstro, and you win 6¢ + your very first Soul!',
      'pt-BR': 'Clique em "Passar / Resolver Topo"! O Feijão Branco cancela o livro do Judas, seu 4 acerta o Monstro e você ganha 6¢ + sua 1ª Alma!',
    },
    expectedAction: 'PASS_PRIORITY',
    anchorId: 'pass-priority-btn',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t2_buy_battery',
    stage: 'combat_stack',
    title: { en: 'Buy Battery Pack (10¢)', 'pt-BR': 'Compre Pacote de Baterias (10¢)' },
    body: {
      en: 'With Monstro’s 6¢ you have 11¢ and haven’t shopped this turn! Click "Battery Pack" in Shop Slot 1 — it earns 1 counter every time your turn ends, and spends 2 counters ($) to recharge ALL your items!',
      'pt-BR': 'Com os 6¢ do Monstro você foi pra 11¢ e ainda pode comprar neste turno! Clique em "Pacote de Baterias" na Loja — ele ganha 1 marcador no fim de cada turno seu, e gasta 2 ($) pra recarregar TODOS os seus itens!',
    },
    expectedAction: 'BUY_SHOP_SLOT',
    expectedSlot: 0,
    anchorId: 'shop-slot-0',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t2_end',
    stage: 'combat_stack',
    title: { en: 'End Turn 2 (Battery Pack gets ★ 1)', 'pt-BR': 'Encerre o Turno 2 (Pacote ganha ★ 1)' },
    body: {
      en: 'Great turn! Click "End Turn" — Battery Pack will gain its 1st counter (★ 1), everyone heals to full, and Cain, Judas, and Maggy take Round 3.',
      'pt-BR': 'Turno incrível! Clique em "Passar a Vez" — o Pacote de Baterias ganha seu 1º marcador (★ 1), todo mundo cura a vida toda e os outros 3 jogadores fazem a Rodada 3.',
    },
    expectedAction: 'END_TURN',
    anchorId: 'end-turn-btn',
    preferredSide: 'top',
  },

  // ================= STAGE 4: TURN 3 — FIZZLE TRICK, EVENTS & DEATH PENALTY =================
  {
    id: 'm_t3_loot',
    stage: 'tricks_death',
    title: { en: 'Turn 3: Draw 1 Loot', 'pt-BR': 'Turno 3: Compre 1 Loot' },
    body: {
      en: 'Cain and Maggy both bought items in Round 3, and your Battery Pack now has ★ 1! Your cards recharged — click the Loot Deck to draw.',
      'pt-BR': 'Cain e Maggy compraram itens na Rodada 3, e seu Pacote de Baterias agora tem ★ 1! Suas cartas recarregaram — clique no Deck de Loot para comprar.',
    },
    expectedAction: 'LOOT_STEP',
    anchorId: 'loot-deck',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_attack_spider',
    stage: 'tricks_death',
    title: { en: 'Attack Big Spider (3/3 HP)', 'pt-BR': 'Ataque a Aranha Grande (3/3 HP)' },
    body: {
      en: 'Big Spider gives 1 Loot AND its card says: when it dies, you may attack the face-down Monster Deck an extra time! Click Big Spider to start fighting.',
      'pt-BR': 'A Aranha Grande dá 1 Loot E a carta dela diz: quando ela morre, você pode atacar o Deck fechado de Monstros mais uma vez! Clique na Aranha Grande.',
    },
    expectedAction: 'ATTACK_MONSTER_SLOT',
    expectedSlot: 0,
    anchorId: 'monster-slot-0',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t3_spider_roll_1',
    stage: 'tricks_death',
    title: { en: 'Roll #1 vs Big Spider', 'pt-BR': 'Dado #1 contra a Aranha Grande' },
    body: {
      en: 'Click "Roll Attack D6" (you need 4+ to hit, and Meat! gives +1).',
      'pt-BR': 'Clique em "Rolar Dado" (precisa de 4+ pra acertar, e Carne! soma +1).',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_spider_roll_2',
    stage: 'tricks_death',
    title: { en: 'Roll #2 — Watch your HP!', 'pt-BR': 'Dado #2 — Cuidado com sua vida!' },
    body: {
      en: 'Hit (5 + 1 = 6)! Big Spider is at 2/3 HP. Click "Roll Attack D6" again.',
      'pt-BR': 'Acertou (5 + 1 = 6)! A Aranha caiu para 2/3 HP. Clique em "Rolar Dado" de novo.',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_spider_roll_3',
    stage: 'tricks_death',
    title: { en: 'Ouch! You’re at 1 HP — roll again!', 'pt-BR': 'Ai! Você caiu pra 1 de vida — role de novo!' },
    body: {
      en: 'You rolled 1 (+1 = 2 MISS!) and Big Spider hit you for 1 damage — you only have 1 HP left! Click "Roll Attack D6".',
      'pt-BR': 'Você tirou 1 (+1 = 2 ERRO!) e a Aranha te deu 1 de dano — agora você só tem 1 de vida! Clique em "Rolar Dado".',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_spider_roll_fatal',
    stage: 'tricks_death',
    title: { en: '1 HP vs 1 HP! Roll carefully!', 'pt-BR': '1 de vida contra 1 de vida! Role o dado!' },
    body: {
      en: 'Hit (4 + 1 = 5)! Now BOTH you and Big Spider have only 1 HP left! Click "Roll Attack D6".',
      'pt-BR': 'Acertou (4 + 1 = 5)! Agora TANTO você quanto a Aranha só têm 1 de vida! Clique em "Rolar Dado".',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_bomb_fizzle',
    stage: 'tricks_death',
    title: { en: 'Fatal Miss! Save yourself with Bomb!', 'pt-BR': 'Erro fatal! Salve-se com Bomba!' },
    body: {
      en: 'Oh no — 2 (+1 = 3 MISS)! If that resolves, you die! Play "Bomb!" right now: it goes on TOP of the Stack and kills Big Spider BEFORE your miss happens!',
      'pt-BR': 'Eita — 2 (+1 = 3 ERRO)! Se isso resolver, você morre! Jogue "Bomba!" agora: ela vai pro TOPO da Pilha e mata a Aranha ANTES do seu erro acontecer!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'bomb',
    anchorId: 'hand-card-bomb',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_resolve_fizzle',
    stage: 'tricks_death',
    title: { en: 'Watch the fatal miss vanish (Fizzle)!', 'pt-BR': 'Veja o erro fatal ser cancelado (Fizzle)!' },
    body: {
      en: 'Click "Pass / Resolve Top"! When a monster dies mid-fight, combat ends instantly and any leftover attack rolls are erased harmlessly!',
      'pt-BR': 'Clique em "Passar / Resolver Topo"! Quando o monstro morre antes, a luta acaba na hora e seu erro no dado some sem te dar dano nenhum!',
    },
    expectedAction: 'PASS_PRIORITY',
    anchorId: 'pass-priority-btn',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t3_attack_deck',
    stage: 'tricks_death',
    title: { en: 'Bonus Attack: Flip the Monster Deck!', 'pt-BR': 'Ataque Extra: Vire o Deck de Monstros!' },
    body: {
      en: 'You survived at 1 HP and drew "Soul Heart" from Big Spider! Its card also lets you attack the face-down Monster Deck — click the dark Monster Deck to see what pops out!',
      'pt-BR': 'Você sobreviveu com 1 de vida e comprou "Coração da alma"! A Aranha também te deu 1 ataque extra no Deck fechado de Monstros — clique no Deck escuro!',
    },
    expectedAction: 'ATTACK_MONSTER_DECK',
    anchorId: 'monster-deck',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t3_tap_isaac_sh',
    stage: 'tricks_death',
    title: { en: 'Surprise Event: Troll Bombs! (2 damage)', 'pt-BR': 'Evento Surpresa: Bombas Troll! (2 de dano)' },
    body: {
      en: 'Event cards have no HP — they happen right away and go to the discard pile! Tap Isaac (↷) so you can play "Soul Heart" to block some of that damage.',
      'pt-BR': 'Cartas de Evento não têm vida — elas ativam na hora e vão pro descarte! Vire o Isaac (↷) pra poder jogar "Coração da alma" e bloquear parte desse dano.',
    },
    expectedAction: 'TAP_CHARACTER',
    anchorId: 'player-character',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_play_sh',
    stage: 'tricks_death',
    title: { en: 'Block 1 damage with Soul Heart', 'pt-BR': 'Bloqueie 1 de dano com Coração da alma' },
    body: {
      en: 'Click "Soul Heart"! It prevents 1 of the 2 damage. Because you only had 1 HP left, the other 1 damage still knocks you out — let’s learn what happens when you die!',
      'pt-BR': 'Clique em "Coração da alma"! Ele bloqueia 1 dos 2 de dano. Como você só tinha 1 de vida, o outro 1 ainda te derruba — vamos ver como funciona a Morte!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'soul_heart',
    anchorId: 'hand-card-soul_heart',
    preferredSide: 'top',
  },
  {
    id: 'm_t3_death_penalty',
    stage: 'tricks_death',
    title: { en: 'You died! Pay the Death Penalty', 'pt-BR': 'Você morreu! Pague a Penalidade de Morte' },
    body: {
      en: 'When you die, you: 1) destroy 1 non-Eternal item, 2) discard 1 Loot, 3) lose 1¢, and 4) tap your ↷ items. The D6 is ETERNAL (can never be destroyed!), so click "Meat!" to sacrifice it.',
      'pt-BR': 'Ao morrer, você: 1) destrói 1 item não-Eterno, 2) descarta 1 Loot, 3) perde 1¢ e 4) vira seus itens de ↷. O D6 é ETERNO (intocável!), então clique em "Carne!" para sacrificá-la.',
    },
    tip: {
      en: 'Dying on your turn ends your turn right away — Battery Pack gains ★ 2, and EVERYONE heals back to full HP!',
      'pt-BR': 'Morrer no seu turno encerra sua vez na hora — o Pacote de Baterias ganha ★ 2 e TODO MUNDO volta com a vida cheia!',
    },
    expectedAction: 'CHOOSE_DEATH_PENALTY',
    expectedCardId: 'meat',
    anchorId: 'player-item-1',
    preferredSide: 'top',
  },

  // ================= STAGE 5: TURN 4 — COVERED, ROOMS, TRINKETS, CURSES, BARTER & BONUS SOUL =================
  {
    id: 'm_t4_loot',
    stage: 'advanced',
    title: { en: 'Turn 4: Back at full HP! (Look at Slot 2)', 'pt-BR': 'Turno 4: Vida cheia de novo! (Olha o Monstro 2)' },
    body: {
      en: 'On Round 4, Cain attacked the Monster Deck blindly and put Gaper ON TOP of The Duke of Flies! While covered underneath, Duke is paused and out of play. Click the Loot Deck to draw!',
      'pt-BR': 'Na Rodada 4, o Cain atacou o Deck de Monstros e colocou o Gaper EM CIMA do Duque das Moscas! Enquanto está embaixo (Coberto), o Duque fica pausado. Clique no Deck de Loot!',
    },
    expectedAction: 'LOOT_STEP',
    anchorId: 'loot-deck',
    preferredSide: 'top',
  },
  {
    id: 'm_t4_room_chest',
    stage: 'advanced',
    title: { en: 'Use the Room: Eternal Chest ($)', 'pt-BR': 'Use a Sala: Baú Eterno ($)' },
    body: {
      en: 'Room cards change the rules for whoever’s turn it is! "Eternal Chest" says: discard 1 Loot card and roll — on 6, gain +1 Treasure AND Loot 1! Click the Room card.',
      'pt-BR': 'Cartas de Sala dão efeitos especiais pro jogador da vez! O "Baú Eterno" diz: descarte 1 carta de Loot e role — no 6, ganha +1 Tesouro E 1 Loot! Clique na Sala.',
    },
    expectedAction: 'ACTIVATE_ROOM',
    anchorId: 'room-slot',
    preferredSide: 'left',
  },
  {
    id: 'm_t4_trinket',
    stage: 'advanced',
    title: { en: 'Jackpot 6! Play your Trinket', 'pt-BR': 'Tirou 6! Jogue seu Trinket' },
    body: {
      en: 'You rolled 6 and got Guppy’s Head + "Counterfeit Penny"! Trinkets are Loot cards that STAY on the table as Silver Passive Items (+1¢ whenever you gain coins!). Click it!',
      'pt-BR': 'Você tirou 6 e ganhou Cabeça do Guppy + "Moeda falsificada"! Trinkets são cartas de Loot que FICAM na mesa como Itens Passivos (+1¢ sempre que ganhar moedas!). Clique nela!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'counterfeit_penny',
    anchorId: 'hand-card-counterfeit_penny',
    preferredSide: 'top',
  },
  {
    id: 'm_t4_attack_fly',
    stage: 'advanced',
    title: { en: 'Squash the Fly (+1¢ + Counterfeit Penny!)', 'pt-BR': 'Mate a Mosca (+1¢ + Moeda falsificada!)' },
    body: {
      en: 'Click Fly (1 HP, hits on 2+) to grab coins and see Counterfeit Penny turn 1¢ into 2¢!',
      'pt-BR': 'Clique na Mosca (1 de vida, acerta no 2+) pra ganhar moedas e ver a Moeda falsificada transformar 1¢ em 2¢!',
    },
    expectedAction: 'ATTACK_MONSTER_SLOT',
    expectedSlot: 0,
    anchorId: 'monster-slot-0',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t4_roll_fly',
    stage: 'advanced',
    title: { en: 'Roll 2+ to defeat Fly!', 'pt-BR': 'Tire 2+ para derrotar a Mosca!' },
    body: {
      en: 'Click "Roll Attack D6" — anything except 1 beats Fly!',
      'pt-BR': 'Clique em "Rolar Dado" — qualquer número menos 1 vence a Mosca!',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t4_curse',
    stage: 'advanced',
    title: { en: 'Curse revealed! Pick a victim', 'pt-BR': 'Saiu uma Maldição! Escolha o alvo' },
    body: {
      en: 'Fly gave you 2¢ (1¢ + 1¢ Counterfeit Penny!) and refilling its spot flipped "Curse of Greed"! The active player chooses who gets a Curse — send it to Judas (he’ll lose 4¢ every turn until he dies)!',
      'pt-BR': 'A Mosca deu 2¢ (1¢ + 1¢ da Moeda falsificada!) e ao repor o espaço saiu "Maldição da Ganância"! Quem está na vez escolhe a vítima — mande pro Judas (ele perde 4¢ todo turno até morrer)!',
    },
    expectedAction: 'ASSIGN_CURSE',
    anchorId: 'seat-judas',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t4_guppys_head',
    stage: 'advanced',
    title: { en: 'Activate Guppy’s Head (↷)', 'pt-BR': 'Ative a Cabeça do Guppy (↷)' },
    body: {
      en: 'Click "Guppy’s Head" — it forces a chosen player to give you 1 Loot card! Watch Judas try to bribe you…',
      'pt-BR': 'Clique na "Cabeça do Guppy" — ela faz um jogador escolhido te dar 1 carta de Loot! Olha o Judas tentando te subornar…',
    },
    expectedAction: 'ACTIVATE_ITEM',
    expectedCardId: 'guppys_head',
    anchorId: 'player-item-2',
    preferredSide: 'top',
  },
  {
    id: 'm_t4_barter',
    stage: 'advanced',
    title: { en: 'Barter Deal (Off the Stack!)', 'pt-BR': 'Barganha (Fora da Pilha!)' },
    body: {
      en: 'In Four Souls, players can trade ¢ for favors anytime (never items or cards, and promises aren’t binding!). Notice: coins GIVEN by a player do NOT trigger Counterfeit Penny (2¢ → 5¢).',
      'pt-BR': 'Em Four Souls você pode negociar moedas por favores a qualquer hora (nunca itens ou cartas, e promessas não são obrigatórias!). Repare: moedas DADAS por outro jogador NÃO ativam a Moeda falsificada (2¢ → 5¢).',
    },
    expectedAction: 'ACCEPT_BARTER',
    anchorId: 'accept-barter-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t4_tap_isaac',
    stage: 'advanced',
    title: { en: 'Maggy gave you a 2nd Guppy item!', 'pt-BR': 'Maggy te deu um 2º item Guppy!' },
    body: {
      en: 'You took a card from Maggy and got "Guppy’s Hairball" (a Guppy Trinket)! Tap Isaac (↷) so you can play it right now.',
      'pt-BR': 'Você pegou uma carta da Maggy e veio "Bola de pelo do guppy" (um Trinket Guppy)! Vire o Isaac (↷) para jogar ela agora.',
    },
    expectedAction: 'TAP_CHARACTER',
    anchorId: 'player-character',
    preferredSide: 'top',
  },
  {
    id: 'm_t4_hairball',
    stage: 'advanced',
    title: { en: 'Play Guppy’s Hairball (2/2 Guppy!)', 'pt-BR': 'Jogue Bola de pelo do guppy (2/2 Guppy!)' },
    body: {
      en: 'Click "Guppy’s Hairball"! With Guppy’s Head + Guppy’s Hairball on your board, you reach 2 Guppy items and unlock the Bonus Soul!',
      'pt-BR': 'Clique em "Bola de pelo do guppy"! Com Cabeça do Guppy + Bola de pelo na mesa, você completa 2 itens Guppy e libera a Alma Bônus!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'guppys_hairball',
    anchorId: 'hand-card-guppys_hairball',
    preferredSide: 'top',
  },
  {
    id: 'm_t4_claim_guppy',
    stage: 'advanced',
    title: { en: 'Claim Soul of Guppy (Soul #2!)', 'pt-BR': 'Pegue a Alma do Guppy (Alma #2!)' },
    body: {
      en: 'Click the glowing "Soul of Guppy"! Bonus Souls go to the FIRST player who meets their goal — and you keep it even if you lose your Guppy items later.',
      'pt-BR': 'Clique na "Alma do Guppy" brilhando! Almas Bônus vão pro PRIMEIRO jogador que cumprir o objetivo — e continuam suas mesmo se perder os itens depois.',
    },
    expectedAction: 'CLAIM_BONUS_SOUL',
    expectedCardId: 'soul_of_guppy',
    anchorId: 'bonus-soul-soul_of_guppy',
    preferredSide: 'left',
  },
  {
    id: 'm_t4_swap_room',
    stage: 'advanced',
    title: { en: 'End of Turn 4: Swap the Room!', 'pt-BR': 'Fim do Turno 4: Troque a Sala!' },
    body: {
      en: 'Because a monster (Fly) died on your turn, you may discard the Room at End Phase to reveal a new one! Click "Swap Room" and watch Round 5.',
      'pt-BR': 'Como um monstro (Mosca) morreu no seu turno, você pode descartar a Sala no fim do turno para abrir uma nova! Clique em "Trocar Sala" e veja a Rodada 5.',
    },
    expectedAction: 'DISCARD_ROOM',
    anchorId: 'discard-room-btn',
    preferredSide: 'left',
  },

  // ================= STAGE 6: TURN 5 — PAID ($) COMBO, 4 SOULS & VICTORY! =================
  {
    id: 'm_t5_loot',
    stage: 'victory',
    title: { en: 'Final Turn 5! Duke of Flies uncovered!', 'pt-BR': 'Turno Final 5! O Duque foi descoberto!' },
    body: {
      en: 'Cain killed Gaper in Slot 2, uncovering Boss "The Duke of Flies" (full 4/4 HP, worth 1 Soul)! Meanwhile Judas lost 4¢ to your Curse! Click the Loot Deck to draw.',
      'pt-BR': 'Cain matou o Gaper e descobriu o chefe "O Duque das Moscas" (4/4 HP cheios, vale 1 Alma)! E o Judas perdeu 4¢ pela sua Maldição! Clique no Deck de Loot.',
    },
    expectedAction: 'LOOT_STEP',
    anchorId: 'loot-deck',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_nickel',
    stage: 'victory',
    title: { en: 'Play A Nickel! (+6¢ with Counterfeit Penny)', 'pt-BR': 'Jogue 5 centavos! (+6¢ com Moeda falsificada)' },
    body: {
      en: 'You drew "A Nickel!" (5¢). With Counterfeit Penny, gaining coins from the game gives +1¢ extra — click it to jump from 5¢ to 11¢!',
      'pt-BR': 'Você comprou "5 centavos!". Com a Moeda falsificada, ganhar moedas do jogo dá +1¢ extra — clique nela para subir de 5¢ para 11¢!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'cents_5',
    anchorId: 'hand-card-cents_5',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_buy_mrboom',
    stage: 'victory',
    title: { en: 'Buy Mr. Boom (10¢)!', 'pt-BR': 'Compre Mr. Boom (10¢)!' },
    body: {
      en: 'Click "Mr. Boom" in the Shop! It lets you tap (↷) to deal 1 damage to any monster — perfect for weakening The Duke of Flies!',
      'pt-BR': 'Clique em "Mr. Boom" na Loja! Você pode virar ele (↷) para causar 1 de dano em um monstro — perfeito pra enfraquecer O Duque das Moscas!',
    },
    expectedAction: 'BUY_SHOP_SLOT',
    expectedSlot: 1,
    anchorId: 'shop-slot-1',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t5_mrboom_1',
    stage: 'victory',
    title: { en: 'Blast The Duke of Flies with Mr. Boom!', 'pt-BR': 'Acerte O Duque com Mr. Boom!' },
    body: {
      en: 'Click "Mr. Boom" (↷) to deal 1 damage to The Duke of Flies (4/4 → 3/4 HP)!',
      'pt-BR': 'Clique em "Mr. Boom" (↷) para causar 1 de dano no Duque das Moscas (4/4 → 3/4 HP)!',
    },
    expectedAction: 'ACTIVATE_ITEM',
    expectedCardId: 'mr_boom',
    anchorId: 'player-item-5',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_paid_battery',
    stage: 'victory',
    title: { en: 'Use Paid ($) Battery Pack (★ 3)!', 'pt-BR': 'Use o Item Pago ($) Pacote de Baterias!' },
    body: {
      en: 'Battery Pack now has 3 counters (★ 3) earned across your turns! Click it to pay 2 counters ($) — Paid ($) abilities don’t need tapping (and even work while sideways!) and recharge ALL your items!',
      'pt-BR': 'O Pacote de Baterias juntou 3 marcadores (★ 3) nos seus turnos! Clique nele pra gastar 2 marcadores ($) — habilidades Pagas ($) não precisam estar em pé e recarregam TODOS os seus itens!',
    },
    expectedAction: 'ACTIVATE_PAID_ITEM',
    expectedCardId: 'battery_pack',
    anchorId: 'player-item-1',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_mrboom_2',
    stage: 'victory',
    title: { en: 'Blast him AGAIN with Mr. Boom!', 'pt-BR': 'Acerte de NOVO com Mr. Boom!' },
    body: {
      en: 'Mr. Boom stood right back up! Click it a 2nd time to drop The Duke of Flies down to 2/4 HP!',
      'pt-BR': 'O Mr. Boom recarregou na hora! Clique nele de novo para derrubar O Duque das Moscas para 2/4 HP!',
    },
    expectedAction: 'ACTIVATE_ITEM',
    expectedCardId: 'mr_boom',
    anchorId: 'player-item-5',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_guppys_head',
    stage: 'victory',
    title: { en: 'Use Guppy’s Head on Maggy', 'pt-BR': 'Use Cabeça do Guppy na Maggy' },
    body: {
      en: 'Before attacking, click "Guppy’s Head" to take Maggy’s last card from her hand — you’re about to get a huge surprise!',
      'pt-BR': 'Antes de atacar, clique na "Cabeça do Guppy" para pegar a última carta da mão da Maggy — vem uma surpresa gigante aí!',
    },
    expectedAction: 'ACTIVATE_ITEM',
    expectedCardId: 'guppys_head',
    anchorId: 'player-item-2',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_tap_isaac',
    stage: 'victory',
    title: { en: 'You stole The Lost Soul!!', 'pt-BR': 'Você pegou a Alma Perdida!!' },
    body: {
      en: 'Maggy was hiding "The Lost Soul" — a rare Loot card that becomes a Soul immediately when played! Tap Isaac (↷) to play it right now!',
      'pt-BR': 'A Maggy estava escondendo a "Alma Perdida" — uma carta rara de Loot que vira uma Alma na hora em que é jogada! Vire o Isaac (↷) pra jogar ela agora!',
    },
    expectedAction: 'TAP_CHARACTER',
    anchorId: 'player-character',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_lost_soul',
    stage: 'victory',
    title: { en: 'Play The Lost Soul (Soul #3!)', 'pt-BR': 'Jogue Alma Perdida (Alma #3!)' },
    body: {
      en: 'Click "The Lost Soul" to jump to 3/4 Souls! Just ONE more Soul and you win the match!',
      'pt-BR': 'Clique em "Alma Perdida" para chegar a 3/4 Almas! Só falta UMA Alma para vencer a partida!',
    },
    expectedAction: 'PLAY_LOOT',
    expectedCardId: 'the_lost_soul',
    anchorId: 'hand-card-the_lost_soul',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_attack_duke',
    stage: 'victory',
    title: { en: 'Attack The Duke of Flies for Soul #4!', 'pt-BR': 'Ataque O Duque das Moscas pela Alma #4!' },
    body: {
      en: 'Click "The Duke of Flies" (2/4 HP left, hits on 3+)! Defeating him gives you your 4th Soul and wins the game on the spot!',
      'pt-BR': 'Clique em "O Duque das Moscas" (faltam 2 HP, acerta no 3+)! Derrotar ele te dá a 4ª Alma e você vence a partida na hora!',
    },
    expectedAction: 'ATTACK_MONSTER_SLOT',
    expectedSlot: 1,
    anchorId: 'monster-slot-1',
    preferredSide: 'bottom',
  },
  {
    id: 'm_t5_duke_roll_1',
    stage: 'victory',
    title: { en: 'Roll #1 vs The Duke of Flies', 'pt-BR': 'Dado #1 contra O Duque' },
    body: {
      en: 'Click "Roll Attack D6" (you need 3+ to hit!).',
      'pt-BR': 'Clique em "Rolar Dado" (precisa de 3+ para acertar!).',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_duke_roll_2',
    stage: 'victory',
    title: { en: '1 HP left — roll for the WIN!', 'pt-BR': 'Falta 1 de vida — role pela VITÓRIA!' },
    body: {
      en: 'Hit (5)! The Duke is down to 1/4 HP. Click "Roll Attack D6" for the winning blow!',
      'pt-BR': 'Acertou (5)! O Duque caiu pra 1/4 HP. Clique em "Rolar Dado" para o golpe da vitória!',
    },
    expectedAction: 'ROLL_ATTACK',
    anchorId: 'roll-attack-btn',
    preferredSide: 'top',
  },
  {
    id: 'm_t5_blessing_win',
    stage: 'victory',
    title: { en: 'Rolled 1! Use Isaac’s Blessing Room to win!', 'pt-BR': 'Tirou 1! Use a Sala Bênção do Isaac para vencer!' },
    body: {
      en: 'Whoa — you rolled a 1! Good thing you swapped the Room last turn: "Isaac’s Blessing" lets you reroll any 1 or 6! Click the Room card to reroll and claim Soul #4!',
      'pt-BR': 'Uau — tirou 1! Que sorte ter trocado a Sala no turno passado: "Bênção do Isaac" deixa rerolar qualquer 1 ou 6! Clique na Sala para rerolar e conquistar a Alma #4!',
    },
    tip: {
      en: 'The instant any player reaches 4 Souls, the game ends immediately!',
      'pt-BR': 'No instante em que alguém chega em 4 Almas, o jogo termina imediatamente!',
    },
    expectedAction: 'ACTIVATE_ROOM',
    anchorId: 'room-slot',
    preferredSide: 'left',
  },
];

export function getStageStartStepIndex(stage: MatchStageId): number {
  const idx = MATCH_STEPS.findIndex((s) => s.stage === stage);
  return idx >= 0 ? idx : 0;
}

/**
 * Replays deterministic transitions cleanly up to any target step index
 * so jumping directly to any stage produces the exact authentic 4-player table state.
 */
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
    // ============ STAGE 1 ============
    case 'm_welcome':
      play(() => sfx.cardPlay());
      return { board, completed: true };

    case 'm_setup': {
      play(() => sfx.dice());
      // Round 1 Bots (Clockwise: Cain -> Judas -> Maggy)
      // Cain: recharges, draws 1, peeks with Sleight of Hand, kills Fly (+1¢ -> 4¢), Slot 0 refills Big Spider
      board.seats.cain.character.tapped = false;
      board.seats.cain.items[0].tapped = true;
      board.seats.cain.coins = 4;
      board.seats.cain.hand.push(inst('cents_3'));
      board.lootDeckCount -= 1;
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards = [inst('big_spider')];
      board.seats.cain.speech = {
        en: 'Peeked with Sleight of Hand & squashed Fly (+1¢)!',
        'pt-BR': 'Espiei com Mãos-Ágeis e matei a Mosca (+1¢)!',
      };
      // Judas: recharges, draws 1, plays 4¢ (3 -> 7¢), passes
      board.seats.judas.character.tapped = false;
      board.seats.judas.coins = 7;
      board.lootDeckCount -= 1;
      board.seats.judas.speech = {
        en: 'Played 4 Cents! (7¢). Saving up for the Shop!',
        'pt-BR': 'Joguei 4 centavos! (7¢). Guardando pra Loja!',
      };
      // Maggy: recharges, draws 1, plays 3¢ (3 -> 6¢), passes clockwise to YOU
      board.seats.maggy.character.tapped = false;
      board.seats.maggy.coins = 6;
      board.lootDeckCount -= 1;
      board.seats.maggy.speech = {
        en: 'Played 3 Cents! (6¢). Your turn, Isaac!',
        'pt-BR': 'Joguei 3 centavos! (6¢). Sua vez, Isaac!',
      };
      healAll(board);
      board.activeSeat = 'player';
      board.prioritySeat = 'player';
      pushLog(
        board,
        'action',
        'Round 1 (Clockwise): Cain killed Fly (+1¢), Judas gained 4¢, Maggy gained 3¢. Your turn!',
        'Rodada 1 (Horário): Cain matou Mosca (+1¢), Judas ganhou 4¢, Maggy ganhou 3¢. Sua vez!'
      );
      return { board, completed: true };
    }

    case 'm_round1_bots':
      play(() => sfx.stepDone());
      board.phase = 'start_recharge';
      return { board, completed: true };

    // ============ STAGE 2: TURN 1 ============
    case 'm_t1_recharge':
      play(() => sfx.tap());
      board.seats.player.character.tapped = false;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.phase = 'start_loot';
      pushLog(board, 'action', 'Turn 1 Start: Recharged Isaac and The D6.', 'Início do Turno 1: Recarregou Isaac e O D6.');
      return { board, completed: true };

    case 'm_t1_loot':
      play(() => sfx.cardPlay());
      board.lootDeckCount -= 1;
      board.seats.player.hand.push(inst('bomb'));
      board.phase = 'action';
      board.seats.player.lootPlaysLeft = 1;
      pushLog(board, 'action', 'Loot Step: Drew 1 card (Bomb!).', 'Compra do Turno: Comprou 1 carta (Bomba!).');
      return { board, completed: true };

    case 'm_t1_play_5c':
      play(() => sfx.coin());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'cents_5');
      board.seats.player.coins += 5; // 3 -> 8¢
      board.seats.player.lootPlaysLeft = 0;
      pushLog(board, 'action', 'Played A Nickel! (Free Loot) → 8¢.', 'Jogou 5 centavos! (Loot grátis) → 8¢.');
      return { board, completed: true };

    case 'm_t1_tap_isaac':
      play(() => sfx.tap());
      board.seats.player.character.tapped = true;
      board.seats.player.lootPlaysLeft = 1;
      pushLog(board, 'action', 'Tapped Isaac (↷) for +1 Loot play.', 'Virou Isaac (↷) para +1 jogada de Loot.');
      return { board, completed: true };

    case 'm_t1_play_4c':
      play(() => sfx.coin());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'cents_4');
      board.seats.player.coins += 4; // 8 -> 12¢
      board.seats.player.lootPlaysLeft = 0;
      pushLog(board, 'action', 'Played 4 Cents! → 12¢.', 'Jogou 4 centavos! → 12¢.');
      return { board, completed: true };

    case 'm_t1_buy_meat': {
      play(() => sfx.stepDone());
      const bought = board.shopSlots[0];
      if (bought) {
        board.seats.player.coins -= 10; // 12 -> 2¢
        board.seats.player.items.push(bought);
        board.treasureDeckCount -= 1;
        board.shopSlots[0] = inst('battery_pack');
      }
      pushLog(
        board,
        'action',
        'Bought Meat! (10¢ → 2¢ left). Shop refilled with Battery Pack.',
        'Comprou Carne! (10¢ → sobraram 2¢). Loja reposta com Pacote de Baterias.'
      );
      return { board, completed: true };
    }

    case 'm_t1_attack_gaper':
      play(() => sfx.cardPlay());
      board.phase = 'combat';
      board.combatTargetSlot = 1;
      pushLog(board, 'combat', 'Attacked Gaper (2 HP, 4+ evasion)!', 'Atacou o Gaper (2 HP, esquiva 4+)!');
      return { board, completed: true };

    case 'm_t1_roll_1':
      play(() => sfx.dice());
      board.stack.push({
        id: uid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs Gaper', 'pt-BR': 'Dado de Ataque vs Gaper' },
        description: {
          en: 'Rolled 2 (+1 Meat! = 3 — misses 4+!). Waiting on the Stack.',
          'pt-BR': 'Tirou 2 (+1 Carne! = 3 — erra 4+!). Esperando na Pilha.',
        },
        diceValue: 2,
        diceStep: 3,
        diceTargetEvasion: 4,
      });
      pushLog(board, 'stack', 'Rolled 2 vs Gaper (on the Stack).', 'Tirou 2 contra o Gaper (na Pilha).');
      return { board, completed: true };

    case 'm_t1_d6':
      play(() => sfx.tap());
      board.seats.player.items[0].tapped = true;
      board.stack.push({
        id: uid('stk'),
        kind: 'ability',
        controller: 'player',
        cardId: 'the_d6',
        title: { en: 'The D6 (↷): Reroll Attack Die', 'pt-BR': 'O D6 (↷): Rerolar Dado' },
        description: {
          en: 'On TOP of the Stack! Resolves before the 2 can hurt you.',
          'pt-BR': 'No TOPO da Pilha! Resolve antes do 2 te dar dano.',
        },
      });
      return { board, completed: true };

    case 'm_t1_resolve_d6': {
      play(() => sfx.hit());
      board.stack = [];
      const gaper = board.monsterSlots[1].cards[0];
      if (gaper) gaper.damage = 1;
      pushLog(
        board,
        'combat',
        'The D6 rerolled 2 → 3 (+1 Meat! = 4 HIT!). Gaper is at 1/2 HP.',
        'O D6 rerolou 2 → 3 (+1 Carne! = 4 ACERTO!). Gaper caiu para 1/2 HP.'
      );
      return { board, completed: true };
    }

    case 'm_t1_roll_2':
      play(() => sfx.stepDone());
      board.seats.player.coins += 3; // 2 -> 5¢
      board.combatTargetSlot = null;
      board.phase = 'action';
      board.monsterDeckCount -= 1;
      board.monsterSlots[1].cards = [inst('monstro')];
      pushLog(
        board,
        'combat',
        'Rolled 4 (+1 Meat! = 5 HIT!) and defeated Gaper (+3¢ → 5¢)! Boss Monstro entered Slot 2.',
        'Tirou 4 (+1 Carne! = 5 ACERTO!) e derrotou Gaper (+3¢ → 5¢)! Chefe Monstro entrou no Espaço 2.'
      );
      return { board, completed: true };

    case 'm_t1_end': {
      play(() => sfx.stepDone());
      // End of Turn 1: Heal all -> Round 2 Bots (Clockwise: Cain -> Judas -> Maggy)
      healAll(board);
      board.turnNumber = 2;
      // Cain: recharges, draws 1, attacks Monstro (4/4 HP): hits twice, misses twice & DIES!
      // Pays Death Penalty (-1¢: 4 -> 3¢, discards 1 loot, taps Cain & Sleight of Hand) -> End of Cain's turn: BOTH Cain & Monstro heal back to FULL HP!
      board.seats.cain.coins = 3;
      board.seats.cain.character.tapped = true;
      board.seats.cain.items[0].tapped = true;
      board.lootDeckCount -= 1;
      board.seats.cain.speech = {
        en: 'Monstro killed me! Worse: when my turn ended, Monstro healed right back to 4/4 HP!',
        'pt-BR': 'O Monstro me matou! E pior: quando meu turno acabou, ele curou TUDO de volta pra 4/4 HP!',
      };
      // Judas: recharges (Book of Belial stays upright & ready!), draws 1, saves his 7¢, passes
      board.seats.judas.character.tapped = false;
      board.seats.judas.items[0].tapped = false;
      board.lootDeckCount -= 1;
      board.seats.judas.speech = {
        en: 'Keeping Book of Belial ready in case anyone tries to kill Monstro…',
        'pt-BR': 'Vou deixar a Bíblia Satânica pronta se alguém tentar matar o Monstro…',
      };
      // Maggy: draws 1, plays 3¢ (6 -> 9¢), passes clockwise to YOU
      board.seats.maggy.coins = 9;
      board.lootDeckCount -= 1;
      board.seats.maggy.speech = {
        en: 'Up to 9¢ — almost ready to shop! Your turn, Isaac.',
        'pt-BR': 'Cheguei em 9¢ — quase na Loja! Sua vez, Isaac.',
      };
      healAll(board); // Guarantees Monstro is 4/4 HP and Cain is 2/2 HP!
      board.activeSeat = 'player';
      board.prioritySeat = 'player';
      board.phase = 'start_recharge';
      pushLog(
        board,
        'info',
        'Round 2: Cain attacked Monstro and died — at end of Cain’s turn, Monstro healed back to full 4/4 HP!',
        'Rodada 2: Cain atacou Monstro e morreu — no fim do turno do Cain, o Monstro curou de volta para 4/4 HP!'
      );
      return { board, completed: true };
    }

    // ============ STAGE 3: TURN 2 ============
    case 'm_t2_bots_recap':
      play(() => sfx.tap());
      board.seats.player.character.tapped = false;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.phase = 'start_loot';
      return { board, completed: true };

    case 'm_t2_loot':
      play(() => sfx.cardPlay());
      board.lootDeckCount -= 1;
      board.seats.player.hand.push(inst('cents_3'));
      board.phase = 'action';
      board.seats.player.lootPlaysLeft = 1;
      pushLog(board, 'action', 'Turn 2 Loot Step: Drew 3 Cents!.', 'Compra do Turno 2: Comprou 3 centavos!.');
      return { board, completed: true };

    case 'm_t2_attack_monstro':
      play(() => sfx.cardPlay());
      board.phase = 'combat';
      board.combatTargetSlot = 1;
      pushLog(board, 'combat', 'Attacked full-HP Monstro (4/4 HP, 4+ evasion)!', 'Atacou Monstro com vida cheia (4/4 HP, esquiva 4+)!');
      return { board, completed: true };

    case 'm_t2_roll_1': {
      play(() => sfx.hit());
      const m = board.monsterSlots[1].cards[0];
      if (m) m.damage = 1;
      pushLog(board, 'combat', 'Rolled 5 (+1 Meat! = 6 HIT!). Monstro is at 3/4 HP.', 'Tirou 5 (+1 Carne! = 6 ACERTO!). Monstro caiu pra 3/4 HP.');
      return { board, completed: true };
    }

    case 'm_t2_play_bomb': {
      play(() => sfx.hit());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'bomb');
      board.seats.player.lootPlaysLeft = 0;
      const m = board.monsterSlots[1].cards[0];
      if (m) m.damage = 2;
      pushLog(board, 'combat', 'Played Bomb! (Free Loot) → 1 damage to Monstro (2/4 HP).', 'Jogou Bomba! (Loot grátis) → 1 de dano no Monstro (2/4 HP).');
      return { board, completed: true };
    }

    case 'm_t2_roll_2': {
      play(() => sfx.hit());
      const m = board.monsterSlots[1].cards[0];
      if (m) m.damage = 3;
      pushLog(board, 'combat', 'Rolled 4 (+1 Meat! = 5 HIT!). Monstro is at 1/4 HP!', 'Tirou 4 (+1 Carne! = 5 ACERTO!). Monstro caiu pra 1/4 HP!');
      return { board, completed: true };
    }

    case 'm_t2_roll_3':
      play(() => sfx.dice());
      board.stack.push({
        id: uid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs Monstro', 'pt-BR': 'Dado de Ataque vs Monstro' },
        description: {
          en: 'Rolled 3 (+1 Meat! = 4 HIT against 4+!).',
          'pt-BR': 'Tirou 3 (+1 Carne! = 4 ACERTO contra 4+!).',
        },
        diceValue: 3,
        diceStep: 3,
        diceTargetEvasion: 4,
      });
      board.seats.judas.items[0].tapped = true;
      board.seats.judas.speech = {
        en: 'Not so fast! Book of Belial: -1 to your roll (4 → 3 MISS)!',
        'pt-BR': 'Nem pensar! Bíblia Satânica: -1 no seu dado (4 → 3 ERRO)!',
      };
      board.stack.push({
        id: uid('stk'),
        kind: 'ability',
        controller: 'judas',
        cardId: 'book_of_belial',
        title: { en: 'Judas: Book of Belial (-1)', 'pt-BR': 'Judas: Bíblia Satânica (-1)' },
        description: {
          en: 'Turns your 3 (+1 Meat = 4) into a 3 MISS unless you cancel it!',
          'pt-BR': 'Transforma seu 3 (+1 Carne = 4) em 3 ERRO se você não cancelar!',
        },
      });
      pushLog(board, 'danger', 'Judas responded with Book of Belial (-1) on TOP of the Stack!', 'Judas respondeu com Bíblia Satânica (-1) no TOPO da Pilha!');
      return { board, completed: true };

    case 'm_t2_tap_isaac':
      play(() => sfx.tap());
      board.seats.player.character.tapped = true;
      board.seats.player.lootPlaysLeft = 1;
      return { board, completed: true };

    case 'm_t2_butter_bean':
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
          en: 'TOP of the Stack! Resolves FIRST and cancels Judas’s Book.',
          'pt-BR': 'TOPO da Pilha! Resolve PRIMEIRO e cancela o livro do Judas.',
        },
      });
      return { board, completed: true };

    case 'm_t2_resolve_monstro':
      play(() => sfx.soul());
      board.stack = [];
      board.combatTargetSlot = null;
      board.phase = 'action';
      board.seats.player.souls.push(inst('monstro'));
      board.seats.player.coins += 6; // 5 -> 11¢
      board.monsterDeckCount -= 1;
      board.monsterSlots[1].cards = [inst('duke_of_flies')];
      board.seats.judas.speech = {
        en: 'Nooo! Butter Bean canceled my Book!',
        'pt-BR': 'Nããão! O Feijão Branco cancelou meu livro!',
      };
      pushLog(
        board,
        'soul',
        'Butter Bean! canceled Book of Belial — Monstro defeated (+6¢ → 11¢, Soul #1)! Duke of Flies entered Slot 2.',
        'Feijão Branco! cancelou o livro — Monstro derrotado (+6¢ → 11¢, Alma #1)! O Duque das Moscas entrou no Espaço 2.'
      );
      return { board, completed: true };

    case 'm_t2_buy_battery': {
      play(() => sfx.stepDone());
      const bought = board.shopSlots[0];
      if (bought) {
        board.seats.player.coins -= 10; // 11 -> 1¢
        board.seats.player.items.push(bought); // index 2: battery_pack (counters: 0)
        board.treasureDeckCount -= 1;
        board.shopSlots[0] = inst('the_relic');
      }
      pushLog(
        board,
        'action',
        'Bought Battery Pack (10¢ → 1¢ left). Shop refilled with The Relic.',
        'Comprou Pacote de Baterias (10¢ → sobrou 1¢). Loja reposta com Relíquia.'
      );
      return { board, completed: true };
    }

    case 'm_t2_end': {
      play(() => sfx.stepDone());
      // End of Turn 2: Battery Pack triggers (+1 counter -> ★1), heal all!
      const bp = board.seats.player.items.find((i) => i.cardId === 'battery_pack');
      if (bp) bp.counters = 1;
      healAll(board);

      // Round 3 Bots (Clockwise: Cain -> Judas -> Maggy)
      board.turnNumber = 3;
      // Cain: recharges, draws 1, plays 4¢ + 3¢ -> 10¢, buys The Relic (Shop 0 refills Spoon Bender)
      board.seats.cain.character.tapped = false;
      board.seats.cain.items[0].tapped = false;
      board.seats.cain.coins = 0;
      board.seats.cain.items.push(inst('the_relic'));
      board.treasureDeckCount -= 1;
      board.shopSlots[0] = inst('spoon_bender');
      board.lootDeckCount -= 1;
      board.seats.cain.speech = {
        en: 'Bought The Relic from the Shop!',
        'pt-BR': 'Comprei a Relíquia na Loja!',
      };
      // Judas: recharges Book of Belial, draws 1, stays at 7¢
      board.seats.judas.items[0].tapped = false;
      board.lootDeckCount -= 1;
      // Maggy: recharges, draws 1, plays 3¢ (9 -> 12¢), buys Spoon Bender (Shop 0 refills Bum-bo!) -> 2¢
      board.seats.maggy.coins = 2;
      board.seats.maggy.items.push(inst('spoon_bender'));
      board.treasureDeckCount -= 1;
      board.shopSlots[0] = inst('bum_bo');
      board.lootDeckCount -= 1;
      board.seats.maggy.speech = {
        en: 'Bought Spoon Bender! Your turn, Isaac.',
        'pt-BR': 'Comprei Dobrador de Colher! Sua vez, Isaac.',
      };
      healAll(board);
      // Player Turn 3 starts: Recharge automatically into Loot Step
      board.activeSeat = 'player';
      board.prioritySeat = 'player';
      board.seats.player.character.tapped = false;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.phase = 'start_loot';
      pushLog(
        board,
        'info',
        'End of Turn 2: Battery Pack gained ★ 1. Round 3: Cain bought The Relic, Maggy bought Spoon Bender. Your Turn 3!',
        'Fim do Turno 2: Pacote de Baterias ganhou ★ 1. Rodada 3: Cain comprou Relíquia, Maggy comprou Dobrador de Colher. Seu Turno 3!'
      );
      return { board, completed: true };
    }

    // ============ STAGE 4: TURN 3 ============
    case 'm_t3_loot':
      play(() => sfx.cardPlay());
      board.lootDeckCount -= 1;
      board.seats.player.hand.push(inst('bomb'));
      board.phase = 'action';
      board.seats.player.lootPlaysLeft = 1;
      pushLog(board, 'action', 'Turn 3 Loot Step: Drew Bomb!.', 'Compra do Turno 3: Comprou Bomba!.');
      return { board, completed: true };

    case 'm_t3_attack_spider':
      play(() => sfx.cardPlay());
      board.phase = 'combat';
      board.combatTargetSlot = 0;
      pushLog(board, 'combat', 'Attacked Big Spider (3/3 HP, 4+ evasion)!', 'Atacou a Aranha Grande (3/3 HP, esquiva 4+)!');
      return { board, completed: true };

    case 'm_t3_spider_roll_1': {
      play(() => sfx.hit());
      const sp = board.monsterSlots[0].cards[0];
      if (sp) sp.damage = 1;
      pushLog(board, 'combat', 'Rolled 5 (+1 Meat! = 6 HIT!). Big Spider is at 2/3 HP.', 'Tirou 5 (+1 Carne! = 6 ACERTO!). Aranha caiu para 2/3 HP.');
      return { board, completed: true };
    }

    case 'm_t3_spider_roll_2':
      play(() => sfx.hit());
      board.seats.player.hp = 1;
      pushLog(board, 'danger', 'Rolled 1 (+1 Meat! = 2 MISS!). Big Spider dealt 1 damage → You are at 1/2 HP!', 'Tirou 1 (+1 Carne! = 2 ERRO!). Aranha causou 1 de dano → Você caiu para 1/2 HP!');
      return { board, completed: true };

    case 'm_t3_spider_roll_3': {
      play(() => sfx.hit());
      const sp = board.monsterSlots[0].cards[0];
      if (sp) sp.damage = 2;
      pushLog(board, 'combat', 'Rolled 4 (+1 Meat! = 5 HIT!). Both you and Big Spider are at 1 HP!', 'Tirou 4 (+1 Carne! = 5 ACERTO!). Os dois estão com 1 de vida!');
      return { board, completed: true };
    }

    case 'm_t3_spider_roll_fatal':
      play(() => sfx.dice());
      board.stack.push({
        id: uid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Fatal Miss vs Big Spider!', 'pt-BR': 'Erro Fatal vs Aranha Grande!' },
        description: {
          en: 'Rolled 2 (+1 Meat! = 3 MISS!). If this resolves, Big Spider deals 1 lethal damage to you!',
          'pt-BR': 'Tirou 2 (+1 Carne! = 3 ERRO!). Se resolver, a Aranha te dá 1 de dano e você morre!',
        },
        diceValue: 2,
        diceStep: 3,
        diceTargetEvasion: 4,
      });
      return { board, completed: true };

    case 'm_t3_bomb_fizzle':
      play(() => sfx.cardPlay());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'bomb');
      board.seats.player.lootPlaysLeft = 0;
      board.stack.push({
        id: uid('stk'),
        kind: 'damage',
        controller: 'player',
        cardId: 'bomb',
        title: { en: 'Bomb! → 1 Damage to Big Spider', 'pt-BR': 'Bomba! → 1 de Dano na Aranha Grande' },
        description: {
          en: 'TOP of the Stack! Kills Big Spider BEFORE your fatal miss resolves!',
          'pt-BR': 'TOPO da Pilha! Mata a Aranha ANTES do seu erro fatal resolver!',
        },
      });
      return { board, completed: true };

    case 'm_t3_resolve_fizzle':
      play(() => sfx.stepDone());
      board.stack = [];
      board.combatTargetSlot = null;
      board.phase = 'action';
      board.lootDeckCount -= 1;
      board.seats.player.hand.push(inst('soul_heart')); // Big Spider Reward: Loot 1
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards = [inst('fly')];
      board.seats.cain.speech = {
        en: 'Sick Bomb! Your miss fizzled harmlessly!',
        'pt-BR': 'Bomba genial! Seu erro sumiu sem te acertar!',
      };
      pushLog(
        board,
        'action',
        'Bomb! killed Big Spider — fatal miss FIZZLED! Reward: Loot 1 (Soul Heart) + Bonus Monster Deck attack!',
        'Bomba! matou Aranha Grande — erro fatal CANCELADO (Fizzle)! Recompensa: 1 Loot (Coração da alma) + ataque extra no Deck!'
      );
      return { board, completed: true };

    case 'm_t3_attack_deck':
      play(() => sfx.hit());
      board.monsterDeckCount -= 1;
      board.stack.push({
        id: uid('stk'),
        kind: 'event',
        controller: 'game',
        cardId: 'troll_bombs',
        title: { en: 'Event: Troll Bombs! (2 Damage)', 'pt-BR': 'Evento: Bombas Troll! (2 de Dano)' },
        description: {
          en: 'Take 2 damage! Events trigger immediately and go to discard.',
          'pt-BR': 'Sofra 2 de dano! Eventos ativam na hora e vão pro descarte.',
        },
      });
      pushLog(board, 'danger', 'Monster Deck flipped Event: Troll Bombs! (2 damage).', 'Deck de Monstros revelou Evento: Bombas Troll! (2 de dano).');
      return { board, completed: true };

    case 'm_t3_tap_isaac_sh':
      play(() => sfx.tap());
      board.seats.player.character.tapped = true;
      board.seats.player.lootPlaysLeft = 1;
      return { board, completed: true };

    case 'm_t3_play_sh':
      play(() => sfx.death());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'soul_heart');
      board.seats.player.lootPlaysLeft = 0;
      board.stack = [];
      board.seats.player.hp = 0;
      board.seats.player.deadThisTurn = true;
      pushLog(
        board,
        'danger',
        'Soul Heart blocked 1 damage (2 → 1), but at 1 HP you still fell to 0 HP! Pay Death Penalty.',
        'Coração da alma bloqueou 1 de dano (2 → 1), mas com 1 de vida você caiu pra 0! Pague a Penalidade.'
      );
      return { board, completed: true };

    case 'm_t3_death_penalty': {
      play(() => sfx.stepDone());
      // Death Penalty: destroy Meat! (The D6 is Eternal!), discard 3 Cents!, lose 1¢ (1 -> 0¢), tap ↷ items
      board.seats.player.items = board.seats.player.items.filter((i) => i.cardId !== 'meat');
      board.seats.player.hand = [];
      board.seats.player.coins = Math.max(0, board.seats.player.coins - 1); // 1 -> 0¢
      // End of Turn 3: Battery Pack triggers (+1 counter -> ★2), ALL players & monsters heal to full!
      const bp = board.seats.player.items.find((i) => i.cardId === 'battery_pack');
      if (bp) bp.counters = 2;
      healAll(board);

      // Round 4 Bots (Clockwise: Cain -> Judas -> Maggy)
      board.turnNumber = 4;
      // Cain: attacks Monster Deck blindly -> flips Gaper ON TOP of Slot 1 (covering The Duke of Flies!), misses twice and dies!
      board.monsterDeckCount -= 1;
      board.monsterSlots[1].cards.push(inst('gaper')); // Covers Duke of Flies underneath!
      board.lootDeckCount -= 1;
      board.seats.cain.speech = {
        en: 'Attacked the deck and covered Duke of Flies with Gaper… then died! (Gaper healed at end of my turn!)',
        'pt-BR': 'Ataquei o deck e cobri O Duque das Moscas com Gaper… e morri! (Gaper curou no fim da minha vez!)',
      };
      // Judas: draws 1, stays at 7¢, passes
      board.lootDeckCount -= 1;
      board.seats.judas.speech = {
        en: 'Still saving my 7¢!',
        'pt-BR': 'Ainda guardando meus 7¢!',
      };
      // Maggy: draws 1, plays 3¢ (2 -> 5¢), passes clockwise to YOU
      board.seats.maggy.coins = 5;
      board.lootDeckCount -= 1;
      healAll(board);

      // Start of Turn 4: Recharge automatically into Loot Step
      board.activeSeat = 'player';
      board.prioritySeat = 'player';
      board.seats.player.character.tapped = false;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.phase = 'start_loot';
      pushLog(
        board,
        'info',
        'Death Penalty paid (Meat! destroyed; The D6 stayed safe!). Battery Pack → ★ 2. Everyone healed! Cain covered Duke with Gaper.',
        'Penalidade paga (Carne! destruída; O D6 salvo por ser Eterno!). Pacote → ★ 2. Todos curaram! Cain cobriu O Duque com Gaper.'
      );
      return { board, completed: true };
    }

    // ============ STAGE 5: TURN 4 ============
    case 'm_t4_loot':
      play(() => sfx.cardPlay());
      board.lootDeckCount -= 1;
      board.seats.player.hand.push(inst('cents_3'));
      board.phase = 'action';
      board.seats.player.lootPlaysLeft = 1;
      pushLog(board, 'action', 'Turn 4 Loot Step: Drew 3 Cents!.', 'Compra do Turno 4: Comprou 3 centavos!.');
      return { board, completed: true };

    case 'm_t4_room_chest':
      play(() => sfx.dice());
      // Eternal Chest $: Discard 3 Cents! -> Roll 6 -> Gain +1 Treasure (Guppy's Head) AND Loot 1 (Counterfeit Penny)!
      board.seats.player.hand = [];
      board.treasureDeckCount -= 1;
      board.lootDeckCount -= 1;
      board.seats.player.items.push(inst('guppys_head')); // index 2
      board.seats.player.hand.push(inst('counterfeit_penny'));
      pushLog(
        board,
        'action',
        'Eternal Chest ($): Discarded 3 Cents!, rolled 6 → Gained Guppy’s Head (+1 Treasure) & Counterfeit Penny (Loot 1)!',
        'Baú Eterno ($): Descartou 3 centavos!, tirou 6 → Ganhou Cabeça do Guppy (+1 Tesouro) e Moeda falsificada (1 Loot)!'
      );
      return { board, completed: true };

    case 'm_t4_trinket':
      play(() => sfx.cardPlay());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'counterfeit_penny');
      board.seats.player.lootPlaysLeft = 0;
      board.seats.player.items.push(inst('counterfeit_penny')); // index 3
      pushLog(
        board,
        'action',
        'Played Trinket Counterfeit Penny → stays in play as Silver Passive Item (+1¢ on coin gains)!',
        'Jogou o Trinket Moeda falsificada → fica na mesa como Item Passivo (+1¢ ao ganhar moedas)!'
      );
      return { board, completed: true };

    case 'm_t4_attack_fly':
      play(() => sfx.cardPlay());
      board.phase = 'combat';
      board.combatTargetSlot = 0;
      pushLog(board, 'combat', 'Attacked Fly (1 HP, 2+ evasion)!', 'Atacou a Mosca (1 HP, esquiva 2+)!');
      return { board, completed: true };

    case 'm_t4_roll_fly':
      play(() => sfx.coin());
      board.combatTargetSlot = null;
      board.phase = 'action';
      board.seats.player.coins += 2; // 1¢ Fly + 1¢ Counterfeit Penny = 2¢!
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards = [inst('curse_of_greed')];
      pushLog(
        board,
        'combat',
        'Rolled 4 — Fly squashed (+2¢ with Counterfeit Penny)! Slot 1 flipped Curse of Greed!',
        'Tirou 4 — Mosca derrotada (+2¢ com Moeda falsificada)! Espaço 1 revelou Maldição da Ganância!'
      );
      return { board, completed: true };

    case 'm_t4_curse':
      play(() => sfx.cancel());
      board.seats.judas.curses.push(inst('curse_of_greed'));
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards = [inst('big_spider')];
      board.seats.judas.speech = {
        en: 'Curse of Greed on me?! -4¢ every turn?!',
        'pt-BR': 'Maldição da Ganância em mim?! -4¢ todo turno?!',
      };
      pushLog(
        board,
        'danger',
        'Sent Curse of Greed to Judas! Slot 1 refilled with Big Spider.',
        'Enviou Maldição da Ganância para Judas! Espaço 1 reposto com Aranha Grande.'
      );
      return { board, completed: true };

    case 'm_t4_guppys_head': {
      play(() => sfx.tap());
      const gh = board.seats.player.items.find((i) => i.cardId === 'guppys_head');
      if (gh) gh.tapped = true;
      board.activeBarter = {
        active: true,
        askCoins: 3,
        message: {
          en: 'Wait! I’ll GIVE you 3¢ right now if you use Guppy’s Head on Maggy instead of me!',
          'pt-BR': 'Espera! Eu te DOU 3¢ agora se você usar a Cabeça do Guppy na Maggy em vez de em mim!',
        },
        promise: {
          en: 'Judas pays you 3¢ (not binding!)',
          'pt-BR': 'Judas te paga 3¢ (promessa não-obrigatória!)',
        },
      };
      return { board, completed: true };
    }

    case 'm_t4_barter':
      play(() => sfx.coin());
      board.activeBarter = null;
      board.seats.judas.coins -= 3; // 8 -> 5¢
      board.seats.player.coins += 3; // 2 -> 5¢ (NO Counterfeit Penny trigger on Giving!)
      board.seats.player.hand.push(inst('guppys_hairball'));
      board.seats.maggy.hand = board.seats.maggy.hand.filter((c) => c.cardId !== 'guppys_hairball');
      board.seats.judas.speech = { en: 'Pleasure doing business!', 'pt-BR': 'Ótimo negócio!' };
      board.seats.maggy.speech = {
        en: 'Hey! There goes my Guppy’s Hairball!',
        'pt-BR': 'Ei! Lá vai minha Bola de pelo do guppy!',
      };
      pushLog(
        board,
        'info',
        'Barter closed off-stack (+3¢ from Judas — no Counterfeit Penny bonus). Took Guppy’s Hairball from Maggy!',
        'Barganha fechada fora da pilha (+3¢ do Judas — sem bônus da Moeda falsificada). Pegou Bola de pelo do guppy da Maggy!'
      );
      return { board, completed: true };

    case 'm_t4_tap_isaac':
      play(() => sfx.tap());
      board.seats.player.character.tapped = true;
      board.seats.player.lootPlaysLeft = 1;
      return { board, completed: true };

    case 'm_t4_hairball':
      play(() => sfx.cardPlay());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'guppys_hairball');
      board.seats.player.lootPlaysLeft = 0;
      board.seats.player.items.push(inst('guppys_hairball')); // index 4
      pushLog(board, 'soul', '2/2 Guppy items in play — Soul of Guppy unlocked!', '2/2 itens Guppy em jogo — Alma do Guppy liberada!');
      return { board, completed: true };

    case 'm_t4_claim_guppy': {
      play(() => sfx.soul());
      const bs = board.bonusSouls.find((b) => b.card.cardId === 'soul_of_guppy');
      if (bs) {
        bs.claimedBy = 'player';
        board.seats.player.souls.push(bs.card);
      }
      board.phase = 'end_room';
      pushLog(board, 'soul', 'Claimed Bonus Soul: Soul of Guppy! (2/4 Souls)', 'Conquistou Alma Bônus: Alma do Guppy! (2/4 Almas)');
      return { board, completed: true };
    }

    case 'm_t4_swap_room': {
      play(() => sfx.cardPlay());
      // Swap Room to Isaac's Blessing + End of Turn 4 (Battery Pack -> ★3)
      board.roomSlot = inst('isaacs_blessing');
      board.roomDeckCount -= 1;
      const bp = board.seats.player.items.find((i) => i.cardId === 'battery_pack');
      if (bp) bp.counters = 3;
      healAll(board);

      // Round 5 Bots (Clockwise: Cain -> Judas -> Maggy)
      board.turnNumber = 5;
      // Cain kills Gaper covering Slot 1 -> UNCOVERS The Duke of Flies (full 4/4 HP!)
      board.monsterSlots[1].cards.pop(); // Removes Gaper, uncovering Duke of Flies!
      board.seats.cain.coins += 3;
      board.lootDeckCount -= 1;
      board.seats.cain.speech = {
        en: 'Killed Gaper (+3¢) — uncovered The Duke of Flies underneath!',
        'pt-BR': 'Matei o Gaper (+3¢) — descobri O Duque das Moscas que estava embaixo!',
      };
      // Judas loses 4¢ to Curse of Greed (5 -> 1¢)!
      board.seats.judas.coins = Math.max(0, board.seats.judas.coins - 4);
      board.lootDeckCount -= 1;
      board.seats.judas.speech = {
        en: 'Curse of Greed took 4¢ from me!!',
        'pt-BR': 'A Maldição da Ganância levou 4¢ meus!!',
      };
      // Maggy passes clockwise to YOU
      board.lootDeckCount -= 1;
      healAll(board);

      // Start of Turn 5: Recharge automatically into Loot Step
      board.activeSeat = 'player';
      board.prioritySeat = 'player';
      board.seats.player.character.tapped = false;
      board.seats.player.items.forEach((i) => (i.tapped = false));
      board.phase = 'start_loot';
      pushLog(
        board,
        'action',
        'Swapped Room to Isaac’s Blessing! Battery Pack → ★ 3. Cain uncovered Duke of Flies; Judas lost 4¢ to Curse!',
        'Trocou a Sala para Bênção do Isaac! Pacote → ★ 3. Cain descobriu O Duque das Moscas; Judas perdeu 4¢ pela Maldição!'
      );
      return { board, completed: true };
    }

    // ============ STAGE 6: TURN 5 — VICTORY! ============
    case 'm_t5_loot':
      play(() => sfx.cardPlay());
      board.lootDeckCount -= 1;
      board.seats.player.hand.push(inst('cents_5'));
      board.phase = 'action';
      board.seats.player.lootPlaysLeft = 1;
      pushLog(board, 'action', 'Turn 5 Loot Step: Drew A Nickel! (5¢).', 'Compra do Turno 5: Comprou 5 centavos!.');
      return { board, completed: true };

    case 'm_t5_nickel':
      play(() => sfx.coin());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'cents_5');
      board.seats.player.lootPlaysLeft = 0;
      board.seats.player.coins += 6; // 5¢ + 1¢ Counterfeit Penny = 6¢ (5 -> 11¢)!
      pushLog(board, 'action', 'Played A Nickel! (+1¢ Counterfeit Penny = +6¢ → 11¢)!', 'Jogou 5 centavos! (+1¢ Moeda falsificada = +6¢ → 11¢)!');
      return { board, completed: true };

    case 'm_t5_buy_mrboom': {
      play(() => sfx.stepDone());
      const bought = board.shopSlots[1];
      if (bought) {
        board.seats.player.coins -= 10; // 11 -> 1¢
        board.seats.player.items.push(bought); // index 5: mr_boom
        board.treasureDeckCount -= 1;
        board.shopSlots[1] = inst('guppys_head');
      }
      pushLog(board, 'action', 'Bought Mr. Boom (10¢ → 1¢ left)!', 'Comprou Mr. Boom (10¢ → sobrou 1¢)!');
      return { board, completed: true };
    }

    case 'm_t5_mrboom_1': {
      play(() => sfx.hit());
      const boom = board.seats.player.items.find((i) => i.cardId === 'mr_boom');
      if (boom) boom.tapped = true;
      const duke = board.monsterSlots[1].cards[0];
      if (duke) duke.damage = 1;
      pushLog(
        board,
        'combat',
        'Mr. Boom dealt 1 damage to The Duke of Flies (Duke’s roll: 4, not 1) → 3/4 HP!',
        'Mr. Boom deu 1 de dano no Duque das Moscas (dado do Duque: 4, não preveniu) → 3/4 HP!'
      );
      return { board, completed: true };
    }

    case 'm_t5_paid_battery': {
      play(() => sfx.tap());
      const bp = board.seats.player.items.find((i) => i.cardId === 'battery_pack');
      if (bp) bp.counters = Math.max(0, bp.counters - 2); // 3 -> 1
      board.seats.player.items.forEach((i) => (i.tapped = false));
      pushLog(
        board,
        'action',
        'Paid ($) Battery Pack (removed 2 counters → ★ 1): Recharged ALL your items (Mr. Boom ready again)!',
        'Pacote de Baterias ($) removeu 2 marcadores (→ ★ 1): Recarregou TODOS os seus itens (Mr. Boom pronto de novo)!'
      );
      return { board, completed: true };
    }

    case 'm_t5_mrboom_2': {
      play(() => sfx.hit());
      const boom = board.seats.player.items.find((i) => i.cardId === 'mr_boom');
      if (boom) boom.tapped = true;
      const duke = board.monsterSlots[1].cards[0];
      if (duke) duke.damage = 2;
      pushLog(
        board,
        'combat',
        'Mr. Boom fired again! The Duke of Flies dropped to 2/4 HP!',
        'Mr. Boom disparou de novo! O Duque das Moscas caiu para 2/4 HP!'
      );
      return { board, completed: true };
    }

    case 'm_t5_guppys_head': {
      play(() => sfx.cardPlay());
      const gh = board.seats.player.items.find((i) => i.cardId === 'guppys_head');
      if (gh) gh.tapped = true;
      board.seats.maggy.hand = board.seats.maggy.hand.filter((c) => c.cardId !== 'the_lost_soul');
      board.seats.player.hand.push(inst('the_lost_soul'));
      board.seats.maggy.speech = {
        en: 'NOOO! That was my last card — The Lost Soul!!',
        'pt-BR': 'NÃÃÃO! Era minha última carta — a Alma Perdida!!',
      };
      pushLog(
        board,
        'soul',
        'Guppy’s Head took Maggy’s last card: The Lost Soul!',
        'Cabeça do Guppy pegou a última carta da Maggy: Alma Perdida!'
      );
      return { board, completed: true };
    }

    case 'm_t5_tap_isaac':
      play(() => sfx.tap());
      board.seats.player.character.tapped = true;
      board.seats.player.lootPlaysLeft = 1;
      return { board, completed: true };

    case 'm_t5_lost_soul':
      play(() => sfx.soul());
      board.seats.player.hand = board.seats.player.hand.filter((c) => c.cardId !== 'the_lost_soul');
      board.seats.player.lootPlaysLeft = 0;
      board.seats.player.souls.push(inst('the_lost_soul'));
      pushLog(board, 'soul', 'Played The Lost Soul → Soul #3 (3/4 Souls)!', 'Jogou Alma Perdida → Alma #3 (3/4 Almas)!');
      return { board, completed: true };

    case 'm_t5_attack_duke':
      play(() => sfx.cardPlay());
      board.phase = 'combat';
      board.combatTargetSlot = 1;
      pushLog(board, 'combat', 'Attacked The Duke of Flies (2/4 HP left, 3+ to hit)!', 'Atacou O Duque das Moscas (2/4 HP restantes, acerta no 3+)!');
      return { board, completed: true };

    case 'm_t5_duke_roll_1': {
      play(() => sfx.hit());
      const duke = board.monsterSlots[1].cards[0];
      if (duke) duke.damage = 3;
      pushLog(
        board,
        'combat',
        'Rolled 5 (HIT! Duke rolled 4) → The Duke of Flies is down to 1/4 HP!',
        'Tirou 5 (ACERTO! Duque rolou 4) → O Duque das Moscas caiu para 1/4 HP!'
      );
      return { board, completed: true };
    }

    case 'm_t5_duke_roll_2':
      play(() => sfx.dice());
      board.stack.push({
        id: uid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs The Duke of Flies', 'pt-BR': 'Dado de Ataque vs O Duque' },
        description: {
          en: 'Rolled 1 (MISS!) — Isaac’s Blessing Room lets you reroll 1 or 6!',
          'pt-BR': 'Tirou 1 (ERRO!) — a Sala Bênção do Isaac deixa rerolar 1 ou 6!',
        },
        diceValue: 1,
        diceStep: 3,
        diceTargetEvasion: 3,
      });
      return { board, completed: true };

    case 'm_t5_blessing_win':
      play(() => sfx.soul());
      board.stack = [];
      board.combatTargetSlot = null;
      board.monsterSlots[1].cards = [];
      board.seats.player.souls.push(inst('duke_of_flies')); // Soul #4 -> WIN!
      board.winner = 'player';
      board.seats.cain.speech = { en: 'GG Isaac!', 'pt-BR': 'GG Isaac!' };
      board.seats.judas.speech = { en: 'Rematch!!', 'pt-BR': 'Revanche!!' };
      board.seats.maggy.speech = { en: 'Well played!', 'pt-BR': 'Jogou demais!' };
      pushLog(
        board,
        'soul',
        'Isaac’s Blessing rerolled 1 → 5 (HIT!) — The Duke of Flies defeated (4/4 Souls)! YOU WIN!',
        'Bênção do Isaac rerolou 1 → 5 (ACERTO!) — O Duque das Moscas derrotado (4/4 Almas)! VOCÊ VENCEU!'
      );
      return { board, completed: true };

    default:
      return { board, completed: false };
  }
}
