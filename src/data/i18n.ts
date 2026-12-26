import { BiText, Lang, TurnPhase } from '../types/game';

export function t(text: BiText, lang: Lang): string {
  return text[lang];
}

export const UI = {
  appTitle: {
    en: 'Four Souls Interactive Tutorial',
    'pt-BR': 'Tutorial Interativo de Four Souls',
  },
  appSubtitle: {
    en: 'The Binding of Isaac: Four Souls — Extended Rulebook Playable Academy',
    'pt-BR': 'The Binding of Isaac: Four Souls — Academia Jogável das Regras Estendidas',
  },
  playNow: { en: 'Start Interactive Tutorial', 'pt-BR': 'Iniciar Tutorial Interativo' },
  continueChapter: { en: 'Continue Chapter', 'pt-BR': 'Continuar Capítulo' },
  chaptersBtn: { en: 'Chapters (10)', 'pt-BR': 'Capítulos (10)' },
  codexBtn: { en: 'Extended Codex', 'pt-BR': 'Codex Estendido' },
  resetChapter: { en: 'Reset Chapter', 'pt-BR': 'Reiniciar Capítulo' },
  soundOn: { en: 'SFX On', 'pt-BR': 'Som Ligado' },
  soundOff: { en: 'SFX Off', 'pt-BR': 'Som Desligado' },
  hintBtn: { en: 'Need a Hint?', 'pt-BR': 'Precisa de Dica?' },
  close: { en: 'Close', 'pt-BR': 'Fechar' },
  nextChapter: { en: 'Next Chapter', 'pt-BR': 'Próximo Capítulo' },
  chapterComplete: { en: 'Chapter Complete!', 'pt-BR': 'Capítulo Concluído!' },
  allCompleteTitle: {
    en: 'YOU CLAIMED 4 SOULS — MASTER OF THE BASEMENT!',
    'pt-BR': 'VOCÊ CONQUISTOU 4 ALMAS — MESTRE DO PORÃO!',
  },
  allCompleteDesc: {
    en: 'You mastered every core and extended mechanic in The Binding of Isaac: Four Souls! Replay any chapter or consult the Extended Codex anytime.',
    'pt-BR': 'Você dominou todas as mecânicas essenciais e estendidas de The Binding of Isaac: Four Souls! Rejogue qualquer capítulo ou consulte o Codex Estendido quando quiser.',
  },
  // Zones
  rivalZone: { en: 'Rival Zone — Judas', 'pt-BR': 'Zona do Rival — Judas' },
  shopZone: { en: 'Shop & Treasure', 'pt-BR': 'Loja & Tesouro' },
  monsterZone: { en: 'Monster Slots', 'pt-BR': 'Espaços de Monstro' },
  roomZone: { en: 'Room & Bonus Souls', 'pt-BR': 'Sala & Almas Bônus' },
  yourBoard: { en: 'Your Play Area — Isaac', 'pt-BR': 'Sua Mesa — Isaac' },
  yourHand: { en: 'Your Hand (Hidden Zone)', 'pt-BR': 'Sua Mão (Zona Oculta)' },
  decks: {
    treasure: { en: 'Treasure', 'pt-BR': 'Tesouro' },
    loot: { en: 'Loot', 'pt-BR': 'Loot' },
    monster: { en: 'Monster', 'pt-BR': 'Monstro' },
    room: { en: 'Room', 'pt-BR': 'Sala' },
  },
  // Actions
  rechargeBtn: { en: 'Recharge All (↻)', 'pt-BR': 'Recarregar Tudo (↻)' },
  lootStepBtn: { en: 'Loot 1 (Start Phase)', 'pt-BR': 'Comprar 1 Loot (Início)' },
  declarePurchaseBtn: { en: 'Buy Treasure (10¢)', 'pt-BR': 'Comprar Tesouro (10¢)' },
  rollAttackBtn: { en: 'Roll Attack D6', 'pt-BR': 'Rolar D6 de Ataque' },
  passPriorityBtn: { en: 'Pass Priority / Resolve Top', 'pt-BR': 'Passar Prioridade / Resolver Topo' },
  endTurnBtn: { en: 'End Turn', 'pt-BR': 'Encerrar Turno' },
  inspectBtn: { en: 'Inspect Anatomy', 'pt-BR': 'Inspecionar Anatomia' },
  tapBtn: { en: 'Activate (↷)', 'pt-BR': 'Ativar (↷)' },
  paidBtn: { en: 'Pay Cost ($)', 'pt-BR': 'Pagar Custo ($)' },
  playCardBtn: { en: 'Play Card', 'pt-BR': 'Jogar Carta' },
  attackSlotBtn: { en: 'Attack!', 'pt-BR': 'Atacar!' },
  buyBtn: { en: 'Buy (10¢)', 'pt-BR': 'Comprar (10¢)' },
  discardRoomBtn: { en: 'Discard Room', 'pt-BR': 'Descartar Sala' },
  keepRoomBtn: { en: 'Keep Room', 'pt-BR': 'Manter Sala' },
  // Badges & labels
  souls: { en: 'Souls', 'pt-BR': 'Almas' },
  coins: { en: 'Cents', 'pt-BR': 'Centavos' },
  lootPlays: { en: 'Loot Plays', 'pt-BR': 'Jogadas de Loot' },
  attacksLeft: { en: 'Attacks', 'pt-BR': 'Ataques' },
  purchasesLeft: { en: 'Buys', 'pt-BR': 'Compras' },
  deactivated: { en: 'DEACTIVATED ↷', 'pt-BR': 'DESATIVADO ↷' },
  charged: { en: 'CHARGED', 'pt-BR': 'CARREGADO' },
  coveredCards: { en: 'Covered Underneath', 'pt-BR': 'Coberto Abaixo' },
  stackTitle: { en: 'THE STACK (LIFO — Last In, First Out)', 'pt-BR': 'A PILHA (LIFO — Último a Entrar, Primeiro a Sair)' },
  priorityYou: { en: 'Priority: YOU (Respond or Pass)', 'pt-BR': 'Prioridade: VOCÊ (Responda ou Passe)' },
  priorityRival: { en: 'Priority: JUDAS', 'pt-BR': 'Prioridade: JUDAS' },
  activeTurnYou: { en: 'Active Player: YOU', 'pt-BR': 'Jogador Ativo: VOCÊ' },
  activeTurnRival: { en: 'Active Player: JUDAS', 'pt-BR': 'Jogador Ativo: JUDAS' },
  rulebookTipLabel: { en: 'EXTENDED RULEBOOK INSIGHT', 'pt-BR': 'REGRA ESTENDIDA' },
  actionLog: { en: 'Tabletop Log', 'pt-BR': 'Registro da Mesa' },
  barterTitle: { en: 'BARTERING — Off-Stack Deal', 'pt-BR': 'BARGANHA — Acordo Fora da Pilha' },
  barterWarning: {
    en: 'Extended Rule: Only ¢ and non-binding favors may be traded (never items or loot cards). Bartering does NOT use the stack!',
    'pt-BR': 'Regra Estendida: Só ¢ e favores não-obrigatórios podem ser negociados (nunca itens ou cartas de loot). Barganha NÃO usa a pilha!',
  },
  acceptDeal: { en: 'Pay & Accept Deal', 'pt-BR': 'Pagar e Aceitar Acordo' },
  declineDeal: { en: 'Refuse Deal', 'pt-BR': 'Recusar Acordo' },
  cardAnatomyTitle: { en: 'Card Anatomy & Keywords', 'pt-BR': 'Anatomia da Carta & Palavras-Chave' },
  deathPenaltyTitle: { en: 'Choose 1 Non-Eternal Item to Destroy', 'pt-BR': 'Escolha 1 Item Não-Eterno para Destruir' },
  assignCurseTitle: { en: 'Curse Revealed! Choose Who Receives It', 'pt-BR': 'Maldição Revelada! Escolha Quem Recebe' },
  coverSlotTitle: { en: 'Monster Deck Attack! Choose a Slot to Cover', 'pt-BR': 'Ataque ao Deck de Monstros! Escolha um Espaço para Cobrir' },
  stepOf: { en: 'Step', 'pt-BR': 'Passo' },
  of: { en: 'of', 'pt-BR': 'de' },
  wrongActionToast: {
    en: 'Follow the golden glowing target for this tutorial step!',
    'pt-BR': 'Siga o alvo dourado brilhando para este passo do tutorial!',
  },
};

export const PHASE_LABELS: Record<TurnPhase, BiText> = {
  setup: { en: 'Game Setup', 'pt-BR': 'Preparação' },
  start_recharge: { en: 'Start Phase · 1. Recharge', 'pt-BR': 'Fase Inicial · 1. Recarga' },
  start_triggers: { en: 'Start Phase · 2. Triggers', 'pt-BR': 'Fase Inicial · 2. Gatilhos' },
  start_loot: { en: 'Start Phase · 3. Loot 1', 'pt-BR': 'Fase Inicial · 3. Comprar 1 Loot' },
  action: { en: 'Action Phase', 'pt-BR': 'Fase de Ação' },
  combat: { en: 'Combat (Attacking)', 'pt-BR': 'Combate (Atacando)' },
  end_triggers: { en: 'End Phase · 1. Triggers', 'pt-BR': 'Fase Final · 1. Gatilhos' },
  end_discard: { en: 'End Phase · 2. Hand Limit (10)', 'pt-BR': 'Fase Final · 2. Limite de Mão (10)' },
  end_room: { en: 'End Phase · 3. Room Choice', 'pt-BR': 'Fase Final · 3. Escolha da Sala' },
  end_heal: { en: 'End Phase · 4. Heal & Pass', 'pt-BR': 'Fase Final · 4. Curar e Passar' },
};

export interface CodexEntry {
  id: string;
  category: 'core' | 'stack' | 'combat' | 'keywords' | 'edge_cases' | 'modes';
  title: BiText;
  summary: BiText;
  details: BiText;
}

export const CODEX_CATEGORIES: { id: CodexEntry['category'] | 'all'; label: BiText }[] = [
  { id: 'all', label: { en: 'All Rules', 'pt-BR': 'Todas as Regras' } },
  { id: 'core', label: { en: 'Setup & Zones', 'pt-BR': 'Setup & Zonas' } },
  { id: 'stack', label: { en: 'Stack, Priority & Dice', 'pt-BR': 'Pilha, Prioridade & Dados' } },
  { id: 'combat', label: { en: 'Combat & Death', 'pt-BR': 'Combate & Morte' } },
  { id: 'keywords', label: { en: 'Keywords & Triggers', 'pt-BR': 'Keywords & Gatilhos' } },
  { id: 'edge_cases', label: { en: 'Advanced Edge Cases', 'pt-BR': 'Casos Avançados' } },
  { id: 'modes', label: { en: 'Solitaire, Co-op & Decks', 'pt-BR': 'Solo, Co-op & Decks' } },
];

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: 'setup_rules',
    category: 'core',
    title: { en: 'Official Setup & Starting State', 'pt-BR': 'Setup Oficial e Estado Inicial' },
    summary: {
      en: '3¢, 3 Loot, Character starts DEACTIVATED, Eternal Starting Item starts CHARGED.',
      'pt-BR': '3¢, 3 Loot, Personagem começa DESATIVADO, Item Inicial Eterno começa CARREGADO.',
    },
    details: {
      en: 'Each player starts with 3¢ and 3 loot cards. Place 2 Shop Treasures, 2 Monsters (skip Events/Curses to bottom of Monster Deck), 1 Room (Requiem), and 3 Bonus Souls outside the game. Crucial: Characters begin DEACTIVATED so players cannot play a 2nd loot card before their first Start Phase Recharge! Starting Items begin CHARGED. Cain always goes first if in play.',
      'pt-BR': 'Cada jogador começa com 3¢ e 3 cartas de loot. Revele 2 Tesouros na Loja, 2 Monstros (coloque Eventos/Maldições no fundo do Deck de Monstros), 1 Sala (Requiem) e 3 Almas Bônus fora do jogo. Crucial: Personagens começam DESATIVADOS para ninguém jogar um 2º loot antes da 1ª Recarga! Itens Iniciais começam CARREGADOS. Cain sempre joga primeiro se estiver em jogo.',
    },
  },
  {
    id: 'game_zones',
    category: 'core',
    title: { en: 'Game Zones (Public vs Hidden vs Covered)', 'pt-BR': 'Zonas de Jogo (Públicas, Ocultas e Cobertas)' },
    summary: {
      en: 'In Play, Covered in a Slot, Hand (hidden), Decks, Discards, Stack, Souls, Outside the Game.',
      'pt-BR': 'Em Jogo, Coberto em Espaço, Mão (oculta), Decks, Descartes, Pilha, Almas, Fora do Jogo.',
    },
    details: {
      en: 'Only the TOPMOST card in a Monster Slot is "In Play" — cards beneath it are "Covered in a Slot" (their abilities do not work, they cannot be targeted, and they keep no counters/damage, though they remain face-up public info). Hands and face-down Decks are hidden zones. Discards and Souls are public. Bonus Souls wait "Outside the Game" until earned.',
      'pt-BR': 'Apenas a carta no TOPO de um Espaço de Monstro está "Em Jogo" — cartas abaixo ficam "Cobertas em um Espaço" (habilidades não funcionam, não podem ser alvo e não mantêm dano/marcadores, mas são públicas). Mãos e Decks virados para baixo são ocultos. Descartes e Almas são públicos. Almas Bônus ficam "Fora do Jogo" até serem conquistadas.',
    },
  },
  {
    id: 'stack_priority',
    category: 'stack',
    title: { en: 'The Stack (LIFO) & Priority', 'pt-BR': 'A Pilha (LIFO) e Prioridade' },
    summary: {
      en: 'Last In, First Out. Top object resolves only after ALL players pass priority in turn order.',
      'pt-BR': 'Último a Entrar, Primeiro a Sair. O topo só resolve quando TODOS passarem prioridade em ordem de turno.',
    },
    details: {
      en: 'Almost everything uses the Stack: Loot plays, ↷ and $ abilities, triggered abilities, dice rolls, combat damage, deaths, and attack/purchase declarations. Things that NEVER use the stack: Static/Continuous abilities, Replacement effects (like Soul Heart prevention or Counterfeit Penny +1¢), Payment of costs, State-based checks (death/win), and Bartering. Active player gets priority first; after an object resolves, priority resets to the active player before the next item on the stack resolves!',
      'pt-BR': 'Quase tudo usa a Pilha: jogadas de Loot, habilidades ↷ e $, habilidades engatilhadas, rolagens de dado, dano de combate, mortes e declarações de ataque/compra. O que NUNCA usa a pilha: Habilidades Estáticas/Contínuas, Efeitos de Substituição (como prevenção do Coração de Alma ou +1¢ da Moeda Falsificada), Pagamento de custos, Checagens de Estado (morte/vitória) e Barganha. O jogador ativo recebe prioridade primeiro; após resolver um objeto, a prioridade volta ao jogador ativo antes do próximo item resolver!',
    },
  },
  {
    id: 'five_step_dice',
    category: 'stack',
    title: { en: '5-Step Dice Roll & 1–6 Clamping', 'pt-BR': 'Rolagem de Dado em 5 Passos & Limite 1–6' },
    summary: {
      en: '1. Put Roll on Stack -> 2. Roll -> 3. Priority (modify/reroll) -> 4. Resolve -> 5. Continuous Modifiers & Triggers.',
      'pt-BR': '1. Colocar na Pilha -> 2. Rolar -> 3. Prioridade (modificar/rerolar) -> 4. Resolver -> 5. Modificadores Contínuos & Gatilhos.',
    },
    details: {
      en: 'A dice roll cannot be lower than 1 or higher than 6 — modifiers clamp at 1 and 6! Temporary +1/-1 modifiers (like Book of Belial) are applied at Step 3, whereas continuous modifiers (like Meat! "+1 to attack rolls") apply at Step 5. Circled number triggers (like The Relic ①) ONLY trigger after Step 5 when the final clamped result resolves! If a roll is rerolled via D6 or Dice Shard, previous one-shot +1/-1 modifiers are wiped.',
      'pt-BR': 'Uma rolagem de dado nunca pode ser menor que 1 nem maior que 6 — modificadores travam em 1 e 6! Modificadores temporários (Livro de Belial) entram no Passo 3, enquanto contínuos (Carne! "+1 em ataques") entram no Passo 5. Gatilhos de número circulado (Relíquia ①) SÓ disparam após o Passo 5 no resultado final! Se o dado for rerolado (O D6 / Fragmento de Dado), modificadores pontuais anteriores são limpos.',
    },
  },
  {
    id: 'fizzling_targeting',
    category: 'stack',
    title: { en: 'Targets vs Choices & Fizzling', 'pt-BR': 'Alvos vs Escolhas & Falha (Fizzle)' },
    summary: {
      en: '"Choose a..." targets are declared on stack; other choices happen on resolution. Missing targets fizzle!',
      'pt-BR': 'Alvos ("Escolha um...") são declarados na pilha; demais escolhas ocorrem na resolução. Alvo inválido faz falhar!',
    },
    details: {
      en: 'When an ability says "Choose a monster/player/item", you declare the target as you put it on the stack. If ALL targets become illegal before resolution (e.g., monster already died from a Bomb, or item left play), the object FIZZLES (does nothing and goes to discard). If it has multiple targets and at least one remains valid, it resolves as much as possible. Non-target choices (like "choose a mode" or "look at top 3") are made during resolution.',
      'pt-BR': 'Quando uma habilidade diz "Escolha um monstro/jogador/item", o alvo é declarado ao entrar na pilha. Se TODOS os alvos ficarem inválidos antes de resolver (ex: monstro já morreu por Bomba ou item saiu de jogo), o objeto FALHA (fizzle) e não faz nada. Se tiver vários alvos e ao menos um seguir válido, resolve o máximo possível. Escolhas que não são alvo são feitas na resolução.',
    },
  },
  {
    id: 'combat_death',
    category: 'combat',
    title: { en: '6-Step Monster Death & 4-Step Player Death', 'pt-BR': 'Morte de Monstro (6 Passos) & Morte de Jogador (4 Passos)' },
    summary: {
      en: 'Active Player ALWAYS gets monster rewards. Player death triggers Penalty -> End Turn (if active) -> Full Heal.',
      'pt-BR': 'Jogador Ativo SEMPRE recebe recompensas de monstros. Morte de jogador aplica Penalidade -> Fim do Turno (se ativo) -> Cura Total.',
    },
    details: {
      en: 'Monster Death (6 steps): 1. Triggered death abilities -> 2. Active player gains Rewards (even if another player dealt the killing blow!) -> 3. Active player gains Soul(s) -> 4. Move monster to discard -> 5. End attack (if attacking it) -> 6. Refill monster slot if uncovered and below max slots. Player Death Penalty: 1. Destroy 1 non-Eternal item -> 2. Discard 1 loot card -> 3. Lose 1¢ -> 4. Deactivate all controlled items & character. Then if active player died, cancel remaining combat and jump to End Phase. At End Phase Step 4, ALL players and monsters heal to full HP!',
      'pt-BR': 'Morte de Monstro (6 passos): 1. Gatilhos de morte -> 2. Jogador ativo ganha Recompensas (mesmo se outro jogador deu o golpe final!) -> 3. Jogador ativo ganha Alma(s) -> 4. Monstro vai ao descarte -> 5. Encerra ataque -> 6. Repõe espaço se vazio e abaixo do limite. Penalidade de Morte de Jogador: 1. Destruir 1 item não-Eterno -> 2. Descartar 1 loot -> 3. Perder 1¢ -> 4. Desativar todos os itens e personagem. Se o jogador ativo morreu, pula para a Fase Final. No Passo 4 da Fase Final, TODOS os jogadores e monstros curam HP máximo!',
    },
  },
  {
    id: 'keywords_extended',
    category: 'keywords',
    title: { en: 'All Extended Keywords (Requiem)', 'pt-BR': 'Todas as Palavras-Chave Estendidas (Requiem)' },
    summary: {
      en: 'Eternal, Trinket, Ambush, Indomitable, Guppy, Curse, Familiar, Team Up, Dig, Roll-.',
      'pt-BR': 'Eterno, Trinket, Emboscada, Indomável, Guppy, Maldição, Familiar, Juntar-se, Escavar, Role-.',
    },
    details: {
      en: '• Eternal: Cannot be destroyed, discarded, stolen, rerolled, or leave play.\n• Trinket: Played as a loot card; resolves into play as a Silver Passive Item.\n• Ambush: Loot card played onto a monster slot; active player MUST attack it.\n• Indomitable: Permanently increases Monster Slots by +1 instead of covering.\n• Guppy: Trait counted toward Soul of Guppy (2+ Guppy items).\n• Curse: Assigned to a chosen player; discarded when that player dies.\n• Familiar: Item with HP/ATK that can be attacked or damaged.\n• Team Up: Monster fights alongside another monster simultaneously.\n• Dig X: Look at top X cards, put any number on bottom, rest on top in any order.',
      'pt-BR': '• Eterno: Não pode ser destruído, descartado, roubado, rerolado ou sair de jogo.\n• Trinket: Jogado como loot; entra em jogo como Item Passivo Prateado.\n• Emboscada (Ambush): Loot jogado num espaço de monstro; jogador ativo DEVE atacá-lo.\n• Indomável: Expande Espaços de Monstro em +1 permanentemente em vez de cobrir.\n• Guppy: Traço contado para a Alma do Guppy (2+ itens Guppy).\n• Maldição: Atribuída a um jogador escolhido; descartada quando ele morre.\n• Familiar: Item com HP/ATQ que pode ser atacado.\n• Team Up: Monstro luta junto com outro monstro simultaneamente.\n• Escavar (Dig X): Olhe as X cartas do topo, coloque quantas quiser no fundo e o resto no topo em qualquer ordem.',
    },
  },
  {
    id: 'replacement_and_then',
    category: 'edge_cases',
    title: { en: 'Replacement Effects, "And" vs "Then", "If You Do"', 'pt-BR': 'Efeitos de Substituição, "E" vs "Então", "Se Fizer Isso"' },
    summary: {
      en: 'Replacement ("would") never uses the stack. "Then" / "If you do" depends on earlier clause.',
      'pt-BR': 'Substituição ("fosse/ao") nunca usa a pilha. "Então" / "Se fizer isso" depende da cláusula anterior.',
    },
    details: {
      en: '• Replacement Effects ("If X would happen, instead Y"): Modify events directly without using the stack. If multiple apply, the affected player chooses the order (each applies at most once per event).\n• "A and B": Try to do both independently.\n• "A, then B": Do A first, then B (even if A partially failed, unless B says "If you do").\n• "If you do": B ONLY happens if A fully succeeded.\n• "Each player": Always happens simultaneously in turn order starting with the active player.\n• Flipping a Die: Turns a roll to its opposite face (7 - x: 1↔6, 2↔5, 3↔4).',
      'pt-BR': '• Efeitos de Substituição ("Se X fosse acontecer, em vez disso Y"): Alteram o evento diretamente sem usar a pilha. Se vários se aplicarem, o jogador afetado escolhe a ordem.\n• "A e B": Tenta fazer ambos independentemente.\n• "A, então B": Faz A primeiro, depois B.\n• "Se fizer isso": B SÓ acontece se A tiver sido completamente realizado.\n• "Cada jogador": Sempre ocorre em ordem de turno começando pelo jogador ativo.\n• Virar um Dado (Flip): Muda para a face oposta (7 - x: 1↔6, 2↔5, 3↔4).',
    },
  },
  {
    id: 'copying_giving_stealing',
    category: 'edge_cases',
    title: { en: 'Copying, Gaining vs Giving, Stealing & Rerolling Items', 'pt-BR': 'Copiar, Ganhar vs Dar, Roubar e Rerolar Itens' },
    summary: {
      en: 'Gaining from deck ≠ Given by player. Rerolling an item destroys it and replaces it with +1 Treasure.',
      'pt-BR': 'Ganhar do deck ≠ Dado por jogador. Rerolar um item destrói ele e o substitui por +1 Tesouro.',
    },
    details: {
      en: '• Gaining vs Giving: Counterfeit Penny triggers when you GAIN ¢ (from bank/loot/rewards), NOT when a player gives you ¢ via Barter or steals.\n• Stealing & Swapping: Takes control directly without destroying; Eternal items cannot be stolen or swapped.\n• Rerolling an Item: Destroy the item, then its controller gains +1 Treasure from the Treasure Deck (fails on Eternal items).\n• Copying: Copying a Loot Card on the stack copies its text and lets you pick new targets; copying an Item in play copies its printed text (not counters or damage).\n• Attacking Other Players / Voting / Note: Only allowed if a card explicitly instructs you to.',
      'pt-BR': '• Ganhar vs Dar: Moeda Falsificada ativa ao GANHAR ¢ (do banco/loot/recompensa), NÃO quando outro jogador dá ¢ via Barganha.\n• Roubar e Trocar: Muda o controle diretamente sem destruir; itens Eternos não podem ser roubados ou trocados.\n• Rerolar um Item: Destrói o item e o controlador ganha +1 Tesouro do deck (não funciona em itens Eternos).\n• Copiar: Copiar um Loot na pilha permite escolher novos alvos; copiar um Item copia o texto impresso (não marcadores ou dano).\n• Atacar Jogadores / Votação / Anotar: Só ocorrem quando uma carta instrui explicitamente.',
    },
  },
  {
    id: 'modes_ratios',
    category: 'modes',
    title: { en: 'Solitaire, Co-op (D8 Timer), Challenges & 100-Card Deck Ratios', 'pt-BR': 'Solo, Co-op (D8), Desafios e Proporções de Deck (100 Cartas)' },
    summary: {
      en: 'Co-op uses an 8-turn D8 countdown (8 Souls to win). Official 100-card deck ratios keep games balanced.',
      'pt-BR': 'Co-op usa contador D8 de 8 rodadas (8 Almas para vencer). Proporções oficiais de 100 cartas equilibram o jogo.',
    },
    details: {
      en: '• Solitaire / Co-op Mode: Play with 2 characters (Solo) or 2+ players (Co-op) sharing an 8-turn D8 countdown timer! Gain 4 Souls (Solo) or 4 Souls per player before the D8 hits 0. Defeating a Boss adds +1 to the D8; player death subtracts -1.\n• Challenges: Special Boss decks with Boss Armor, Minion Slots, and custom win rules.\n• 2-Player Mini-Draft: Draft 3 Characters & pick 1; optionally draft starting Treasures.\n• Official 100-Card Deck Ratios:\n  - Loot: 39 Coins, 12 Trinkets, 11 Bombs/Damage, 10 Pills/Butter/Dice, 10 Hearts/Batteries, 18 Misc.\n  - Monster: 30 Basic, 25 Bosses, 15 Cursed/Holy, 15 Good Events, 10 Bad Events, 5 Curses.\n  - Treasure: 40 Passive, 45 Active (↷), 15 Paid ($).',
      'pt-BR': '• Modo Solo / Co-op: Jogue com 2 personagens (Solo) ou 2+ jogadores (Co-op) compartilhando um contador D8 de 8 rodadas! Vença conquistando 4 Almas antes do D8 zerar. Matar um Chefe dá +1 no D8; morte de jogador tira -1.\n• Desafios (Challenges): Decks especiais de Chefes com Armadura de Chefe e Espaços de Lacaios.\n• Mini-Draft (2 Jogadores): Revele 3 Personagens e escolha 1.\n• Proporções Oficiais de Deck (100 Cartas):\n  - Loot: 39 Moedas, 12 Trinkets, 11 Bombas/Dano, 10 Pílulas/Feijão/Dados, 10 Corações/Baterias, 18 Diversos.\n  - Monstros: 30 Básicos, 25 Chefes, 15 Amaldiçoados/Sagrados, 15 Eventos Bons, 10 Eventos Ruins, 5 Maldições.\n  - Tesouros: 40 Passivos, 45 Ativos (↷), 15 Pagos ($).',
    },
  },
];
