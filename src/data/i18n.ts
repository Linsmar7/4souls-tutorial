import { BiText, Lang, MatchStageId, TurnPhase } from '../types/game';

export function t(text: BiText, lang: Lang): string {
  return text[lang];
}

export const UI = {
  brandSub: {
    en: 'Interactive 4-Player Tabletop Tutorial',
    'pt-BR': 'Tutorial Interativo em Mesa de 4 Jogadores',
  },
  heroTitle: {
    en: 'Learn Four Souls by playing a real match',
    'pt-BR': 'Aprenda Four Souls jogando uma partida real',
  },
  heroDesc: {
    en: 'Sit at a 4-player table with Cain, Judas, and Maggy. Play one real, continuous match turn by turn — every card, coin, item, and heal follows the official rules from Turn 1 until you claim 4 Souls.',
    'pt-BR': 'Sente em uma mesa de 4 jogadores com Cain, Judas e Maggy. Jogue uma partida real e contínua turno por turno — cada carta, moeda, item e cura segue as regras oficiais do Turno 1 até você juntar 4 Almas.',
  },
  startMatch: { en: 'Play Tutorial', 'pt-BR': 'Jogar Tutorial' },
  resumeMatch: { en: 'Resume Match', 'pt-BR': 'Continuar Partida' },
  rulesBtn: { en: 'Official Rulebook', 'pt-BR': 'Regras Oficiais' },
  jumpToLabel: { en: 'Or jump straight to:', 'pt-BR': 'Ou pule direto para:' },
  restartMatch: { en: 'Restart', 'pt-BR': 'Reiniciar' },
  soundOn: { en: 'Sound On', 'pt-BR': 'Som Ligado' },
  soundOff: { en: 'Sound Off', 'pt-BR': 'Som Desligado' },
  close: { en: 'Close', 'pt-BR': 'Fechar' },
  continueBtn: { en: 'Got it', 'pt-BR': 'Entendi' },
  zoomHint: { en: 'Click magnifying glass to zoom any card', 'pt-BR': 'Clique na lupa para ampliar qualquer carta' },
  // Board labels
  shopZone: { en: 'Shop (10¢)', 'pt-BR': 'Loja (10¢)' },
  monsterZone: { en: 'Monsters', 'pt-BR': 'Monstros' },
  roomZone: { en: 'Room', 'pt-BR': 'Sala' },
  bonusSoulsZone: { en: 'Bonus Souls', 'pt-BR': 'Almas Bônus' },
  yourHand: { en: 'Your Hand', 'pt-BR': 'Sua Mão' },
  decks: {
    treasure: { en: 'Treasure', 'pt-BR': 'Tesouro' },
    loot: { en: 'Loot', 'pt-BR': 'Loot' },
    monster: { en: 'Monster', 'pt-BR': 'Monstro' },
    room: { en: 'Room', 'pt-BR': 'Sala' },
  },
  // Action buttons
  rechargeBtn: { en: 'Recharge (↻)', 'pt-BR': 'Recarregar (↻)' },
  rollAttackBtn: { en: 'Roll Attack D6', 'pt-BR': 'Rolar Dado' },
  endTurnBtn: { en: 'End Turn', 'pt-BR': 'Passar a Vez' },
  passPriorityBtn: { en: 'Pass / Resolve Top', 'pt-BR': 'Passar / Resolver Topo' },
  discardRoomBtn: { en: 'Swap Room', 'pt-BR': 'Trocar Sala' },
  stackTitle: { en: 'The Stack (Last In, First Out)', 'pt-BR': 'A Pilha (O Topo Resolve Primeiro)' },
  priorityYou: { en: 'Your Priority', 'pt-BR': 'Sua Prioridade' },
  priorityOther: { en: 'Waiting…', 'pt-BR': 'Aguardando…' },
  barterTitle: { en: 'Barter Deal (Off the Stack)', 'pt-BR': 'Barganha (Fora da Pilha)' },
  barterWarning: {
    en: 'You can only trade ¢ and promises (never items, loot cards, or souls). Promises are not binding — and coins GIVEN in a Barter do not trigger Counterfeit Penny!',
    'pt-BR': 'Só vale trocar ¢ e promessas (nunca itens, cartas ou almas). Promessas não são obrigatórias — e moedas DADAS na Barganha não ativam a Moeda falsificada!',
  },
  acceptDeal: { en: 'Accept Deal', 'pt-BR': 'Aceitar Acordo' },
  declineDeal: { en: 'Decline', 'pt-BR': 'Recusar' },
  wrongActionToast: {
    en: 'Click the highlighted card or button for this step.',
    'pt-BR': 'Clique na carta ou botão destacado para este passo.',
  },
  victoryTitle: {
    en: '4 Souls — You won the match!',
    'pt-BR': '4 Almas — Você venceu a partida!',
  },
  victoryDesc: {
    en: 'You played a full 5-round 4-player match from setup to victory — learning turns, shopping, combat, end-of-turn full healing, the stack, fizzling, events, death penalties, covered monsters, rooms, trinkets, curses, bartering, paid ($) items, and bonus souls!',
    'pt-BR': 'Você jogou uma partida completa de 5 rodadas do início até a vitória — aprendendo na prática turnos, loja, combate, cura total no fim de todo turno, pilha, fizzle, eventos, morte, monstros cobertos, salas, trinkets, maldições, barganha, itens pagos ($) e almas bônus!',
  },
  playAgain: { en: 'Play Again', 'pt-BR': 'Jogar de Novo' },
};

export const STAGE_LABELS: Record<MatchStageId, BiText> = {
  setup: { en: '1. Setup & Round 1', 'pt-BR': '1. Setup e Rodada 1' },
  turn_shop: { en: '2. Turn 1: Shop & Fight', 'pt-BR': '2. Turno 1: Loja e Luta' },
  combat_stack: { en: '3. Turn 2: Boss & Stack', 'pt-BR': '3. Turno 2: Chefe e Pilha' },
  tricks_death: { en: '4. Turn 3: Fizzle & Death', 'pt-BR': '4. Turno 3: Fizzle e Morte' },
  advanced: { en: '5. Turn 4: Room & Barter', 'pt-BR': '5. Turno 4: Sala e Barganha' },
  victory: { en: '6. Turn 5: Combo & Win', 'pt-BR': '6. Turno 5: Combo e Vitória' },
};

export const PHASE_LABELS: Record<TurnPhase, BiText> = {
  setup: { en: 'Setup', 'pt-BR': 'Preparação' },
  start_recharge: { en: 'Start · Recharge', 'pt-BR': 'Início · Recarga' },
  start_loot: { en: 'Start · Loot 1', 'pt-BR': 'Início · Comprar 1' },
  action: { en: 'Action Phase', 'pt-BR': 'Fase de Ação' },
  combat: { en: 'Combat', 'pt-BR': 'Combate' },
  end_room: { en: 'End · Room Choice', 'pt-BR': 'Fim · Trocar Sala' },
  end_heal: { en: 'End · Full Heal', 'pt-BR': 'Fim · Cura Total' },
};
