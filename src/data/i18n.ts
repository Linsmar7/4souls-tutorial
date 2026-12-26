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
    en: 'Sit at a 4-player table with Cain, Judas, and Maggy. The game plays out with real cards and pauses with quick tooltips whenever a new rule comes up — from your first turn to claiming 4 Souls.',
    'pt-BR': 'Sente em uma mesa de 4 jogadores com Cain, Judas e Maggy. A partida rola com as cartas reais e pausa com dicas rápidas sempre que surge uma mecânica nova — do primeiro turno até conquistar 4 Almas.',
  },
  startMatch: { en: 'Play Tutorial', 'pt-BR': 'Jogar Tutorial' },
  resumeMatch: { en: 'Resume Match', 'pt-BR': 'Continuar Partida' },
  rulesBtn: { en: 'Rules Guide', 'pt-BR': 'Guia de Regras' },
  jumpToLabel: { en: 'Or jump straight to:', 'pt-BR': 'Ou pule direto para:' },
  restartMatch: { en: 'Restart', 'pt-BR': 'Reiniciar' },
  soundOn: { en: 'Sound On', 'pt-BR': 'Som Ligado' },
  soundOff: { en: 'Sound Off', 'pt-BR': 'Som Desligado' },
  close: { en: 'Close', 'pt-BR': 'Fechar' },
  continueBtn: { en: 'Got it', 'pt-BR': 'Entendi' },
  zoomHint: { en: 'Click magnifying glass to zoom any card', 'pt-BR': 'Clique na lupa para ampliar qualquer carta' },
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
  rechargeBtn: { en: 'Recharge (↻)', 'pt-BR': 'Recarregar (↻)' },
  rollAttackBtn: { en: 'Roll Attack D6', 'pt-BR': 'Rolar Dado' },
  passPriorityBtn: { en: 'Pass / Resolve Top', 'pt-BR': 'Passar / Resolver Topo' },
  discardRoomBtn: { en: 'Swap Room', 'pt-BR': 'Trocar Sala' },
  stackTitle: { en: 'The Stack (Last In, First Out)', 'pt-BR': 'A Pilha (Último a Entrar Resolve 1º)' },
  priorityYou: { en: 'Your Priority', 'pt-BR': 'Sua Prioridade' },
  priorityOther: { en: 'Waiting…', 'pt-BR': 'Aguardando…' },
  barterTitle: { en: 'Barter Deal (Off-Stack)', 'pt-BR': 'Barganha (Fora da Pilha)' },
  barterWarning: {
    en: 'You can only trade ¢ and promises (never items, loot cards, or souls). Promises are not binding!',
    'pt-BR': 'Só pode trocar ¢ e promessas (nunca itens, cartas ou almas). Promessas não são obrigatórias!',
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
    en: 'You played through a full 4-player game and saw setup, turns, combat, the stack, fizzling, death penalties, trinkets, paid items, curses, rooms, bartering, and bonus souls. You’re ready for the real table!',
    'pt-BR': 'Você jogou uma partida completa de 4 jogadores e viu na prática setup, turnos, combate, pilha, fizzle, morte, trinkets, itens pagos, maldições, salas, barganha e almas bônus. Agora é só abrir a mesa de verdade!',
  },
  playAgain: { en: 'Play Again', 'pt-BR': 'Jogar de Novo' },
};

export const STAGE_LABELS: Record<MatchStageId, BiText> = {
  setup: { en: '1. Setup & Bot Turn', 'pt-BR': '1. Setup e Turno do Bot' },
  turn_shop: { en: '2. Turn & Shop', 'pt-BR': '2. Turno e Loja' },
  combat_stack: { en: '3. Combat & Stack', 'pt-BR': '3. Combate e Pilha' },
  tricks_death: { en: '4. Bombs & Death', 'pt-BR': '4. Bombas e Morte' },
  advanced: { en: '5. Rooms, Curses & Barter', 'pt-BR': '5. Salas, Maldições e Barganha' },
  victory: { en: '6. Bonus Souls & Win', 'pt-BR': '6. Almas Bônus e Vitória' },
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

export interface CodexEntry {
  id: string;
  category: 'core' | 'stack' | 'combat' | 'keywords' | 'edge_cases' | 'modes';
  title: BiText;
  summary: BiText;
  details: BiText;
}

export const CODEX_CATEGORIES: { id: CodexEntry['category'] | 'all'; label: BiText }[] = [
  { id: 'all', label: { en: 'All', 'pt-BR': 'Todas' } },
  { id: 'core', label: { en: 'Setup & Zones', 'pt-BR': 'Setup & Zonas' } },
  { id: 'stack', label: { en: 'Stack & Dice', 'pt-BR': 'Pilha & Dados' } },
  { id: 'combat', label: { en: 'Combat & Death', 'pt-BR': 'Combate & Morte' } },
  { id: 'keywords', label: { en: 'Keywords', 'pt-BR': 'Palavras-Chave' } },
  { id: 'edge_cases', label: { en: 'Edge Cases', 'pt-BR': 'Casos Especiais' } },
  { id: 'modes', label: { en: 'Solo, Co-op & Decks', 'pt-BR': 'Solo, Co-op & Decks' } },
];

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: 'setup_rules',
    category: 'core',
    title: { en: 'Game Setup', 'pt-BR': 'Preparação do Jogo' },
    summary: {
      en: '3¢, 3 Loot, Character starts tapped (↷), Eternal item starts ready. Cain goes first.',
      'pt-BR': '3¢, 3 Loots, Personagem começa virado (↷) e Item Eterno começa pronto. Cain joga primeiro.',
    },
    details: {
      en: 'Everyone starts with 3¢ and 3 loot cards. Put 2 Shop Treasures, 2 Monsters (skip Events/Curses to the bottom of the deck), 1 Room, and 3 Bonus Souls beside the board. Characters start tapped so nobody plays 2 loots before their first Recharge Step. If Cain is in play, he always goes first.',
      'pt-BR': 'Todos começam com 3¢ e 3 cartas de loot. Abra 2 Tesouros na Loja, 2 Monstros (Eventos e Maldições voltam pro fundo do deck), 1 Sala e 3 Almas Bônus fora de jogo. Personagens começam virados para ninguém jogar 2 loots antes da primeira Recarga. Se o Cain estiver na mesa, ele sempre começa.',
    },
  },
  {
    id: 'game_zones',
    category: 'core',
    title: { en: 'Board Zones & Covered Cards', 'pt-BR': 'Zonas da Mesa e Cartas Cobertas' },
    summary: {
      en: 'Only the top monster in a slot is in play. Cards underneath are "Covered" and inactive.',
      'pt-BR': 'Só o monstro no topo do espaço está em jogo. Cartas embaixo ficam "Cobertas" e inativas.',
    },
    details: {
      en: 'When a monster is placed on top of another in a slot, the lower card enters the "Covered in a Slot" zone: its effects stop working, it cannot be targeted, and it keeps no damage or counters. When the top monster dies, the covered card is uncovered without drawing from the deck.',
      'pt-BR': 'Quando um monstro entra em cima de outro no mesmo espaço, o de baixo fica na zona "Coberto": seus efeitos param, ele não pode ser alvo e perde dano/marcadores. Quando o de cima morre, o de baixo volta à ativa sem precisar comprar do deck.',
    },
  },
  {
    id: 'stack_priority',
    category: 'stack',
    title: { en: 'The Stack (LIFO) & Priority', 'pt-BR': 'A Pilha (LIFO) e Prioridade' },
    summary: {
      en: 'Last In, First Out. Top item resolves only after everyone passes priority.',
      'pt-BR': 'O último que entra resolve primeiro. O topo só resolve quando todos passarem.',
    },
    details: {
      en: 'Loot cards, ↷ and $ abilities, triggers, dice rolls, combat damage, and deaths all use the Stack. Things that NEVER use the stack: static passives, replacement effects ("would" / damage prevention), paying costs, state checks (winning at 4 Souls), and Bartering. After the top item resolves, priority resets to the active player before the next item resolves.',
      'pt-BR': 'Cartas de loot, habilidades ↷ e $, gatilhos, rolagens de dado, dano de combate e mortes usam a Pilha. O que NUNCA usa a pilha: passivos contínuos, efeitos de substituição (como prevenir dano ou +1¢ da Moeda Falsificada), pagamento de custos, checagem de vitória (4 Almas) e Barganha. Após cada item do topo resolver, a prioridade volta para o jogador ativo.',
    },
  },
  {
    id: 'five_step_dice',
    category: 'stack',
    title: { en: 'Dice Rolls (5 Steps & 1–6 Clamp)', 'pt-BR': 'Rolagens de Dado (5 Passos e Limite 1–6)' },
    summary: {
      en: 'Rolls sit on the stack before resolving. Final results are always clamped between 1 and 6.',
      'pt-BR': 'Rolagens ficam na pilha antes de resolver. O resultado final sempre trava entre 1 e 6.',
    },
    details: {
      en: '1) Roll goes on the stack -> 2) Roll the die -> 3) Priority window (reroll with D6 or +/-1 with Book of Belial) -> 4) Resolve -> 5) Apply continuous modifiers (like Meat! +1), clamp to 1–6, then fire circled-number triggers like The Relic ①. Rerolling wipes earlier one-shot +/-1 modifiers.',
      'pt-BR': '1) Rolagem entra na pilha -> 2) Rola o dado -> 3) Janela de prioridade (rerolar com D6 ou +/-1 com Bíblia Satânica) -> 4) Resolve -> 5) Aplica bônus contínuos (como Carne! +1), trava entre 1 e 6 e só então dispara números circulados como a Relíquia ①. Rerolar apaga modificadores pontuais anteriores.',
    },
  },
  {
    id: 'fizzling_targeting',
    category: 'stack',
    title: { en: 'Targets vs Choices & Fizzling', 'pt-BR': 'Alvos vs Escolhas e Falha (Fizzle)' },
    summary: {
      en: 'If all targets vanish before resolution, the effect fizzles and does nothing.',
      'pt-BR': 'Se todos os alvos sumirem antes de resolver, o efeito falha (fizzle) e não faz nada.',
    },
    details: {
      en: 'Targets ("Choose a monster/player/item") are picked when putting the effect on the stack. If a Bomb kills a monster before your fatal missed attack roll resolves, combat ends and the missed roll fizzles safely! Other choices ("look at top 3") are made on resolution.',
      'pt-BR': 'Alvos ("Escolha um monstro/jogador/item") são escolhidos ao colocar o efeito na pilha. Se uma Bomba matar o monstro antes do seu erro fatal resolver, o combate acaba e o erro falha sem te causar dano! Outras escolhas acontecem na resolução.',
    },
  },
  {
    id: 'combat_death',
    category: 'combat',
    title: { en: 'Monster Death & Player Death', 'pt-BR': 'Morte de Monstro e Morte de Jogador' },
    summary: {
      en: 'Active player ALWAYS gets monster rewards. Everyone heals to full HP at end of turn.',
      'pt-BR': 'O Jogador Ativo SEMPRE leva as recompensas. Todo mundo cura a vida inteira no fim do turno.',
    },
    details: {
      en: 'Monster Death: triggers fire -> Active Player gets rewards and souls (even if someone else threw the killing Bomb!) -> monster goes to discard -> combat ends -> empty slot refills.\nPlayer Death Penalty: 1) Destroy 1 non-Eternal item -> 2) Discard 1 loot -> 3) Lose 1¢ -> 4) Tap all items & character. If you died on your turn, jump straight to End Phase. At End Phase Step 4, ALL players and monsters heal to full HP.',
      'pt-BR': 'Morte de Monstro: gatilhos -> Jogador Ativo ganha recompensas e almas (mesmo se outro jogador deu o golpe final!) -> monstro vai ao descarte -> combate acaba -> espaço vazio repõe.\nPenalidade de Morte: 1) Destruir 1 item não-Eterno -> 2) Descartar 1 loot -> 3) Perder 1¢ -> 4) Virar todos os itens e personagem. Se morreu no seu turno, vai direto pra Fase Final. No fim de todo turno, TODOS os jogadores e monstros curam HP completo.',
    },
  },
  {
    id: 'keywords_extended',
    category: 'keywords',
    title: { en: 'Extended Keywords (Requiem)', 'pt-BR': 'Palavras-Chave (Requiem)' },
    summary: {
      en: 'Eternal, Trinket, Indomitable, Guppy, Curse, Ambush, Familiar, Team Up, Dig.',
      'pt-BR': 'Eterno, Trinket, Indomável, Guppy, Maldição, Emboscada, Familiar, Team Up, Escavar.',
    },
    details: {
      en: '• Eternal: Cannot be destroyed, discarded, stolen, swapped, or rerolled.\n• Trinket: Played as loot; stays in play as a silver passive item.\n• Indomitable: Opens a new permanent monster slot instead of covering.\n• Guppy: Counts toward Soul of Guppy (2+ Guppy items).\n• Curse: Attached to a chosen player until they die.\n• Ambush: Forces extra attacks before ending the turn.\n• Familiar: Item with HP/ATK that can be attacked.\n• Team Up: Fights alongside another monster.\n• Dig X: Look at top X cards, put any on bottom, rest on top in any order.',
      'pt-BR': '• Eterno: Nunca pode ser destruído, descartado, roubado, trocado ou rerolado.\n• Trinket: Jogado como loot; fica na mesa como item passivo prateado.\n• Indomável: Abre +1 espaço permanente de monstro em vez de cobrir.\n• Guppy: Conta para a Alma do Guppy (2+ itens Guppy).\n• Maldição: Fica presa no jogador escolhido até ele morrer.\n• Emboscada: Obriga ataques extras antes de passar a vez.\n• Familiar: Item com HP/ATQ que pode ser atacado.\n• Team Up: Luta junto com outro monstro.\n• Escavar (Dig X): Olhe as X cartas do topo, coloque quantas quiser no fundo e o resto no topo.',
    },
  },
  {
    id: 'edge_cases_rules',
    category: 'edge_cases',
    title: { en: 'Replacement, "Then", Copying, Gaining vs Giving & Flipping', 'pt-BR': 'Substituição, "Então", Copiar, Ganhar vs Dar e Virar Dado' },
    summary: {
      en: 'Key wording rules from the Extended Rulebook.',
      'pt-BR': 'Regras de texto importantes do Extended Rulebook.',
    },
    details: {
      en: '• Replacement ("would"): Alters an event directly off-stack. Affected player orders multiple replacements.\n• "A, then B" vs "If you do": "If you do" requires A to fully succeed first.\n• Gaining vs Giving: Counterfeit Penny triggers when gaining ¢ from rewards/loot, NOT when given ¢ in a Barter.\n• Rerolling an Item: Destroys it and gives +1 Treasure (fails on Eternal items).\n• Flip a Die: Flips to the opposite face (7 - x: 1↔6, 2↔5, 3↔4).\n• Copying: Copies printed text (not counters/damage) and lets you pick new targets.',
      'pt-BR': '• Substituição ("ao/fosse"): Muda o evento direto fora da pilha.\n• "A, então B" vs "Se fizer isso": "Se fizer isso" exige que A tenha dado certo por completo.\n• Ganhar vs Dar: Moeda Falsificada só ativa ao ganhar ¢ de loot/recompensas, NÃO em Barganha.\n• Rerolar Item: Destrói o item e dá +1 Tesouro (não funciona em itens Eternos).\n• Virar Dado (Flip): Muda para a face oposta (7 - x: 1↔6, 2↔5, 3↔4).\n• Copiar: Copia o texto impresso (sem marcadores/dano) e permite novos alvos.',
    },
  },
  {
    id: 'modes_ratios',
    category: 'modes',
    title: { en: 'Solo, Co-op (D8 Timer), Challenges & 100-Card Ratios', 'pt-BR': 'Solo, Co-op (D8), Desafios e Proporções de 100 Cartas' },
    summary: {
      en: 'Alternate modes and official balanced deck ratios.',
      'pt-BR': 'Modos alternativos e proporções oficiais para montar decks equilibrados.',
    },
    details: {
      en: '• Solo / Co-op: Share an 8-turn D8 countdown timer. Get 4 Souls before it hits 0 (+1 on Boss kill, -1 on player death).\n• Challenges: Boss scenarios with Boss Armor and Minion Slots.\n• 100-Card Deck Ratios:\n  - Loot: 39 Coins, 12 Trinkets, 11 Bombs/Damage, 10 Pills/Butter/Dice, 10 Hearts/Batteries, 18 Misc.\n  - Monster: 30 Basic, 25 Bosses, 15 Cursed/Holy, 15 Good Events, 10 Bad Events, 5 Curses.\n  - Treasure: 40 Passive, 45 Active (↷), 15 Paid ($).',
      'pt-BR': '• Solo / Co-op: Compartilhem um contador D8 de 8 rodadas. Vença com 4 Almas antes de zerar (+1 ao matar Chefe, -1 quando alguém morre).\n• Desafios: Cenários especiais com Armadura de Chefe e Lacaios.\n• Proporções de 100 Cartas:\n  - Loot: 39 Moedas, 12 Trinkets, 11 Bombas/Dano, 10 Pílulas/Feijão/Dados, 10 Corações/Baterias, 18 Diversos.\n  - Monstros: 30 Básicos, 25 Chefes, 15 Amaldiçoados/Sagrados, 15 Eventos Bons, 10 Eventos Ruins, 5 Maldições.\n  - Tesouros: 40 Passivos, 45 Ativos (↷), 15 Pagos ($).',
    },
  },
];
