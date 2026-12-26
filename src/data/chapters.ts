import { BoardState, CardInstance, TutorialChapter } from '../types/game';

function inst(
  uid: string,
  cardId: string,
  opts: Partial<Omit<CardInstance, 'uid' | 'cardId'>> = {}
): CardInstance {
  return {
    uid,
    cardId,
    tapped: false,
    damage: 0,
    counters: 0,
    ...opts,
  };
}

function baseBoard(overrides: Partial<BoardState> = {}): BoardState {
  return {
    phase: 'action',
    activePlayer: 'player',
    priorityHolder: 'player',
    turnNumber: 1,
    monsterKilledThisTurn: false,
    player: {
      id: 'player',
      name: { en: 'You (Isaac)', 'pt-BR': 'Você (Isaac)' },
      character: inst('p_char', 'isaac', { tapped: false }),
      items: [inst('p_d6', 'the_d6')],
      curses: [],
      souls: [],
      hand: [inst('h1', 'cents_3'), inst('h2', 'bomb'), inst('h3', 'butter_bean')],
      coins: 3,
      hp: 2,
      maxHp: 2,
      attack: 1,
      tempAttackBonus: 0,
      tempRollBonus: 0,
      lootPlaysLeft: 1,
      attacksLeft: 1,
      purchasesLeft: 1,
      deadThisTurn: false,
      damagePrevention: 0,
    },
    rival: {
      id: 'rival',
      name: { en: 'Judas (Rival)', 'pt-BR': 'Judas (Rival)' },
      character: inst('r_char', 'judas', { tapped: false }),
      items: [inst('r_belial', 'book_of_belial')],
      curses: [],
      souls: [inst('r_soul1', 'monstro')],
      hand: [inst('rh1', 'dice_shard'), inst('rh2', 'cents_4')],
      coins: 5,
      hp: 2,
      maxHp: 2,
      attack: 1,
      tempAttackBonus: 0,
      tempRollBonus: 0,
      lootPlaysLeft: 1,
      attacksLeft: 1,
      purchasesLeft: 1,
      deadThisTurn: false,
      damagePrevention: 0,
    },
    shopSlots: [inst('shop_0', 'meat'), inst('shop_1', 'the_relic')],
    monsterSlots: [
      { slotIndex: 0, cards: [inst('mon_0', 'fly')] },
      { slotIndex: 1, cards: [inst('mon_1', 'gaper')] },
    ],
    roomSlot: inst('room_0', 'isaacs_blessing'),
    bonusSouls: [
      { card: inst('bs_guppy', 'soul_of_guppy'), claimedBy: null },
      { card: inst('bs_greed', 'soul_of_greed'), claimedBy: null },
      { card: inst('bs_gluttony', 'soul_of_gluttony'), claimedBy: null },
    ],
    lootDeckCount: 94,
    treasureDeckCount: 98,
    monsterDeckCount: 98,
    roomDeckCount: 59,
    lootDiscard: [],
    treasureDiscard: [],
    monsterDiscard: [],
    roomDiscard: [],
    stack: [],
    combatTargetSlot: null,
    activeBarter: null,
    winner: null,
    logs: [
      {
        id: 'log_init',
        tone: 'info',
        text: {
          en: 'Welcome to the Basement! Follow the golden glowing target to learn by playing.',
          'pt-BR': 'Bem-vindo ao Porão! Siga o alvo dourado brilhando para aprender jogando.',
        },
      },
    ],
    ...overrides,
  };
}

export const CHAPTERS: TutorialChapter[] = [
  // ================= CHAPTER 1 =================
  {
    id: 'ch1_setup',
    number: 1,
    act: 1,
    title: { en: 'Setup, Zones & Card Anatomy', 'pt-BR': 'Setup, Zonas e Anatomia das Cartas' },
    subtitle: {
      en: 'Start deactivated, inspect Eternal items, Monster stats & official board zones.',
      'pt-BR': 'Comece desativado, inspecione itens Eternos, status de Monstros e zonas da mesa.',
    },
    mechanicsCovered: [
      { en: 'Official Setup (3¢, 3 Loot)', 'pt-BR': 'Setup Oficial (3¢, 3 Loot)' },
      { en: 'Character Starts Deactivated', 'pt-BR': 'Personagem Começa Desativado' },
      { en: 'Eternal Starting Item', 'pt-BR': 'Item Inicial Eterno' },
      { en: 'HP / Evasion / ATK Anatomy', 'pt-BR': 'Anatomia HP / Esquiva / ATQ' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'setup' });
      b.player.character.tapped = true; // Official rule! Characters start DEACTIVATED
      b.rival.character.tapped = true;
      b.rival.souls = [];
      return b;
    },
    steps: [
      {
        id: 'c1_s1',
        title: { en: '1. Inspect Your Character (Isaac)', 'pt-BR': '1. Inspecione Seu Personagem (Isaac)' },
        instruction: {
          en: 'Click Isaac on your board to inspect his Card Anatomy. Notice he starts DEACTIVATED (↷) on Turn 1!',
          'pt-BR': 'Clique no Isaac na sua mesa para inspecionar a Anatomia da Carta. Repare que ele começa DESATIVADO (↷) no Turno 1!',
        },
        extendedRuleTitle: { en: 'Why Characters Start Deactivated', 'pt-BR': 'Por que Personagens Começam Desativados' },
        extendedRuleBody: {
          en: 'Everyone starts with 3¢, 3 Loot, a CHARGED Eternal Starting Item, and a DEACTIVATED Character so nobody can play 2 loot cards before their first Recharge Step. (Cain goes first if in play!)',
          'pt-BR': 'Todos começam com 3¢, 3 cartas de Loot, Item Inicial Eterno CARREGADO e Personagem DESATIVADO para ninguém jogar 2 loots antes da primeira Recarga. (Cain joga primeiro se estiver na mesa!)',
        },
        expectedAction: 'INSPECT_CARD',
        expectedCardId: 'isaac',
        spotlightTarget: 'player-character',
        hint: {
          en: 'Click directly on the glowing Isaac card in Your Play Area.',
          'pt-BR': 'Clique diretamente na carta brilhante do Isaac na Sua Mesa.',
        },
      },
      {
        id: 'c1_s2',
        title: { en: '2. Inspect Your Eternal Starting Item', 'pt-BR': '2. Inspecione Seu Item Inicial Eterno' },
        instruction: {
          en: 'Now click The D6 next to Isaac. Its gold border means Activated (↷), and ∞ means Eternal!',
          'pt-BR': 'Agora clique em O D6 ao lado do Isaac. A borda dourada indica Ativo (↷), e o símbolo ∞ indica Eterno!',
        },
        extendedRuleTitle: { en: 'Card Borders & Eternal (∞)', 'pt-BR': 'Bordas das Cartas e Eterno (∞)' },
        extendedRuleBody: {
          en: 'Gold = Active (↷) or Paid ($). Silver = Passive/Trinket. Eternal items can NEVER be destroyed, discarded, stolen, swapped, or rerolled.',
          'pt-BR': 'Dourado = Ativo (↷) ou Pago ($). Prata = Passivo/Trinket. Itens Eternos NUNCA podem ser destruídos, descartados, roubados, trocados ou rerolados.',
        },
        expectedAction: 'INSPECT_CARD',
        expectedCardId: 'the_d6',
        spotlightTarget: 'player-item-0',
        hint: {
          en: 'Click the glowing gold card "The D6" / "O D6".',
          'pt-BR': 'Clique na carta dourada brilhante "O D6".',
        },
      },
      {
        id: 'c1_s3',
        title: { en: '3. Inspect a Monster Card', 'pt-BR': '3. Inspecione uma Carta de Monstro' },
        instruction: {
          en: 'Click Gaper in the Monster Slots to check its 3 stats: ♥ HP (2), 🎲 Evasion (4+), and ⚔ ATK (1), plus its Reward (3¢).',
          'pt-BR': 'Clique no Gaper nos Espaços de Monstro para ver seus 3 atributos: ♥ HP (2), 🎲 Esquiva (4+) e ⚔ ATQ (1), além da Recompensa (3¢).',
        },
        extendedRuleTitle: { en: 'Board Setup: 2 Shop, 2 Monsters, 1 Room, 3 Bonus Souls', 'pt-BR': 'Mesa Inicial: 2 Loja, 2 Monstros, 1 Sala, 3 Almas Bônus' },
        extendedRuleBody: {
          en: 'During setup, if you reveal an Event or Curse for the initial 2 Monster Slots, place it on the bottom of the Monster Deck and keep drawing until 2 real Monsters are face up. Bonus Souls wait "Outside the Game" until claimed!',
          'pt-BR': 'No setup, se sair um Evento ou Maldição para os 2 Espaços iniciais, coloque no fundo do Deck de Monstros até revelar 2 Monstros reais. As Almas Bônus aguardam "Fora do Jogo" até serem conquistadas!',
        },
        expectedAction: 'INSPECT_CARD',
        expectedCardId: 'gaper',
        spotlightTarget: 'monster-slot-1',
        hint: {
          en: 'Click the glowing Gaper monster card in the center row.',
          'pt-BR': 'Clique na carta brilhante do monstro Gaper na fileira central.',
        },
      },
    ],
  },

  // ================= CHAPTER 2 =================
  {
    id: 'ch2_turn_shop',
    number: 2,
    act: 1,
    title: { en: 'Turn Structure, Loot Plays & Shop', 'pt-BR': 'Estrutura do Turno, Loot e Loja' },
    subtitle: {
      en: 'Recharge Step, Start Loot, Free vs Character (↷) Loot Plays, and buying 10¢ Treasures.',
      'pt-BR': 'Passo de Recarga, Compra Inicial, Loot Grátis vs Personagem (↷) e compra de Tesouros por 10¢.',
    },
    mechanicsCovered: [
      { en: 'Start Phase (Recharge → Loot 1)', 'pt-BR': 'Fase Inicial (Recarga → Loot 1)' },
      { en: '1 Free Loot + ↷ Character Loot', 'pt-BR': '1 Loot Grátis + ↷ Loot do Personagem' },
      { en: 'Shop Purchase (10¢) & Refill', 'pt-BR': 'Compra na Loja (10¢) e Reposição' },
      { en: 'End Phase (Hand Limit 10)', 'pt-BR': 'Fase Final (Limite de 10 Cartas)' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'start_recharge' });
      b.player.character.tapped = true;
      b.player.coins = 3;
      b.player.hand = [inst('h_4c', 'cents_4'), inst('h_3c', 'cents_3')];
      b.shopSlots = [inst('shop_meat', 'meat'), inst('shop_relic', 'the_relic')];
      return b;
    },
    steps: [
      {
        id: 'c2_s1',
        title: { en: '1. Start Phase Step 1: Recharge!', 'pt-BR': '1. Fase Inicial Passo 1: Recarregar!' },
        instruction: {
          en: 'Click "Recharge All (↻)" to ready Isaac and all your deactivated items at the start of your turn.',
          'pt-BR': 'Clique em "Recarregar Tudo (↻)" para desvirar Isaac e todos os seus itens desativados no início do turno.',
        },
        extendedRuleTitle: { en: 'The 3 Steps of the Start Phase', 'pt-BR': 'Os 3 Passos da Fase Inicial' },
        extendedRuleBody: {
          en: '1) Recharge Step (no priority!). 2) Start-of-turn triggers go on the stack. 3) Loot Step: Active player loots 1 card. Priority passes after steps 2 and 3.',
          'pt-BR': '1) Recarga (sem prioridade!). 2) Gatilhos de início de turno vão à pilha. 3) Passo de Loot: jogador ativo compra 1 carta. Prioridade circula após passos 2 e 3.',
        },
        expectedAction: 'RECHARGE_START',
        spotlightTarget: 'recharge-btn',
        hint: { en: 'Click the golden "Recharge All" button in the Turn Action bar.', 'pt-BR': 'Clique no botão dourado "Recarregar Tudo" na barra de ações.' },
      },
      {
        id: 'c2_s2',
        title: { en: '2. Start Phase Step 3: Loot 1', 'pt-BR': '2. Fase Inicial Passo 3: Comprar 1 Loot' },
        instruction: {
          en: 'Click the Loot Deck (or "Loot 1" button) to draw your mandatory Start Phase loot card.',
          'pt-BR': 'Clique no Deck de Loot (ou botão "Comprar 1 Loot") para comprar sua carta obrigatória da Fase Inicial.',
        },
        extendedRuleTitle: { en: 'Loot Deck Refill Rule', 'pt-BR': 'Regra de Reposição do Deck de Loot' },
        extendedRuleBody: {
          en: 'Every turn you draw 1 Loot during Start Phase. If any deck runs out, immediately shuffle its discard pile to form a new deck!',
          'pt-BR': 'Todo turno você compra 1 Loot na Fase Inicial. Se algum deck acabar, embaralhe imediatamente o descarte para formar um novo deck!',
        },
        expectedAction: 'LOOT_STEP',
        spotlightTarget: 'loot-deck',
        hint: { en: 'Click the glowing blue Loot Deck.', 'pt-BR': 'Clique no Deck de Loot azul brilhante.' },
      },
      {
        id: 'c2_s3',
        title: { en: '3. Action Phase: Play Your Free Loot Card', 'pt-BR': '3. Fase de Ação: Jogue Seu Loot Grátis' },
        instruction: {
          en: 'You get 1 FREE Loot Play on your turn. Play "4 Cents!" from your hand (3¢ → 7¢).',
          'pt-BR': 'Você tem 1 Jogada de Loot GRÁTIS no seu turno. Jogue "4 centavos!" da sua mão (3¢ → 7¢).',
        },
        extendedRuleTitle: { en: 'Free Loot Play vs Character Tap (↷)', 'pt-BR': 'Loot Grátis vs Ativar Personagem (↷)' },
        extendedRuleBody: {
          en: 'During your turn you may play 1 loot card for free (only on your turn!). To play a 2nd loot card — OR to play a loot card on an OPPONENT’S turn — you must tap (↷) your Character!',
          'pt-BR': 'No seu turno você pode jogar 1 loot grátis (apenas no seu turno!). Para jogar um 2º loot — OU jogar loot no turno de um OPONENTE — você precisa desativar (↷) seu Personagem!',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'cents_4',
        spotlightTarget: 'hand-card-cents_4',
        hint: { en: 'Click "4 Cents!" in your hand at the bottom.', 'pt-BR': 'Clique em "4 centavos!" na sua mão na parte inferior.' },
      },
      {
        id: 'c2_s4',
        title: { en: '4. Tap Isaac (↷) for an Additional Loot Play', 'pt-BR': '4. Desative Isaac (↷) para +1 Jogada de Loot' },
        instruction: {
          en: 'You have 7¢ and need 10¢ to buy a Shop Treasure! Tap Isaac (↷) to gain +1 Loot Play this turn.',
          'pt-BR': 'Você tem 7¢ e precisa de 10¢ para comprar na Loja! Desative o Isaac (↷) para ganhar +1 Jogada de Loot neste turno.',
        },
        extendedRuleTitle: { en: 'Holding Your Character Tap for Opponents’ Turns', 'pt-BR': 'Guardando a Ativação do Personagem para Turnos Rivais' },
        extendedRuleBody: {
          en: 'Pro tip: Experienced players often save their Character ↷ tap to play a surprise Bomb or Butter Bean on a rival’s turn!',
          'pt-BR': 'Dica pro: Jogadores experientes costumam guardar a ativação ↷ do Personagem para jogar uma Bomba ou Feijão Branco surpresa no turno do rival!',
        },
        expectedAction: 'TAP_CHARACTER',
        spotlightTarget: 'player-character',
        hint: { en: 'Click Isaac in Your Play Area to activate his ↷ ability.', 'pt-BR': 'Clique no Isaac na Sua Mesa para ativar a habilidade ↷.' },
      },
      {
        id: 'c2_s5',
        title: { en: '5. Play Your 2nd Loot Card ("3 Cents!")', 'pt-BR': '5. Jogue Seu 2º Loot ("3 centavos!")' },
        instruction: {
          en: 'Play "3 Cents!" from your hand to reach 10¢!',
          'pt-BR': 'Jogue "3 centavos!" da sua mão para chegar a 10¢!',
        },
        extendedRuleTitle: { en: 'Loot Cards Resolve Through the Stack', 'pt-BR': 'Cartas de Loot Resolvem Pela Pilha' },
        extendedRuleBody: {
          en: 'When played, loot cards go onto the stack and go to the Loot Discard once resolved. Here Judas passes priority so you get your coins immediately.',
          'pt-BR': 'Ao serem jogadas, cartas de loot vão para a pilha e depois para o Descarte de Loot. Aqui Judas passa prioridade e você ganha as moedas.',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'cents_3',
        spotlightTarget: 'hand-card-cents_3',
        hint: { en: 'Click "3 Cents!" in your hand.', 'pt-BR': 'Clique em "3 centavos!" na sua mão.' },
      },
      {
        id: 'c2_s6',
        title: { en: '6. Purchase "Meat!" from the Shop (10¢)', 'pt-BR': '6. Compre "Carne!" na Loja (10¢)' },
        instruction: {
          en: 'You may make 1 Purchase per turn (10¢) when the stack is empty. Click "Meat!" in the Shop to buy it!',
          'pt-BR': 'Você pode fazer 1 Compra por turno (10¢) com a pilha vazia. Clique em "Carne!" na Loja para comprá-la!',
        },
        extendedRuleTitle: { en: 'Declaring a Purchase & Instant Shop Refill', 'pt-BR': 'Declarando Compra e Reposição Instantânea da Loja' },
        extendedRuleBody: {
          en: 'You may buy any face-up Shop card OR the blind top card of the Treasure Deck for 10¢! Buying uses the stack (rivals can respond before you pick), and empty Shop slots refill immediately.',
          'pt-BR': 'Você pode comprar qualquer carta aberta da Loja OU o topo cego do Deck de Tesouro por 10¢! A compra usa a pilha e espaços vazios da Loja são repostos imediatamente.',
        },
        expectedAction: 'BUY_SHOP_SLOT',
        expectedSlot: 0,
        spotlightTarget: 'shop-slot-0',
        hint: { en: 'Click the glowing "Meat!" / "Carne!" card in the Shop.', 'pt-BR': 'Clique na carta brilhante "Carne!" na Loja.' },
      },
    ],
  },

  // ================= CHAPTER 3 =================
  {
    id: 'ch3_combat_dice',
    number: 3,
    act: 2,
    title: { en: 'Combat & The 5-Step Dice Roll', 'pt-BR': 'Combate e os 5 Passos da Rolagem de Dado' },
    subtitle: {
      en: 'Fight to the death, reroll a miss with The D6, and apply continuous +1 & 1–6 clamping.',
      'pt-BR': 'Lute até a morte, rerole um erro com O D6 e aplique bônus contínuo +1 e limite 1–6.',
    },
    mechanicsCovered: [
      { en: 'Committed Combat (To the Death)', 'pt-BR': 'Combate Comprometido (Até a Morte)' },
      { en: '5-Step Dice Resolution', 'pt-BR': 'Resolução de Dado em 5 Passos' },
      { en: 'Responding to Dice with The D6', 'pt-BR': 'Respondendo Dados com O D6' },
      { en: 'Continuous Modifiers & 1–6 Clamp', 'pt-BR': 'Modificadores Contínuos & Limite 1–6' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'action' });
      b.player.items = [inst('p_d6', 'the_d6'), inst('p_meat', 'meat')];
      b.player.hand = [inst('h_c3', 'cents_3')];
      b.monsterSlots = [
        { slotIndex: 0, cards: [inst('mon_gaper', 'gaper')] },
        { slotIndex: 1, cards: [inst('mon_fly', 'fly')] },
      ];
      return b;
    },
    steps: [
      {
        id: 'c3_s1',
        title: { en: '1. Declare Attack on Gaper (2 HP, 4+ Evasion)', 'pt-BR': '1. Declare Ataque ao Gaper (2 HP, Esquiva 4+)' },
        instruction: {
          en: 'Click Gaper to attack it! Remember: once combat begins, you fight until either you or the monster dies.',
          'pt-BR': 'Clique no Gaper para atacá-lo! Lembre-se: quando o combate começa, vocês lutam até você ou o monstro morrer.',
        },
        extendedRuleTitle: { en: '1 Attack Per Turn & Combat Commitment', 'pt-BR': '1 Ataque por Turno e Compromisso de Combate' },
        extendedRuleBody: {
          en: 'You get 1 Attack per turn (only when the stack is empty). You cannot voluntarily retreat from combat unless an effect explicitly cancels the attack!',
          'pt-BR': 'Você tem 1 Ataque por turno (apenas com a pilha vazia). Não é possível fugir voluntariamente, salvo se um efeito cancelar o ataque!',
        },
        expectedAction: 'ATTACK_MONSTER_SLOT',
        expectedSlot: 0,
        spotlightTarget: 'monster-slot-0',
        hint: { en: 'Click the glowing Gaper card in Monster Slot 1.', 'pt-BR': 'Clique na carta brilhante do Gaper no Espaço de Monstro 1.' },
      },
      {
        id: 'c3_s2',
        title: { en: '2. Roll Your First Attack D6', 'pt-BR': '2. Role Seu Primeiro D6 de Ataque' },
        instruction: {
          en: 'Click "Roll Attack D6"! Even with Meat! (+1 to attack rolls), rolling a 2 would only become 3 (missing Gaper’s 4+ Evasion).',
          'pt-BR': 'Clique em "Rolar D6 de Ataque"! Mesmo com Carne! (+1 em ataques), rolar 2 viraria só 3 (errando a Esquiva 4+ do Gaper).',
        },
        extendedRuleTitle: { en: 'Dice Steps 1–3: Roll Goes on the Stack!', 'pt-BR': 'Passos 1–3 do Dado: A Rolagem Vai à Pilha!' },
        extendedRuleBody: {
          en: 'A dice roll does NOT take effect instantly! It enters the Stack at Step 3 (Priority) so players can modify or reroll it BEFORE Step 4–5 resolution.',
          'pt-BR': 'Uma rolagem NÃO faz efeito na hora! Ela fica na Pilha no Passo 3 (Prioridade) para que jogadores possam modificar ou rerolar ANTES da resolução nos Passos 4–5.',
        },
        expectedAction: 'ROLL_ATTACK',
        spotlightTarget: 'roll-attack-btn',
        hint: { en: 'Click the glowing "Roll Attack D6" button.', 'pt-BR': 'Clique no botão brilhante "Rolar D6 de Ataque".' },
      },
      {
        id: 'c3_s3',
        title: { en: '3. Respond Before It Resolves: Tap The D6!', 'pt-BR': '3. Responda Antes de Resolver: Ative O D6!' },
        instruction: {
          en: 'You rolled a 2! Before it resolves and Gaper hits you, click "The D6" (↷) to put a Reroll on top of the Stack!',
          'pt-BR': 'Você rolou 2! Antes que resolva e o Gaper te acerte, clique em "O D6" (↷) para colocar uma Rerolagem no topo da Pilha!',
        },
        extendedRuleTitle: { en: 'Rerolling Clears Prior Temporary Modifiers', 'pt-BR': 'Rerolar Limpa Modificadores Temporários Anteriores' },
        extendedRuleBody: {
          en: 'When a dice roll is rerolled by The D6 or Dice Shard, any earlier one-shot +1/-1 modifiers on that roll are wiped away. Continuous passives like Meat! still apply at Step 5.',
          'pt-BR': 'Quando um dado é rerolado por O D6 ou Fragmento de Dado, modificadores pontuais (+1/-1) anteriores são limpos. Passivos contínuos como Carne! continuam valendo no Passo 5.',
        },
        expectedAction: 'ACTIVATE_ITEM',
        expectedCardId: 'the_d6',
        spotlightTarget: 'player-item-0',
        hint: { en: 'Click your gold "The D6" / "O D6" item to respond on the stack.', 'pt-BR': 'Clique no seu item dourado "O D6" para responder na pilha.' },
      },
      {
        id: 'c3_s4',
        title: { en: '4. Pass Priority to Resolve the Reroll (3 + 1 = 4!)', 'pt-BR': '4. Passe Prioridade para Resolver a Rerolagem (3 + 1 = 4!)' },
        instruction: {
          en: 'Click "Pass Priority / Resolve Top". The D6 rerolls the 2 into a 3 — then at Step 5, Meat! adds +1 making it 4 (HIT!)',
          'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo". O D6 rerola o 2 para 3 — e no Passo 5, Carne! soma +1 virando 4 (ACERTO!)',
        },
        extendedRuleTitle: { en: 'Step 5 Continuous Modifiers & 1–6 Clamping', 'pt-BR': 'Passo 5: Modificadores Contínuos e Limite 1–6' },
        extendedRuleBody: {
          en: 'Continuous effects like Meat! (+1) apply at Step 5 when the roll resolves. Crucial rule: rolls are ALWAYS clamped between 1 and 6 (a 6 + 1 stays 6; a 1 - 1 stays 1).',
          'pt-BR': 'Efeitos contínuos como Carne! (+1) aplicam no Passo 5 quando o dado resolve. Regra crucial: rolagens SEMPRE travam entre 1 e 6 (6 + 1 continua 6; 1 - 1 continua 1).',
        },
        expectedAction: 'PASS_PRIORITY',
        spotlightTarget: 'pass-priority-btn',
        hint: { en: 'Click the golden "Pass Priority / Resolve Top" button inside the Stack panel.', 'pt-BR': 'Clique no botão dourado "Passar Prioridade / Resolver Topo" no painel da Pilha.' },
      },
      {
        id: 'c3_s5',
        title: { en: '5. Roll Again to Finish Gaper (1 HP Left!)', 'pt-BR': '5. Role Novamente para Finalizar o Gaper (1 HP Restante!)' },
        instruction: {
          en: 'Gaper is down to 1 HP! Click "Roll Attack D6" for the killing blow (rolls 6 + 1 → clamped to 6!).',
          'pt-BR': 'O Gaper está com 1 HP! Clique em "Rolar D6 de Ataque" para o golpe final (rola 6 + 1 → travado em 6!).',
        },
        extendedRuleTitle: { en: 'Dealing Lethal Damage & Claiming Rewards', 'pt-BR': 'Causando Dano Letal e Recebendo Recompensas' },
        extendedRuleBody: {
          en: 'Notice 6 + 1 from Meat! clamps at 6 (never 7). Let’s resolve the hit and claim Gaper’s 3¢ reward!',
          'pt-BR': 'Repare que 6 + 1 da Carne! trava em 6 (nunca 7). Vamos resolver o acerto e ganhar os 3¢ de recompensa do Gaper!',
        },
        expectedAction: 'ROLL_ATTACK',
        spotlightTarget: 'roll-attack-btn',
        hint: { en: 'Click "Roll Attack D6".', 'pt-BR': 'Clique em "Rolar D6 de Ataque".' },
      },
      {
        id: 'c3_s6',
        title: { en: '6. Resolve Hit & Claim 3¢ Reward', 'pt-BR': '6. Resolva o Acerto e Ganhe 3¢ de Recompensa' },
        instruction: {
          en: 'Click "Pass Priority / Resolve Top" to resolve the lethal hit, trigger Monster Death, and refill the slot!',
          'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo" para resolver o golpe letal, disparar a Morte do Monstro e repor o espaço!',
        },
        extendedRuleTitle: { en: 'Monster Slot Automatically Refills', 'pt-BR': 'Espaço de Monstro Repõe Automaticamente' },
        extendedRuleBody: {
          en: 'When a monster dies, the active player gets the reward, the monster goes to the Monster Discard, combat ends, and the empty slot refills from the Monster Deck.',
          'pt-BR': 'Quando um monstro morre, o jogador ativo recebe a recompensa, o monstro vai ao descarte, o combate acaba e o espaço vazio é reposto pelo Deck de Monstros.',
        },
        expectedAction: 'PASS_PRIORITY',
        spotlightTarget: 'pass-priority-btn',
        hint: { en: 'Click "Pass Priority / Resolve Top".', 'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo".' },
      },
    ],
  },

  // ================= CHAPTER 4 =================
  {
    id: 'ch4_stack_lifo',
    number: 4,
    act: 2,
    title: { en: 'The Stack (LIFO), Priority & Canceling', 'pt-BR': 'A Pilha (LIFO), Prioridade e Cancelamento' },
    subtitle: {
      en: 'Judas sabotages your Boss kill with Book of Belial — counter it with Butter Bean!',
      'pt-BR': 'Judas sabota sua vitória contra o Chefe com Livro de Belial — cancele com Feijão Branco!',
    },
    mechanicsCovered: [
      { en: 'LIFO Stack (Last In, First Out)', 'pt-BR': 'Pilha LIFO (Último a Entrar, 1º a Sair)' },
      { en: 'Rival Priority Responses', 'pt-BR': 'Respostas de Prioridade do Rival' },
      { en: 'Butter Bean! Cancel Mechanics', 'pt-BR': 'Cancelamento com Feijão Branco!' },
      { en: '6-Step Boss Death & Soul #1', 'pt-BR': 'Morte de Chefe (6 Passos) & Alma #1' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'combat', combatTargetSlot: 0 });
      b.player.hand = [inst('h_bb', 'butter_bean')];
      b.player.lootPlaysLeft = 0; // Must tap Isaac to respond!
      b.monsterSlots = [
        { slotIndex: 0, cards: [inst('mon_monstro', 'monstro', { damage: 3 })] }, // 1 HP left!
        { slotIndex: 1, cards: [inst('mon_fly', 'fly')] },
      ];
      return b;
    },
    steps: [
      {
        id: 'c4_s1',
        title: { en: '1. Roll for the Killing Blow on Monstro!', 'pt-BR': '1. Role o Golpe Final no Monstro!' },
        instruction: {
          en: 'Monstro has only 1 HP left (Evasion 4+). Click "Roll Attack D6" to roll a 4!',
          'pt-BR': 'O Monstro tem apenas 1 HP restante (Esquiva 4+). Clique em "Rolar D6 de Ataque" para rolar 4!',
        },
        extendedRuleTitle: { en: 'Every Player Gets Priority Before Any Roll Resolves', 'pt-BR': 'Todos Recebem Prioridade Antes de Resolver' },
        extendedRuleBody: {
          en: 'When you roll a 4, priority passes around the table. Watch Judas immediately respond with his Eternal item, Book of Belial!',
          'pt-BR': 'Quando você rola 4, a prioridade circula pela mesa. Veja Judas responder imediatamente com seu item Eterno, Livro de Belial!',
        },
        expectedAction: 'ROLL_ATTACK',
        spotlightTarget: 'roll-attack-btn',
        hint: { en: 'Click "Roll Attack D6".', 'pt-BR': 'Clique em "Rolar D6 de Ataque".' },
      },
      {
        id: 'c4_s2',
        title: { en: '2. Judas Responds! Tap Isaac to Unlock Loot Play', 'pt-BR': '2. Judas Respondeu! Ative Isaac para Jogar Loot' },
        instruction: {
          en: 'Uh oh! Judas put Book of Belial (-1 to your roll → turns 4 into 3!) on TOP of the Stack! You have 0 free loot plays left — Tap Isaac (↷) so you can play Butter Bean!',
          'pt-BR': 'Ops! Judas colocou Livro de Belial (-1 na sua rolagem → transforma 4 em 3!) no TOPO da Pilha! Você tem 0 jogadas grátis — Desative Isaac (↷) para poder jogar Feijão Branco!',
        },
        extendedRuleTitle: { en: 'Responding on the Stack With Character Tap', 'pt-BR': 'Respondendo na Pilha com Ativação de Personagem' },
        extendedRuleBody: {
          en: 'When Judas adds Book of Belial to the stack, priority passes back to YOU before it resolves! You can stack responses as deep as you want.',
          'pt-BR': 'Quando Judas coloca o Livro de Belial na pilha, a prioridade volta para VOCÊ antes de resolver! Você pode empilhar respostas quantas vezes puder.',
        },
        expectedAction: 'TAP_CHARACTER',
        spotlightTarget: 'player-character',
        hint: { en: 'Click Isaac in Your Play Area to tap (↷) for +1 loot play.', 'pt-BR': 'Clique no Isaac na Sua Mesa para ativar (↷) +1 jogada de loot.' },
      },
      {
        id: 'c4_s3',
        title: { en: '3. Play "Butter Bean!" Targeting Book of Belial', 'pt-BR': '3. Jogue "Feijão Branco!" no Livro de Belial' },
        instruction: {
          en: 'Now click "Butter Bean!" in your hand! It goes on the VERY TOP of the Stack above Book of Belial.',
          'pt-BR': 'Agora clique em "Feijão Branco!" na sua mão! Ele entra no TOPO da Pilha acima do Livro de Belial.',
        },
        extendedRuleTitle: { en: 'LIFO: Last In, First Out!', 'pt-BR': 'LIFO: Último a Entrar, Primeiro a Sair!' },
        extendedRuleBody: {
          en: 'Stack from bottom to top: [Attack Roll 4] → [Book of Belial -1] → [Butter Bean!]. Butter Bean resolves FIRST and cancels Book of Belial before it can touch your dice!',
          'pt-BR': 'Pilha de baixo para cima: [Ataque 4] → [Livro de Belial -1] → [Feijão Branco!]. Feijão Branco resolve PRIMEIRO e cancela o Livro de Belial antes que ele altere seu dado!',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'butter_bean',
        spotlightTarget: 'hand-card-butter_bean',
        hint: { en: 'Click "Butter Bean!" / "Feijão Branco!" in your hand.', 'pt-BR': 'Clique em "Feijão Branco!" na sua mão.' },
      },
      {
        id: 'c4_s4',
        title: { en: '4. Resolve Top: Butter Bean Cancels Book of Belial!', 'pt-BR': '4. Resolva o Topo: Feijão Branco Cancela Belial!' },
        instruction: {
          en: 'Click "Pass Priority / Resolve Top" to resolve Butter Bean! Watch Book of Belial get canceled and removed from the Stack.',
          'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo" para resolver o Feijão Branco! Veja o Livro de Belial ser cancelado da Pilha.',
        },
        extendedRuleTitle: { en: 'Priority Resets After EVERY Single Resolution', 'pt-BR': 'Prioridade Reinicia Após CADA Resolução' },
        extendedRuleBody: {
          en: 'After the top object resolves, the rest of the stack does NOT auto-resolve! Priority passes again so players could still respond to the remaining Attack Roll.',
          'pt-BR': 'Após o topo resolver, o resto da pilha NÃO resolve automaticamente! A prioridade circula de novo caso alguém queira responder à Rolagem de Ataque restante.',
        },
        expectedAction: 'PASS_PRIORITY',
        spotlightTarget: 'pass-priority-btn',
        hint: { en: 'Click "Pass Priority / Resolve Top" in the Stack.', 'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo" na Pilha.' },
      },
      {
        id: 'c4_s5',
        title: { en: '5. Resolve Your 4 Hit & Claim Boss Soul #1!', 'pt-BR': '5. Resolva Seu Acerto 4 e Conquiste a Alma #1!' },
        instruction: {
          en: 'Click "Pass Priority / Resolve Top" to resolve your intact 4 roll, defeat Monstro, gain 6¢, and claim your first Soul!',
          'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo" para resolver sua rolagem 4 intacta, derrotar o Monstro, ganhar 6¢ e conquistar sua 1ª Alma!',
        },
        extendedRuleTitle: { en: '6-Step Monster Death Process', 'pt-BR': 'Os 6 Passos da Morte de um Monstro' },
        extendedRuleBody: {
          en: '1) Death triggers → 2) Active player gains Rewards (6¢) → 3) Active player gains Soul(s) → 4) Put monster in discard (or Soul Zone!) → 5) End attack → 6) Refill slot.',
          'pt-BR': '1) Gatilhos de morte → 2) Jogador ativo ganha Recompensas (6¢) → 3) Jogador ativo ganha Alma(s) → 4) Vai ao descarte (ou Zona de Almas!) → 5) Fim do ataque → 6) Repor espaço.',
        },
        expectedAction: 'PASS_PRIORITY',
        spotlightTarget: 'pass-priority-btn',
        hint: { en: 'Click "Pass Priority / Resolve Top".', 'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo".' },
      },
    ],
  },

  // ================= CHAPTER 5 =================
  {
    id: 'ch5_combat_tricks',
    number: 5,
    act: 2,
    title: { en: 'Combat Tricks, Bombs & Fizzling', 'pt-BR': 'Truques de Combate, Bombas e Falha (Fizzle)' },
    subtitle: {
      en: 'Save yourself from a fatal miss by bombing the Boss on top of the Stack!',
      'pt-BR': 'Salve-se de um erro fatal jogando uma Bomba no Chefe no topo da Pilha!',
    },
    mechanicsCovered: [
      { en: 'Killing Monster Before Miss Resolves', 'pt-BR': 'Matar Monstro Antes do Erro Resolver' },
      { en: 'Fizzling Combat Damage', 'pt-BR': 'Fazendo Dano de Combate Falhar (Fizzle)' },
      { en: 'Target Selection on Stack', 'pt-BR': 'Escolha de Alvos na Pilha' },
      { en: 'Recharging with Lil Battery', 'pt-BR': 'Recarga com Bateria Pequena' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'combat', combatTargetSlot: 0 });
      b.player.hp = 1; // Lethal danger!
      b.player.souls = [inst('p_s1', 'monstro')];
      b.player.items = [inst('p_d6', 'the_d6', { tapped: true })];
      b.player.hand = [inst('h_bomb', 'bomb'), inst('h_bat', 'lil_battery')];
      b.player.lootPlaysLeft = 1;
      b.monsterSlots = [
        { slotIndex: 0, cards: [inst('mon_duke', 'duke_of_flies', { damage: 3 })] }, // 1 HP left!
        { slotIndex: 1, cards: [inst('mon_fly', 'fly')] },
      ];
      return b;
    },
    steps: [
      {
        id: 'c5_s1',
        title: { en: '1. Roll Against Duke of Flies (Both at 1 HP!)', 'pt-BR': '1. Role Contra O Duque das Moscas (Ambos com 1 HP!)' },
        instruction: {
          en: 'Both you and Duke of Flies have 1 HP! Click "Roll Attack D6" — oh no, you roll a fatal 1!',
          'pt-BR': 'Tanto você quanto O Duque das Moscas têm 1 HP! Clique em "Rolar D6 de Ataque" — ops, você rolou um 1 fatal!',
        },
        extendedRuleTitle: { en: 'A Fatal Miss Is NOT Over Until It Resolves!', 'pt-BR': 'Um Erro Fatal NÃO Acabou Até Resolver!' },
        extendedRuleBody: {
          en: 'Because the missed attack roll sits on the Stack, you still have Priority to respond with Loot or Items before taking combat damage!',
          'pt-BR': 'Como o erro de ataque fica na Pilha, você ainda tem Prioridade para responder com Loot ou Itens antes de sofrer o dano de combate!',
        },
        expectedAction: 'ROLL_ATTACK',
        spotlightTarget: 'roll-attack-btn',
        hint: { en: 'Click "Roll Attack D6".', 'pt-BR': 'Clique em "Rolar D6 de Ataque".' },
      },
      {
        id: 'c5_s2',
        title: { en: '2. Respond With "Bomb!" on Top of the Miss!', 'pt-BR': '2. Responda Com "Bomba!" Acima do Erro!' },
        instruction: {
          en: 'Play "Bomb!" from your hand! It targets Duke of Flies for 1 damage and resolves BEFORE your fatal 1 miss!',
          'pt-BR': 'Jogue "Bomba!" da sua mão! Ela dá alvo no Duque das Moscas (1 dano) e resolve ANTES do seu erro 1 fatal!',
        },
        extendedRuleTitle: { en: 'Targets Are Chosen on Stack, Fizzling on Resolution', 'pt-BR': 'Alvos São Escolhidos na Pilha, Falha na Resolução' },
        extendedRuleBody: {
          en: 'When Bomb! kills Duke of Flies, the attack immediately ends and the monster leaves play — causing the pending missed attack roll beneath it on the stack to FIZZLE safely!',
          'pt-BR': 'Quando a Bomba! mata o Duque das Moscas, o ataque termina na hora e o monstro sai de jogo — fazendo o erro de ataque abaixo dele na pilha FALHAR (fizzle) sem te causar dano!',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'bomb',
        spotlightTarget: 'hand-card-bomb',
        hint: { en: 'Click "Bomb!" / "Bomba!" in your hand.', 'pt-BR': 'Clique em "Bomba!" na sua mão.' },
      },
      {
        id: 'c5_s3',
        title: { en: '3. Resolve Bomb! — Watch the Miss Fizzle!', 'pt-BR': '3. Resolva a Bomba! — Veja o Erro Falhar!' },
        instruction: {
          en: 'Click "Pass Priority / Resolve Top"! Duke of Flies dies, your fatal miss fizzles harmlessly, and you claim Soul #2!',
          'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo"! O Duque morre, seu erro fatal falha sem te ferir e você conquista a Alma #2!',
        },
        extendedRuleTitle: { en: 'Classic Four Souls Pro Move', 'pt-BR': 'Jogada Clássica de Mestre em Four Souls' },
        extendedRuleBody: {
          en: 'Any time all targets of a stack object become illegal before it resolves, it fizzles and goes to discard with no effect.',
          'pt-BR': 'Sempre que todos os alvos de um objeto na pilha se tornam inválidos antes da resolução, ele falha (fizzle) e vai ao descarte sem efeito.',
        },
        expectedAction: 'PASS_PRIORITY',
        spotlightTarget: 'pass-priority-btn',
        hint: { en: 'Click "Pass Priority / Resolve Top".', 'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo".' },
      },
      {
        id: 'c5_s4',
        title: { en: '4. Bonus: Tap Isaac & Recharge The D6 With Lil Battery', 'pt-BR': '4. Bônus: Ative Isaac e Recarregue O D6 com Bateria Pequena' },
        instruction: {
          en: 'Tap Isaac (↷) so we can also play "Lil Battery" to recharge our tapped D6!',
          'pt-BR': 'Desative Isaac (↷) para também jogar "Bateria pequena" e recarregar nosso D6 desativado!',
        },
        extendedRuleTitle: { en: 'Recharging Items Mid-Turn', 'pt-BR': 'Recarregando Itens no Meio do Turno' },
        extendedRuleBody: {
          en: 'Batteries let you reuse powerful ↷ items multiple times in one turn — or recharge them before an opponent’s turn.',
          'pt-BR': 'Baterias permitem reutilizar itens ↷ poderosos várias vezes no mesmo turno — ou recarregá-los antes do turno rival.',
        },
        expectedAction: 'TAP_CHARACTER',
        spotlightTarget: 'player-character',
        hint: { en: 'Click Isaac to tap (↷).', 'pt-BR': 'Clique no Isaac para ativar (↷).' },
      },
      {
        id: 'c5_s5',
        title: { en: '5. Play "Lil Battery" to Recharge The D6', 'pt-BR': '5. Jogue "Bateria pequena" para Recarregar O D6' },
        instruction: {
          en: 'Click "Lil Battery" in your hand to target and recharge The D6!',
          'pt-BR': 'Clique em "Bateria pequena" na sua mão para recarregar O D6!',
        },
        extendedRuleTitle: { en: 'Targeting Items on the Stack', 'pt-BR': 'Dando Alvo em Itens na Pilha' },
        extendedRuleBody: {
          en: 'Note: if a rival destroyed your targeted item in response before Lil Battery resolved, Lil Battery would fizzle because its target vanished.',
          'pt-BR': 'Nota: se um rival destruísse o item alvo em resposta antes da Bateria resolver, ela falharia (fizzle) por perder o alvo.',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'lil_battery',
        spotlightTarget: 'hand-card-lil_battery',
        hint: { en: 'Click "Lil Battery" / "Bateria pequena" in your hand.', 'pt-BR': 'Clique em "Bateria pequena" na sua mão.' },
      },
    ],
  },

  // ================= CHAPTER 6 =================
  {
    id: 'ch6_death_prevention',
    number: 6,
    act: 2,
    title: { en: 'Damage Prevention, Events & Player Death', 'pt-BR': 'Prevenção de Dano, Eventos e Morte de Jogador' },
    subtitle: {
      en: 'Prevent damage with Soul Heart, survive/die to Troll Bombs!, pay the 4-step Death Penalty, and see Full Heal.',
      'pt-BR': 'Previna dano com Coração de Alma, enfrente Bombas Troll!, pague a Penalidade de Morte e veja a Cura Total.',
    },
    mechanicsCovered: [
      { en: 'Event Cards (Troll Bombs!)', 'pt-BR': 'Cartas de Evento (Bombas Troll!)' },
      { en: 'Replacement Effect (Soul Heart)', 'pt-BR': 'Efeito de Substituição (Coração de Alma)' },
      { en: '4-Step Player Death Penalty', 'pt-BR': 'Penalidade de Morte (4 Passos)' },
      { en: 'Eternal Protection & End-of-Turn Full Heal', 'pt-BR': 'Proteção Eterna & Cura Total no Fim do Turno' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'action' });
      b.player.hp = 1; // So even preventing 1 of 2 damage leaves 1 lethal damage!
      b.player.coins = 4;
      b.player.items = [inst('p_d6', 'the_d6'), inst('p_boom', 'mr_boom')];
      b.player.hand = [inst('h_sh', 'soul_heart'), inst('h_c3', 'cents_3')];
      b.monsterSlots = [
        { slotIndex: 0, cards: [inst('mon_spider', 'big_spider', { damage: 2 })] },
        { slotIndex: 1, cards: [inst('mon_fly', 'fly')] },
      ];
      return b;
    },
    steps: [
      {
        id: 'c6_s1',
        title: { en: '1. Attack the Monster Deck — Reveal an Event!', 'pt-BR': '1. Ataque o Deck de Monstros — Revele um Evento!' },
        instruction: {
          en: 'Click the Monster Deck to attack blindly! You reveal "Troll Bombs!" (an Event dealing 2 damage to you!).',
          'pt-BR': 'Clique no Deck de Monstros para atacar às cegas! Você revela "Bombas Troll!" (um Evento que causa 2 de dano em você!).',
        },
        extendedRuleTitle: { en: 'Event Cards Never Stay in Monster Slots', 'pt-BR': 'Eventos Nunca Ficam em Espaços de Monstro' },
        extendedRuleBody: {
          en: 'When attacking the Monster Deck reveals an Event, its ability immediately goes on the stack and the card goes straight to the Monster Discard (no combat happens!).',
          'pt-BR': 'Quando um ataque ao Deck de Monstros revela um Evento, seu efeito vai direto à pilha e a carta vai ao Descarte de Monstros (não há combate!).',
        },
        expectedAction: 'ATTACK_MONSTER_DECK',
        spotlightTarget: 'monster-deck',
        hint: { en: 'Click the glowing dark Monster Deck.', 'pt-BR': 'Clique no Deck de Monstros escuro brilhante.' },
      },
      {
        id: 'c6_s2',
        title: { en: '2. Respond With "Soul Heart" (Replacement Effect)', 'pt-BR': '2. Responda com "Coração de Alma" (Substituição)' },
        instruction: {
          en: 'Play "Soul Heart" from your hand while Troll Bombs! is on the Stack! It prevents 1 of the 2 damage (Replacement Effect).',
          'pt-BR': 'Jogue "Coração de Alma" da sua mão enquanto Bombas Troll! está na Pilha! Ele previne 1 dos 2 de dano (Efeito de Substituição).',
        },
        extendedRuleTitle: { en: 'How Damage Prevention Works', 'pt-BR': 'Como Funciona a Prevenção de Dano' },
        extendedRuleBody: {
          en: 'Soul Heart creates a Replacement Effect ("prevent the next 1 damage"). When damage happens, the replacement swaps 2 damage → 1 damage directly WITHOUT using the stack again! Since you have 1 HP, the remaining 1 damage will still be lethal.',
          'pt-BR': 'Coração de Alma cria um Efeito de Substituição ("previna o próximo 1 de dano"). Na hora do dano, substitui 2 → 1 diretamente SEM usar a pilha de novo! Como você está com 1 HP, o 1 de dano restante ainda será letal.',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'soul_heart',
        spotlightTarget: 'hand-card-soul_heart',
        hint: { en: 'Click "Soul Heart" / "Coração de Alma" in your hand.', 'pt-BR': 'Clique em "Coração de Alma" na sua mão.' },
      },
      {
        id: 'c6_s3',
        title: { en: '3. Resolve Stack: Take 1 Damage & Trigger Death!', 'pt-BR': '3. Resolva a Pilha: Sofra 1 de Dano e Morra!' },
        instruction: {
          en: 'Click "Pass Priority / Resolve Top" to resolve Soul Heart & Troll Bombs! You hit 0 HP and enter the 4-Step Player Death Penalty.',
          'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo" para resolver Coração de Alma e Bombas Troll! Você chega a 0 HP e entra na Penalidade de Morte.',
        },
        extendedRuleTitle: { en: 'Player Death Triggers Only Once Per Turn', 'pt-BR': 'Morte de Jogador Ocorre no Máximo 1 Vez por Turno' },
        extendedRuleBody: {
          en: 'Once a player dies on a turn, they cannot die again that same turn. Next, you must pay the 4-Step Death Penalty!',
          'pt-BR': 'Depois que um jogador morre num turno, ele não pode morrer novamente no mesmo turno. Agora pague a Penalidade de Morte em 4 passos!',
        },
        expectedAction: 'PASS_PRIORITY',
        spotlightTarget: 'pass-priority-btn',
        hint: { en: 'Click "Pass Priority / Resolve Top".', 'pt-BR': 'Clique em "Passar Prioridade / Resolver Topo".' },
      },
      {
        id: 'c6_s4',
        title: { en: '4. Pay Death Penalty: Destroy 1 Non-Eternal Item', 'pt-BR': '4. Pague a Penalidade: Destrua 1 Item Não-Eterno' },
        instruction: {
          en: 'The D6 is ETERNAL (protected!). Click "Mr. Boom" to destroy it, automatically discard 1 loot, lose 1¢, and deactivate everything.',
          'pt-BR': 'O D6 é ETERNO (protegido!). Clique em "Sr. Boom" para destruí-lo, descartar 1 loot, perder 1¢ e desativar tudo automaticamente.',
        },
        extendedRuleTitle: { en: 'The 4-Step Death Penalty & End-of-Turn Full Heal', 'pt-BR': 'Os 4 Passos da Morte & Cura Total no Fim do Turno' },
        extendedRuleBody: {
          en: '1) Destroy 1 non-Eternal item. 2) Discard 1 loot card. 3) Lose 1¢. 4) Deactivate all controlled items & character. Because YOU were the active player, your turn immediately ends — and at End Phase Step 4, ALL players AND monsters (including Big Spider!) heal back to full HP!',
          'pt-BR': '1) Destruir 1 item não-Eterno. 2) Descartar 1 loot. 3) Perder 1¢. 4) Desativar todos os itens e personagem. Como VOCÊ era o jogador ativo, seu turno encerra — e no Passo 4 da Fase Final, TODOS os jogadores E monstros (inclusive a Aranha Grande!) curam HP completo!',
        },
        expectedAction: 'CHOOSE_DEATH_PENALTY',
        expectedCardId: 'mr_boom',
        spotlightTarget: 'player-item-1',
        hint: { en: 'Click the glowing "Mr. Boom" / "Sr. Boom" item on your board.', 'pt-BR': 'Clique no item brilhante "Sr. Boom" na sua mesa.' },
      },
    ],
  },

  // ================= CHAPTER 7 =================
  {
    id: 'ch7_trinkets_paid',
    number: 7,
    act: 3,
    title: { en: 'Trinkets, Paid ($) Items, Counters & Triggers', 'pt-BR': 'Trinkets, Itens Pagos ($), Marcadores e Gatilhos' },
    subtitle: {
      en: 'Play Counterfeit Penny, use Paid ($) abilities even while tapped, trigger circled ①, and see Level counters.',
      'pt-BR': 'Jogue Moeda Falsificada, use habilidades Pagas ($) mesmo desativado, dispare ① e veja marcadores de Nível.',
    },
    mechanicsCovered: [
      { en: 'Trinket (Loot → Silver Passive)', 'pt-BR': 'Trinket (Loot → Passivo Prateado)' },
      { en: 'Replacement Effect (+1¢ Off-Stack)', 'pt-BR': 'Substituição (+1¢ Fora da Pilha)' },
      { en: 'Paid ($) Abilities While Tapped', 'pt-BR': 'Habilidades Pagas ($) Mesmo Desativado' },
      { en: 'Counters, Levels & Circled ① Triggers', 'pt-BR': 'Marcadores, Níveis & Gatilhos ①' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'action' });
      b.player.coins = 4;
      b.player.items = [
        inst('p_d6', 'the_d6', { tapped: true }),
        inst('p_bpack', 'battery_pack', { tapped: true, counters: 2 }), // Tapped, yet Paid ($) still works!
        inst('p_relic', 'the_relic'),
        inst('p_bumbo', 'bum_bo', { counters: 1 }),
      ];
      b.player.hand = [inst('h_cp', 'counterfeit_penny'), inst('h_c3', 'cents_3')];
      b.player.lootPlaysLeft = 1;
      return b;
    },
    steps: [
      {
        id: 'c7_s1',
        title: { en: '1. Play a Trinket ("Counterfeit Penny")', 'pt-BR': '1. Jogue um Trinket ("Moeda falsificada")' },
        instruction: {
          en: 'Click "Counterfeit Penny" in your hand! It is played as a Loot card, then enters play permanently as a Silver Passive Item!',
          'pt-BR': 'Clique em "Moeda falsificada" na sua mão! Ela é jogada como Loot e entra em jogo permanentemente como Item Passivo Prateado!',
        },
        extendedRuleTitle: { en: 'Trinkets Are Loot in Hand, Items in Play', 'pt-BR': 'Trinkets São Loot na Mão e Itens em Jogo' },
        extendedRuleBody: {
          en: 'While on the stack, a Trinket can be canceled by Butter Bean!. Once resolved, it becomes a Silver Passive Item you control (and can even be destroyed by Death Penalty).',
          'pt-BR': 'Enquanto está na pilha, um Trinket pode ser cancelado por Feijão Branco!. Ao resolver, vira um Item Passivo Prateado na sua mesa (e pode ser destruído em Penalidade de Morte).',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'counterfeit_penny',
        spotlightTarget: 'hand-card-counterfeit_penny',
        hint: { en: 'Click "Counterfeit Penny" / "Moeda falsificada" in your hand.', 'pt-BR': 'Clique em "Moeda falsificada" na sua mão.' },
      },
      {
        id: 'c7_s2',
        title: { en: '2. Trigger Replacement Effect: Tap Isaac & Gain 3¢ → 4¢!', 'pt-BR': '2. Dispare a Substituição: Ative Isaac e Ganhe 3¢ → 4¢!' },
        instruction: {
          en: 'Tap Isaac (↷) so you can play "3 Cents!" and watch Counterfeit Penny turn +3¢ into +4¢ automatically!',
          'pt-BR': 'Desative Isaac (↷) para jogar "3 centavos!" e ver a Moeda Falsificada transformar +3¢ em +4¢ automaticamente!',
        },
        extendedRuleTitle: { en: 'Replacement Effects Never Use the Stack', 'pt-BR': 'Efeitos de Substituição Nunca Usam a Pilha' },
        extendedRuleBody: {
          en: 'Counterfeit Penny says "Whenever you would gain ¢, gain +1¢." It modifies the coin gain directly without adding a trigger to the stack (and does NOT apply to Barter gifts!).',
          'pt-BR': 'Moeda Falsificada diz "Ao ganhar ¢, ganhe +1¢". Ela altera o ganho diretamente sem ir à pilha (e NÃO funciona com moedas recebidas por Barganha!).',
        },
        expectedAction: 'TAP_CHARACTER',
        spotlightTarget: 'player-character',
        hint: { en: 'Click Isaac to tap (↷).', 'pt-BR': 'Clique no Isaac para ativar (↷).' },
      },
      {
        id: 'c7_s3',
        title: { en: '3. Play "3 Cents!" — Receive 4¢!', 'pt-BR': '3. Jogue "3 centavos!" — Receba 4¢!' },
        instruction: {
          en: 'Click "3 Cents!" in your hand. Because of Counterfeit Penny, your coins jump from 4¢ to 8¢ (+4¢)!',
          'pt-BR': 'Clique em "3 centavos!" na sua mão. Graças à Moeda Falsificada, suas moedas pulam de 4¢ para 8¢ (+4¢)!',
        },
        extendedRuleTitle: { en: 'Multiple Replacement Effects', 'pt-BR': 'Múltiplos Efeitos de Substituição' },
        extendedRuleBody: {
          en: 'If multiple replacement effects apply to the same event, the affected player chooses their order, and each applies at most once per event.',
          'pt-BR': 'Se vários efeitos de substituição se aplicarem ao mesmo evento, o jogador afetado escolhe a ordem e cada um aplica no máximo 1 vez.',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'cents_3',
        spotlightTarget: 'hand-card-cents_3',
        hint: { en: 'Click "3 Cents!" / "3 centavos!" in your hand.', 'pt-BR': 'Clique em "3 centavos!" na sua mão.' },
      },
      {
        id: 'c7_s4',
        title: { en: '4. Paid ($) Ability Works Even While Tapped!', 'pt-BR': '4. Habilidade Paga ($) Funciona Mesmo Desativada!' },
        instruction: {
          en: 'Notice "Battery Pack" is DEACTIVATED (↷) with 2 counters (★ 2). Click it anyway! Paid ($) abilities ignore tapped status — removing 2 counters recharges ALL your items!',
          'pt-BR': 'Repare que "Pacote de Baterias" está DESATIVADO (↷) com 2 marcadores (★ 2). Clique nele mesmo assim! Habilidades Pagas ($) ignoram estar desativado — remover 2 marcadores recarrega TODOS os seus itens!',
        },
        extendedRuleTitle: { en: 'Counters & Level Items (Bum-bo!)', 'pt-BR': 'Marcadores e Itens de Nível (Bum-bo!)' },
        extendedRuleBody: {
          en: 'Paid ($) abilities can be activated as many times as you can pay the cost (even if tapped!). Also look at Bum-bo! on your board: counters on Level items represent its Level (Lv 1+, Lv 10+, Lv 25+).',
          'pt-BR': 'Habilidades Pagas ($) podem ser ativadas quantas vezes você puder pagar o custo (mesmo desativado!). Veja também o Bum-bo! na mesa: marcadores em itens de Nível representam seu Nível (Nv 1+, Nv 10+, Nv 25+).',
        },
        expectedAction: 'ACTIVATE_PAID_ITEM',
        expectedCardId: 'battery_pack',
        spotlightTarget: 'player-item-1',
        hint: { en: 'Click the glowing "Battery Pack" / "Pacote de Baterias" item.', 'pt-BR': 'Clique no item brilhante "Pacote de Baterias".' },
      },
      {
        id: 'c7_s5',
        title: { en: '5. Trigger Circled ① on The Relic!', 'pt-BR': '5. Dispare o Gatilho Circulado ① na Relíquia!' },
        instruction: {
          en: 'Attack Fly and roll a ①! Watch "The Relic" trigger AFTER Step 5 resolution to loot 1 card automatically!',
          'pt-BR': 'Ataque a Mosca e role ①! Veja a "Relíquia" disparar APÓS o Passo 5 para comprar 1 loot automaticamente!',
        },
        extendedRuleTitle: { en: 'Circled Numbers (①–⑥) Trigger ONLY on Final Resolved Roll', 'pt-BR': 'Números Circulados (①–⑥) Disparam SÓ no Resultado Final' },
        extendedRuleBody: {
          en: 'If a player rolls a 1 and someone rerolls or modifies it to a 2 before Step 5, The Relic does NOT trigger! Only the final clamped result at Step 5 fires circled-number triggers.',
          'pt-BR': 'Se alguém rolar 1 e outro jogador rerolar ou mudar para 2 antes do Passo 5, a Relíquia NÃO dispara! Apenas o resultado final travado no Passo 5 dispara números circulados.',
        },
        expectedAction: 'ATTACK_MONSTER_SLOT',
        expectedSlot: 0,
        spotlightTarget: 'monster-slot-0',
        hint: { en: 'Click the glowing Fly in Monster Slot 1 to trigger a ① roll demo.', 'pt-BR': 'Clique na Mosca brilhante no Espaço de Monstro 1 para testar o gatilho ①.' },
      },
    ],
  },

  // ================= CHAPTER 8 =================
  {
    id: 'ch8_deck_curses',
    number: 8,
    act: 3,
    title: { en: 'Monster Deck, Covered Zone, Curses & Indomitable', 'pt-BR': 'Deck de Monstros, Cobertos, Maldições e Indomável' },
    subtitle: {
      en: 'Cover a monster slot, assign a Curse to Judas, expand slots with Indomitable, and face an Ambush!',
      'pt-BR': 'Cubra um espaço de monstro, jogue Maldição no Judas, expanda espaços com Indomável e enfrente Emboscada!',
    },
    mechanicsCovered: [
      { en: 'Covered in a Slot Zone', 'pt-BR': 'Zona "Coberto em um Espaço"' },
      { en: 'Curse Cards (Assign & Cure on Death)', 'pt-BR': 'Maldições (Atribuir & Curar ao Morrer)' },
      { en: 'Indomitable (+1 Permanent Slot)', 'pt-BR': 'Indomável (+1 Espaço Permanente)' },
      { en: 'Ambush (Forced-Attack Loot)', 'pt-BR': 'Emboscada (Loot de Ataque Obrigatório)' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'action' });
      b.player.hand = [inst('h_ambush', 'ambush_fly')];
      b.monsterSlots = [
        { slotIndex: 0, cards: [inst('mon_spider', 'big_spider')] },
        { slotIndex: 1, cards: [inst('mon_gaper', 'gaper')] },
      ];
      return b;
    },
    steps: [
      {
        id: 'c8_s1',
        title: { en: '1. Attack Monster Deck → Reveal & Cover a Slot!', 'pt-BR': '1. Ataque o Deck de Monstros → Cubra um Espaço!' },
        instruction: {
          en: 'Click the Monster Deck! You reveal "Fly" — choose Monster Slot 1 to place it ON TOP of Big Spider.',
          'pt-BR': 'Clique no Deck de Monstros! Você revela "Mosca" — vamos colocá-la EM CIMA da Aranha Grande no Espaço 1.',
        },
        extendedRuleTitle: { en: 'Attacking the Top of the Monster Deck', 'pt-BR': 'Atacando o Topo do Deck de Monstros' },
        extendedRuleBody: {
          en: 'When you declare an attack on the Monster Deck, reveal the top card. If it’s a normal monster, you MUST place it on top of an existing Monster Slot, covering what was underneath!',
          'pt-BR': 'Ao declarar ataque no Deck de Monstros, revele o topo. Se for um monstro normal, você DEVE colocá-lo sobre um Espaço de Monstro existente, cobrindo quem estava embaixo!',
        },
        expectedAction: 'ATTACK_MONSTER_DECK',
        spotlightTarget: 'monster-deck',
        hint: { en: 'Click the glowing Monster Deck.', 'pt-BR': 'Clique no Deck de Monstros brilhante.' },
      },
      {
        id: 'c8_s2',
        title: { en: '2. Choose Slot 1 to Cover Big Spider', 'pt-BR': '2. Escolha o Espaço 1 para Cobrir a Aranha Grande' },
        instruction: {
          en: 'Click Monster Slot 1 ("Big Spider") to place Fly on top of it! Big Spider enters the "Covered in a Slot" zone.',
          'pt-BR': 'Clique no Espaço de Monstro 1 ("Aranha Grande") para colocar a Mosca por cima! A Aranha entra na zona "Coberto em um Espaço".',
        },
        extendedRuleTitle: { en: 'Rules of the "Covered in a Slot" Zone', 'pt-BR': 'Regras da Zona "Coberto em um Espaço"' },
        extendedRuleBody: {
          en: 'Covered monsters are NOT in play: their static abilities stop working, they cannot be targeted, and they keep no damage/counters. When the top monster dies, the covered monster is uncovered (do NOT draw a replacement!).',
          'pt-BR': 'Monstros cobertos NÃO estão em jogo: habilidades estáticas param, não podem ser alvo e não mantêm dano/marcadores. Quando o de cima morre, o coberto reaparece (NÃO compre reposição!).',
        },
        expectedAction: 'CHOOSE_COVER_SLOT',
        expectedSlot: 0,
        spotlightTarget: 'monster-slot-0',
        hint: { en: 'Click Monster Slot 1 to cover Big Spider.', 'pt-BR': 'Clique no Espaço de Monstro 1 para cobrir a Aranha Grande.' },
      },
      {
        id: 'c8_s3',
        title: { en: '3. Curse Revealed! Assign "Curse of Greed" to Judas', 'pt-BR': '3. Maldição Revelada! Envie "Maldição da Ganância" ao Judas' },
        instruction: {
          en: 'A Curse ("Curse of Greed") was revealed from the deck! Choose JUDAS to receive it (he will lose 4¢ every end of turn until he dies!).',
          'pt-BR': 'Uma Maldição ("Maldição da Ganância") foi revelada! Escolha JUDAS para recebê-la (ele perderá 4¢ no fim de todo turno até morrer!).',
        },
        extendedRuleTitle: { en: 'How Curses Work (Extended Rulebook)', 'pt-BR': 'Como Funcionam Maldições (Regras Estendidas)' },
        extendedRuleBody: {
          en: 'When a Curse is revealed from the Monster Deck, the active player chooses ANY player to receive it! Curses stay attached until that player dies (when they are discarded).',
          'pt-BR': 'Quando uma Maldição é revelada do Deck de Monstros, o jogador ativo escolhe QUALQUER jogador para recebê-la! Maldições ficam presas até esse jogador morrer (quando vão ao descarte).',
        },
        expectedAction: 'ASSIGN_CURSE',
        spotlightTarget: 'assign-curse-rival',
        hint: { en: 'Click "Give Curse to Judas" in the banner/modal.', 'pt-BR': 'Clique em "Dar Maldição ao Judas".' },
      },
      {
        id: 'c8_s4',
        title: { en: '4. Witness Indomitable & Play an Ambush Loot Card!', 'pt-BR': '4. Veja Indomável & Jogue uma Carta Emboscada (Ambush)!' },
        instruction: {
          en: 'Notice Dogma (Indomitable) expanded the board to 3 Monster Slots permanently! Now play "Dart Fly (Ambush)" from your hand to see how Ambush forces an attack.',
          'pt-BR': 'Repare que Dogma (Indomável) expandiu a mesa para 3 Espaços de Monstro permanentemente! Agora jogue "Mosca Dardo (Emboscada)" da sua mão para ver como Emboscada força um ataque.',
        },
        extendedRuleTitle: { en: 'Indomitable & Ambush Keywords (Requiem)', 'pt-BR': 'Keywords Indomável e Emboscada (Requiem)' },
        extendedRuleBody: {
          en: '• Indomitable: Permanently increases Monster Slots by +1 instead of covering an existing slot!\n• Ambush: A Loot card played onto a Monster Slot; the active player MUST attack it before ending their turn (even if they already used their 1 attack!).',
          'pt-BR': '• Indomável: Aumenta permanentemente os Espaços de Monstro em +1 em vez de cobrir!\n• Emboscada: Carta de Loot jogada num Espaço de Monstro; o jogador ativo DEVE atacá-la antes de encerrar o turno (mesmo se já atacou!).',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'ambush_fly',
        spotlightTarget: 'hand-card-ambush_fly',
        hint: { en: 'Click "Dart Fly (Ambush)" / "Mosca Dardo (Emboscada)" in your hand.', 'pt-BR': 'Clique em "Mosca Dardo (Emboscada)" na sua mão.' },
      },
    ],
  },

  // ================= CHAPTER 9 =================
  {
    id: 'ch9_rooms_barter',
    number: 9,
    act: 4,
    title: { en: 'Rooms (Requiem) & Bartering Deals', 'pt-BR': 'Salas (Requiem) e Acordos de Barganha' },
    subtitle: {
      en: 'Activate Eternal Chest Room, strike an off-stack Barter deal with Judas, and swap the Room at End Phase.',
      'pt-BR': 'Ative a Sala Baú Eterno, feche uma Barganha fora da pilha com Judas e troque a Sala na Fase Final.',
    },
    mechanicsCovered: [
      { en: 'Room Deck & Paid Room Abilities', 'pt-BR': 'Deck de Salas & Habilidades de Sala' },
      { en: 'Bartering (¢ Only, Off-Stack, Non-Binding)', 'pt-BR': 'Barganha (Só ¢, Fora da Pilha, Não-Obrigatório)' },
      { en: 'Gaining ¢ vs Given ¢ by Players', 'pt-BR': 'Ganhar ¢ vs Receber ¢ de Jogadores' },
      { en: 'End Phase Step 3: Discard Room Choice', 'pt-BR': 'Fase Final Passo 3: Trocar a Sala' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'action' });
      b.player.coins = 8;
      b.player.hand = [inst('h_c3', 'cents_3'), inst('h_bomb', 'bomb')];
      b.roomSlot = inst('room_ec', 'eternal_chest_room');
      b.monsterSlots = [
        { slotIndex: 0, cards: [inst('mon_fly', 'fly')] },
        { slotIndex: 1, cards: [inst('mon_gaper', 'gaper')] },
      ];
      return b;
    },
    steps: [
      {
        id: 'c9_s1',
        title: { en: '1. Activate the Room ("Eternal Chest")', 'pt-BR': '1. Ative a Sala ("Baú Eterno")' },
        instruction: {
          en: 'Click the active Room card ("Eternal Chest") to discard 1 loot card, roll a 5, and gain +1 free Treasure!',
          'pt-BR': 'Clique na carta de Sala ativa ("Baú Eterno") para descartar 1 loot, rolar 5 e ganhar +1 Tesouro grátis!',
        },
        extendedRuleTitle: { en: 'Rooms Affect the Entire Table (Requiem)', 'pt-BR': 'Salas Afetam a Mesa Inteira (Requiem)' },
        extendedRuleBody: {
          en: 'The Room Slot holds 1 face-up Room card with global rules or Paid abilities. Only the active player can trigger End Phase Step 3 to discard and replace the Room — IF a monster died this turn!',
          'pt-BR': 'O Espaço de Sala mantém 1 Sala aberta com regras globais ou habilidades pagas. Apenas o jogador ativo pode escolher trocar a Sala no Passo 3 da Fase Final — SE um monstro morreu no turno!',
        },
        expectedAction: 'ACTIVATE_ROOM',
        spotlightTarget: 'room-slot',
        hint: { en: 'Click the glowing "Eternal Chest" / "Baú Eterno" Room card.', 'pt-BR': 'Clique na carta de Sala brilhante "Baú Eterno".' },
      },
      {
        id: 'c9_s2',
        title: { en: '2. Attack Fly — Judas Proposes a Barter Deal!', 'pt-BR': '2. Ataque a Mosca — Judas Propõe uma Barganha!' },
        instruction: {
          en: 'Click Fly to attack it! Judas threatens to mess up your roll with Dice Shard unless you bribe him 3¢.',
          'pt-BR': 'Clique na Mosca para atacá-la! Judas ameaça estragar sua rolagem com Fragmento de Dado se você não pagar 3¢.',
        },
        extendedRuleTitle: { en: 'Bartering Can Happen At Any Time!', 'pt-BR': 'Barganha Pode Acontecer a Qualquer Momento!' },
        extendedRuleBody: {
          en: 'Players may negotiate deals at any time — even mid-combat or while the stack is full! You may trade ¢ and promises/favors, NEVER items, souls, or loot cards.',
          'pt-BR': 'Jogadores podem negociar a qualquer momento — até no meio do combate ou com a pilha cheia! Você pode trocar ¢ e promessas/favores, NUNCA itens, almas ou cartas de loot.',
        },
        expectedAction: 'ATTACK_MONSTER_SLOT',
        expectedSlot: 0,
        spotlightTarget: 'monster-slot-0',
        hint: { en: 'Click the glowing Fly in Monster Slot 1.', 'pt-BR': 'Clique na Mosca brilhante no Espaço de Monstro 1.' },
      },
      {
        id: 'c9_s3',
        title: { en: '3. Accept the Off-Stack Barter Deal (-3¢)', 'pt-BR': '3. Aceite a Barganha Fora da Pilha (-3¢)' },
        instruction: {
          en: 'Click "Pay & Accept Deal (-3¢)"! Notice coins transfer immediately WITHOUT using the stack — and remember promises are non-binding!',
          'pt-BR': 'Clique em "Pagar e Aceitar Acordo (-3¢)"! Repare que as moedas mudam de mãos imediatamente SEM usar a pilha — e promessas NÃO são obrigatórias!',
        },
        extendedRuleTitle: { en: 'Gaining ¢ vs Given ¢ (Counterfeit Penny Nuance)', 'pt-BR': 'Ganhar ¢ vs Receber ¢ (Detalhe da Moeda Falsificada)' },
        extendedRuleBody: {
          en: 'Coins traded in a Barter are GIVEN, not GAINED — so items like Counterfeit Penny ("when you would gain ¢") do NOT trigger on Barter transfers! Also, Judas keeps his word here and Fly dies!',
          'pt-BR': 'Moedas trocadas em Barganha são DADAS, não GANHAS — portanto Moeda Falsificada ("ao ganhar ¢") NÃO dispara em Barganhas! Aqui Judas cumpre o acordo e a Mosca morre!',
        },
        expectedAction: 'ACCEPT_BARTER',
        spotlightTarget: 'accept-barter-btn',
        hint: { en: 'Click the green "Pay & Accept Deal" button in the Barter modal.', 'pt-BR': 'Clique no botão verde "Pagar e Aceitar Acordo" no modal de Barganha.' },
      },
      {
        id: 'c9_s4',
        title: { en: '4. End Phase Step 3: Discard & Replace the Room!', 'pt-BR': '4. Fase Final Passo 3: Descarte e Troque a Sala!' },
        instruction: {
          en: 'Because a monster died this turn, End Phase Step 3 lets you swap the Room! Click "Discard Room" to reveal a new Room.',
          'pt-BR': 'Como um monstro morreu neste turno, o Passo 3 da Fase Final permite trocar a Sala! Clique em "Descartar Sala" para revelar uma nova Sala.',
        },
        extendedRuleTitle: { en: 'The 4 Steps of the End Phase', 'pt-BR': 'Os 4 Passos da Fase Final' },
        extendedRuleBody: {
          en: '1) End-of-turn triggers (e.g., Curse of Greed). 2) Discard down to 10 loot cards in hand. 3) If a monster died this turn, active player may discard the Room. 4) Heal ALL players & monsters to full HP, clear "until end of turn" effects, pass turn!',
          'pt-BR': '1) Gatilhos de fim de turno (ex: Maldição da Ganância). 2) Descartar até ter 10 cartas na mão. 3) Se um monstro morreu no turno, jogador ativo pode descartar a Sala. 4) Curar TODOS os jogadores e monstros, limpar efeitos temporários e passar o turno!',
        },
        expectedAction: 'DISCARD_ROOM',
        spotlightTarget: 'discard-room-btn',
        hint: { en: 'Click the glowing "Discard Room" / "Descartar Sala" button.', 'pt-BR': 'Clique no botão brilhante "Descartar Sala".' },
      },
    ],
  },

  // ================= CHAPTER 10 =================
  {
    id: 'ch10_souls_victory',
    number: 10,
    act: 4,
    title: { en: 'Bonus Souls, Active Rewards & Winning (4 Souls!)', 'pt-BR': 'Almas Bônus, Recompensa do Ativo e Vitória (4 Almas!)' },
    subtitle: {
      en: 'Claim Soul of Guppy, watch Active-Player Reward rule on Mom’s Heart (2 Souls!), and win instantly with 4 Souls!',
      'pt-BR': 'Conquiste Alma do Guppy, veja a regra de Recompensa do Jogador Ativo no Coração da Mãe (2 Almas!) e vença com 4 Almas!',
    },
    mechanicsCovered: [
      { en: 'Bonus Soul: Soul of Guppy (2+ Guppy)', 'pt-BR': 'Alma Bônus: Alma do Guppy (2+ Guppy)' },
      { en: 'Epic Boss = 2 Souls (1 Card Object)', 'pt-BR': 'Chefe Épico = 2 Almas (1 Objeto Carta)' },
      { en: 'Active Player ALWAYS Gets Monster Rewards', 'pt-BR': 'Jogador Ativo SEMPRE Ganha Recompensa' },
      { en: 'State-Based Immediate Win at 4 Souls', 'pt-BR': 'Vitória Imediata por Estado com 4 Almas' },
    ],
    createInitialBoard: () => {
      const b = baseBoard({ phase: 'action' });
      b.player.souls = [inst('p_s1', 'monstro')]; // 1 Soul so far
      b.player.items = [inst('p_d6', 'the_d6'), inst('p_ghead', 'guppys_head')]; // 1 Guppy item already!
      b.player.hand = [inst('h_ghair', 'guppys_hairball'), inst('h_bomb', 'bomb')];
      b.monsterSlots = [
        { slotIndex: 0, cards: [inst('mon_mheart', 'moms_heart', { damage: 5 })] }, // Epic Boss at 1 HP!
        { slotIndex: 1, cards: [inst('mon_fly', 'fly')] },
      ];
      return b;
    },
    steps: [
      {
        id: 'c10_s1',
        title: { en: '1. Play "Guppy’s Hairball" → Trigger Soul of Guppy!', 'pt-BR': '1. Jogue "Bola de pelo do guppy" → Dispare Alma do Guppy!' },
        instruction: {
          en: 'You already control Guppy’s Head (1/2 Guppy items). Play Trinket "Guppy’s Hairball" to reach 2 Guppy items and unlock the Bonus Soul!',
          'pt-BR': 'Você já controla Cabeça do Guppy (1/2 itens Guppy). Jogue o Trinket "Bola de pelo do guppy" para atingir 2 itens Guppy e liberar a Alma Bônus!',
        },
        extendedRuleTitle: { en: 'Bonus Souls Live "Outside the Game" Until Earned', 'pt-BR': 'Almas Bônus Ficam "Fora do Jogo" Até Serem Conquistadas' },
        extendedRuleBody: {
          en: '3 Bonus Souls are used in standard games: Soul of Guppy (2+ Guppy items), Soul of Greed (25¢+), and Soul of Gluttony (10+ loot cards). Once claimed, you keep it even if you later lose the items/coins!',
          'pt-BR': '3 Almas Bônus entram em partidas padrão: Alma do Guppy (2+ itens Guppy), Alma da Ganância (25¢+) e Alma da Gula (10+ cartas de loot). Depois de conquistada, você a mantém mesmo se perder os itens/moedas!',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'guppys_hairball',
        spotlightTarget: 'hand-card-guppys_hairball',
        hint: { en: 'Click "Guppy’s Hairball" / "Bola de pelo do guppy" in your hand.', 'pt-BR': 'Clique em "Bola de pelo do guppy" na sua mão.' },
      },
      {
        id: 'c10_s2',
        title: { en: '2. Claim "Soul of Guppy" (Soul #2!)', 'pt-BR': '2. Reivindique "Alma do Guppy" (Alma #2!)' },
        instruction: {
          en: 'Click the glowing "Soul of Guppy" Bonus Soul card to move it into your Soul Zone (2/4 Souls)!',
          'pt-BR': 'Clique na Alma Bônus brilhante "Alma do Guppy" para movê-la para sua Zona de Almas (2/4 Almas)!',
        },
        extendedRuleTitle: { en: 'Bonus Soul Triggers Use the Stack', 'pt-BR': 'Gatilhos de Almas Bônus Usam a Pilha' },
        extendedRuleBody: {
          en: 'Fun fact: Because Bonus Soul triggers use the stack, a rival could respond by destroying your 2nd Guppy item — if the condition is still met on resolution, you claim it permanently!',
          'pt-BR': 'Curiosidade: Como Almas Bônus usam a pilha, um rival pode tentar destruir seu 2º item Guppy em resposta — se a condição continuar válida ao resolver, a alma é sua para sempre!',
        },
        expectedAction: 'CLAIM_BONUS_SOUL',
        expectedCardId: 'soul_of_guppy',
        spotlightTarget: 'bonus-soul-soul_of_guppy',
        hint: { en: 'Click the glowing "Soul of Guppy" / "Alma do Guppy" card in the Bonus Souls row.', 'pt-BR': 'Clique na carta brilhante "Alma do Guppy" na fileira de Almas Bônus.' },
      },
      {
        id: 'c10_s3',
        title: { en: '3. Slay Epic Boss "Mom’s Heart" (Worth 2 Souls!)', 'pt-BR': '3. Derrote o Chefe Épico "Coração da Mãe" (Vale 2 Almas!)' },
        instruction: {
          en: 'Tap Isaac (↷) and finish off Mom’s Heart (1 HP left) — wait! Even if Judas threw a Bomb on YOUR turn to kill it, YOU as Active Player STILL get the 2 Souls! Click Isaac to tap.',
          'pt-BR': 'Desative Isaac (↷) para finalizar o Coração da Mãe (1 HP)! Dica: mesmo se o Judas jogasse uma Bomba no SEU turno para matá-lo, VOCÊ (Jogador Ativo) AINDA ganharia as 2 Almas! Clique no Isaac.',
        },
        extendedRuleTitle: { en: 'Golden Rule: Active Player ALWAYS Gets Monster Rewards & Souls!', 'pt-BR': 'Regra de Ouro: Jogador Ativo SEMPRE Ganha Recompensas e Almas!' },
        extendedRuleBody: {
          en: 'No matter WHO deals the final point of damage to a monster, the ACTIVE PLAYER (whose turn it is) always receives the monster’s Rewards and Souls!',
          'pt-BR': 'Não importa QUEM causou o último ponto de dano a um monstro: o JOGADOR ATIVO (dono do turno) sempre recebe as Recompensas e as Almas!',
        },
        expectedAction: 'TAP_CHARACTER',
        spotlightTarget: 'player-character',
        hint: { en: 'Click Isaac to tap (↷) for one final loot play!', 'pt-BR': 'Clique no Isaac para ativar (↷) sua jogada final de loot!' },
      },
      {
        id: 'c10_s4',
        title: { en: '4. Play "Bomb!" on Mom’s Heart → WIN WITH 4 SOULS!', 'pt-BR': '4. Jogue "Bomba!" no Coração da Mãe → VENÇA COM 4 ALMAS!' },
        instruction: {
          en: 'Click "Bomb!" in your hand to defeat Mom’s Heart (2 Souls on 1 card → 2 + 2 = 4 Souls!) and trigger the State-Based Victory Check!',
          'pt-BR': 'Clique em "Bomba!" na sua mão para derrotar o Coração da Mãe (2 Almas em 1 carta → 2 + 2 = 4 Almas!) e vencer por Checagem de Estado!',
        },
        extendedRuleTitle: { en: 'Immediate State-Based Win & Soul Value vs Soul Objects', 'pt-BR': 'Vitória Imediata por Estado & Valor de Alma vs Objetos' },
        extendedRuleBody: {
          en: 'The instant any player has 4+ Souls, the game ends IMMEDIATELY (even mid-stack!). Epic Bosses like Mom’s Heart count as 2 Souls toward winning, though they are 1 "soul card" object if stolen. (And The Lost starts with 1 soul on its character card, which cannot be stolen!)',
          'pt-BR': 'No instante em que alguém atinge 4+ Almas, o jogo termina IMEDIATAMENTE (mesmo no meio da pilha!). Chefes Épicos como Coração da Mãe valem 2 Almas para vencer, embora sejam 1 objeto carta de alma. (E O Perdido tem 1 alma na carta de personagem que não pode ser roubada!)',
        },
        expectedAction: 'PLAY_LOOT',
        expectedCardId: 'bomb',
        spotlightTarget: 'hand-card-bomb',
        hint: { en: 'Click "Bomb!" / "Bomba!" in your hand for the winning blow!', 'pt-BR': 'Clique em "Bomba!" na sua mão para o golpe da vitória!' },
      },
    ],
  },
];
