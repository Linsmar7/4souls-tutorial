import { BoardState, CardInstance, GameLogEntry, TutorialActionType } from '../types/game';
import { getCard } from '../data/cards';
import { CHAPTERS } from '../data/chapters';
import { sfx } from '../utils/sound';

let uidSeq = 1000;
function nextUid(prefix: string): string {
  uidSeq += 1;
  return `${prefix}_${uidSeq}`;
}

function addLog(board: BoardState, tone: GameLogEntry['tone'], en: string, ptBR: string) {
  board.logs = [
    { id: nextUid('log'), tone, text: { en, 'pt-BR': ptBR } },
    ...board.logs.slice(0, 29),
  ];
}

export function countSouls(souls: CardInstance[]): number {
  return souls.reduce((acc, s) => acc + (getCard(s.cardId).souls ?? 1), 0);
}

export interface ActionPayload {
  type: TutorialActionType;
  cardId?: string;
  slotIndex?: number;
}

export interface StepExecutionResult {
  board: BoardState;
  stepCompleted: boolean;
  inspectCardId?: string;
}

/**
 * Executes a validated tutorial step deterministically on a deep clone of BoardState
 * so every Extended Rulebook lesson plays out authentically on the tabletop.
 */
export function executeTutorialStep(
  prevBoard: BoardState,
  chapterId: string,
  stepIndex: number,
  action: ActionPayload
): StepExecutionResult {
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  if (!chapter) return { board: prevBoard, stepCompleted: false };
  const step = chapter.steps[stepIndex];
  if (!step) return { board: prevBoard, stepCompleted: false };

  // Validate expected action
  if (action.type !== step.expectedAction) {
    return { board: prevBoard, stepCompleted: false };
  }
  if (step.expectedCardId && action.cardId && action.cardId !== step.expectedCardId) {
    return { board: prevBoard, stepCompleted: false };
  }
  if (typeof step.expectedSlot === 'number' && typeof action.slotIndex === 'number' && action.slotIndex !== step.expectedSlot) {
    return { board: prevBoard, stepCompleted: false };
  }

  const board: BoardState = JSON.parse(JSON.stringify(prevBoard));

  switch (step.id) {
    // ============ CH 1: SETUP & ANATOMY ============
    case 'c1_s1':
      sfx.cardPlay();
      addLog(board, 'rule', 'Inspected Isaac: starts DEACTIVATED (↷) on Turn 1.', 'Inspecionou Isaac: começa DESATIVADO (↷) no Turno 1.');
      return { board, stepCompleted: true, inspectCardId: 'isaac' };
    case 'c1_s2':
      sfx.cardPlay();
      addLog(board, 'rule', 'Inspected The D6: Gold Active (↷) + Eternal (∞) starting item.', 'Inspecionou O D6: Item inicial Dourado Ativo (↷) + Eterno (∞).');
      return { board, stepCompleted: true, inspectCardId: 'the_d6' };
    case 'c1_s3':
      sfx.stepDone();
      addLog(board, 'rule', 'Inspected Gaper: 2 HP, 4+ Evasion, 1 ATK, Reward 3¢.', 'Inspecionou Gaper: 2 HP, Esquiva 4+, 1 ATQ, Recompensa 3¢.');
      return { board, stepCompleted: true, inspectCardId: 'gaper' };

    // ============ CH 2: TURN STRUCTURE & SHOP ============
    case 'c2_s1':
      sfx.tap();
      board.player.character.tapped = false;
      board.player.items.forEach((i) => (i.tapped = false));
      board.phase = 'start_loot';
      addLog(board, 'action', 'Start Phase Step 1: Recharged Isaac and all controlled items!', 'Fase Inicial Passo 1: Isaac e todos os itens foram recarregados!');
      return { board, stepCompleted: true };
    case 'c2_s2':
      sfx.cardPlay();
      board.lootDeckCount -= 1;
      board.player.hand.push({ uid: nextUid('h'), cardId: 'bomb', tapped: false, damage: 0, counters: 0 });
      board.phase = 'action';
      addLog(board, 'action', 'Start Phase Step 3: Looted 1 card (Bomb!). Action Phase begins!', 'Fase Inicial Passo 3: Comprou 1 loot (Bomba!). Fase de Ação começa!');
      return { board, stepCompleted: true };
    case 'c2_s3': {
      sfx.coin();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'cents_4');
      if (idx >= 0) {
        const [removed] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(removed);
      }
      board.player.lootPlaysLeft = 0;
      board.player.coins += 4;
      addLog(board, 'action', 'Played 4 Cents! (Free Loot Play) → +4¢ (now 7¢).', 'Jogou 4 centavos! (Loot Grátis) → +4¢ (agora 7¢).');
      return { board, stepCompleted: true };
    }
    case 'c2_s4':
      sfx.tap();
      board.player.character.tapped = true;
      board.player.lootPlaysLeft += 1;
      addLog(board, 'action', 'Deactivated Isaac (↷) → +1 additional Loot Play this turn!', 'Desativou Isaac (↷) → +1 Jogada de Loot adicional neste turno!');
      return { board, stepCompleted: true };
    case 'c2_s5': {
      sfx.coin();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'cents_3');
      if (idx >= 0) {
        const [removed] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(removed);
      }
      board.player.lootPlaysLeft = 0;
      board.player.coins += 3;
      addLog(board, 'action', 'Played 3 Cents! → +3¢ (now 10¢ — enough to buy from Shop!).', 'Jogou 3 centavos! → +3¢ (agora 10¢ — suficiente para a Loja!).');
      return { board, stepCompleted: true };
    }
    case 'c2_s6': {
      sfx.stepDone();
      const bought = board.shopSlots[0];
      if (bought) {
        board.player.coins -= 10;
        board.player.purchasesLeft = 0;
        board.player.items.push(bought);
        board.treasureDeckCount -= 1;
        board.shopSlots[0] = { uid: nextUid('shop'), cardId: 'spoon_bender', tapped: false, damage: 0, counters: 0 };
      }
      addLog(board, 'action', 'Purchased Meat! for 10¢! Shop slot immediately refilled with Spoon Bender.', 'Comprou Carne! por 10¢! A Loja foi reposta na hora com Entortador de Colher.');
      return { board, stepCompleted: true };
    }

    // ============ CH 3: COMBAT & 5-STEP DICE ============
    case 'c3_s1':
      sfx.cardPlay();
      board.phase = 'combat';
      board.combatTargetSlot = 0;
      board.player.attacksLeft = 0;
      addLog(board, 'combat', 'Declared Attack on Gaper (2 HP, 4+ Evasion)! Committed until death.', 'Declarou Ataque ao Gaper (2 HP, Esquiva 4+)! Combate até a morte.');
      return { board, stepCompleted: true };
    case 'c3_s2':
      sfx.dice();
      board.stack.push({
        id: nextUid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs Gaper', 'pt-BR': 'Rolagem de Ataque vs Gaper' },
        description: {
          en: 'Rolled 2 (with Meat! +1 = 3, still misses 4+ Evasion!). Priority at Step 3 — respond now!',
          'pt-BR': 'Rolou 2 (com Carne! +1 = 3, ainda erra Esquiva 4+!). Prioridade no Passo 3 — responda agora!',
        },
        diceValue: 2,
        diceBaseValue: 2,
        diceStep: 3,
        diceTargetEvasion: 4,
      });
      addLog(board, 'stack', 'Rolled 2 on Attack D6 (Step 3 Priority). Respond with The D6!', 'Rolou 2 no D6 de Ataque (Prioridade Passo 3). Responda com O D6!');
      return { board, stepCompleted: true };
    case 'c3_s3':
      sfx.tap();
      board.player.items[0].tapped = true;
      board.stack.push({
        id: nextUid('stk'),
        kind: 'ability',
        controller: 'player',
        sourceCardId: 'the_d6',
        title: { en: 'The D6 (↷): Reroll Attack Dice', 'pt-BR': 'O D6 (↷): Rerolar Dado de Ataque' },
        description: {
          en: 'Targets the Attack Roll below on the stack. Resolves FIRST (LIFO)!',
          'pt-BR': 'Dá alvo na Rolagem de Ataque abaixo na pilha. Resolve PRIMEIRO (LIFO)!',
        },
      });
      addLog(board, 'stack', 'Activated The D6 (↷) on top of the Stack!', 'Ativou O D6 (↷) no topo da Pilha!');
      return { board, stepCompleted: true };
    case 'c3_s4': {
      sfx.hit();
      board.stack = [];
      const gaper = board.monsterSlots[0].cards[board.monsterSlots[0].cards.length - 1];
      if (gaper) gaper.damage += 1;
      addLog(
        board,
        'combat',
        'The D6 rerolled 2 → 3! At Step 5, Meat! (+1) made it 4 (HIT!). Gaper takes 1 damage (1 HP left).',
        'O D6 rerolou 2 → 3! No Passo 5, Carne! (+1) somou para 4 (ACERTO!). Gaper sofre 1 de dano (1 HP restante).'
      );
      return { board, stepCompleted: true };
    }
    case 'c3_s5':
      sfx.dice();
      board.stack.push({
        id: nextUid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs Gaper (Clamped!)', 'pt-BR': 'Rolagem de Ataque vs Gaper (Travado em 6!)' },
        description: {
          en: 'Rolled 6 + Meat! (+1) = 7 → CLAMPED to 6 (max roll is always 6)! Lethal HIT!',
          'pt-BR': 'Rolou 6 + Carne! (+1) = 7 → TRAVADO em 6 (máximo é sempre 6)! ACERTO letal!',
        },
        diceValue: 6,
        diceBaseValue: 6,
        diceModifier: 1,
        diceStep: 5,
        diceTargetEvasion: 4,
      });
      addLog(board, 'stack', 'Rolled 6 (+1 clamped to 6)! Pass priority to finish Gaper.', 'Rolou 6 (+1 travado em 6)! Passe prioridade para finalizar o Gaper.');
      return { board, stepCompleted: true };
    case 'c3_s6': {
      sfx.stepDone();
      board.stack = [];
      const deadGaper = board.monsterSlots[0].cards.pop();
      if (deadGaper) board.monsterDiscard.push(deadGaper);
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards.push({ uid: nextUid('mon'), cardId: 'big_spider', tapped: false, damage: 0, counters: 0 });
      board.player.coins += 3;
      board.monsterKilledThisTurn = true;
      board.phase = 'action';
      board.combatTargetSlot = null;
      addLog(board, 'combat', 'Gaper died! You gained 3¢ and Slot 1 refilled with Big Spider.', 'Gaper morreu! Você ganhou 3¢ e o Espaço 1 foi reposto com Aranha Grande.');
      return { board, stepCompleted: true };
    }

    // ============ CH 4: STACK LIFO & CANCELING ============
    case 'c4_s1':
      sfx.dice();
      board.stack.push({
        id: nextUid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Attack Roll vs Monstro', 'pt-BR': 'Rolagem de Ataque vs Monstro' },
        description: {
          en: 'Rolled 4 (meets Monstro’s 4+ Evasion for the killing blow!).',
          'pt-BR': 'Rolou 4 (atinge Esquiva 4+ do Monstro para o golpe final!).',
        },
        diceValue: 4,
        diceBaseValue: 4,
        diceStep: 3,
        diceTargetEvasion: 4,
      });
      // Rival Judas immediately responds with Book of Belial!
      board.rival.items[0].tapped = true;
      board.stack.push({
        id: nextUid('stk'),
        kind: 'ability',
        controller: 'rival',
        sourceCardId: 'book_of_belial',
        title: { en: 'Judas: Book of Belial (↷) -1', 'pt-BR': 'Judas: Livro de Belial (↷) -1' },
        description: {
          en: 'Subtracts 1 from your Attack Roll (turning 4 into a 3 MISS!). Priority returns to YOU!',
          'pt-BR': 'Subtrai 1 da sua Rolagem (virando 4 em 3 ERRO!). Prioridade volta para VOCÊ!',
        },
      });
      board.priorityHolder = 'player';
      addLog(board, 'danger', 'You rolled 4 — Judas responded with Book of Belial (-1) on TOP of the Stack!', 'Você rolou 4 — Judas respondeu com Livro de Belial (-1) no TOPO da Pilha!');
      return { board, stepCompleted: true };
    case 'c4_s2':
      sfx.tap();
      board.player.character.tapped = true;
      board.player.lootPlaysLeft += 1;
      addLog(board, 'action', 'Tapped Isaac (↷) to unlock a Loot Play on the Stack!', 'Desativou Isaac (↷) para liberar 1 Jogada de Loot na Pilha!');
      return { board, stepCompleted: true };
    case 'c4_s3': {
      sfx.cardPlay();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'butter_bean');
      if (idx >= 0) {
        const [bb] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(bb);
      }
      board.player.lootPlaysLeft = 0;
      board.stack.push({
        id: nextUid('stk'),
        kind: 'loot',
        controller: 'player',
        sourceCardId: 'butter_bean',
        title: { en: 'Butter Bean! → Cancel Book of Belial', 'pt-BR': 'Feijão Branco! → Cancelar Livro de Belial' },
        description: {
          en: 'Placed on the VERY TOP (LIFO)! Resolves before Book of Belial can subtract 1.',
          'pt-BR': 'Colocado no TOPO absoluto (LIFO)! Resolve antes do Livro de Belial subtrair 1.',
        },
      });
      addLog(board, 'stack', 'Played Butter Bean! on top of Book of Belial!', 'Jogou Feijão Branco! no topo acima do Livro de Belial!');
      return { board, stepCompleted: true };
    }
    case 'c4_s4':
      sfx.cancel();
      // Butter Bean resolves and cancels Book of Belial!
      board.stack.pop(); // remove Butter Bean
      board.stack.pop(); // remove canceled Book of Belial
      addLog(
        board,
        'stack',
        'Butter Bean! resolved FIRST and CANCELED Book of Belial! Priority resets for your 4 Attack Roll.',
        'Feijão Branco! resolveu PRIMEIRO e CANCELOU Livro de Belial! Prioridade reinicia para sua rolagem 4.'
      );
      return { board, stepCompleted: true };
    case 'c4_s5': {
      sfx.soul();
      board.stack = [];
      const monstro = board.monsterSlots[0].cards.pop();
      if (monstro) {
        monstro.damage = 0;
        board.player.souls.push(monstro);
      }
      board.player.coins += 6;
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards.push({ uid: nextUid('mon'), cardId: 'gaper', tapped: false, damage: 0, counters: 0 });
      board.monsterKilledThisTurn = true;
      board.phase = 'action';
      board.combatTargetSlot = null;
      addLog(board, 'soul', 'Monstro defeated! Gained 6¢ and claimed Boss Soul #1!', 'Monstro derrotado! Ganhou 6¢ e conquistou a Alma de Chefe #1!');
      return { board, stepCompleted: true };
    }

    // ============ CH 5: COMBAT TRICKS, BOMBS & FIZZLING ============
    case 'c5_s1':
      sfx.dice();
      board.stack.push({
        id: nextUid('stk'),
        kind: 'dice_roll',
        controller: 'player',
        title: { en: 'Fatal Miss vs Duke of Flies (1 HP!)', 'pt-BR': 'Erro Fatal vs Duque das Moscas (1 HP!)' },
        description: {
          en: 'Rolled 1 (Misses 3+ Evasion)! If this resolves, Duke deals 1 lethal damage to you!',
          'pt-BR': 'Rolou 1 (Erra Esquiva 3+)! Se isso resolver, o Duque causa 1 de dano letal em você!',
        },
        diceValue: 1,
        diceBaseValue: 1,
        diceStep: 3,
        diceTargetEvasion: 3,
      });
      addLog(board, 'danger', 'Rolled a fatal 1! Respond with Bomb! BEFORE it resolves!', 'Rolou um 1 fatal! Responda com Bomba! ANTES de resolver!');
      return { board, stepCompleted: true };
    case 'c5_s2': {
      sfx.cardPlay();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'bomb');
      if (idx >= 0) {
        const [card] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(card);
      }
      board.player.lootPlaysLeft = 0;
      board.stack.push({
        id: nextUid('stk'),
        kind: 'damage',
        controller: 'player',
        sourceCardId: 'bomb',
        title: { en: 'Bomb! → 1 Damage to Duke of Flies', 'pt-BR': 'Bomba! → 1 de Dano no Duque das Moscas' },
        description: {
          en: 'Resolves FIRST on top of the Stack! Killing Duke ends combat and fizzles the fatal miss!',
          'pt-BR': 'Resolve PRIMEIRO no topo da Pilha! Matar o Duque encerra o combate e faz o erro falhar!',
        },
      });
      addLog(board, 'stack', 'Stacked Bomb! targeting Duke of Flies above your fatal miss!', 'Empilhou Bomba! no Duque das Moscas acima do seu erro fatal!');
      return { board, stepCompleted: true };
    }
    case 'c5_s3': {
      sfx.soul();
      board.stack = [];
      const duke = board.monsterSlots[0].cards.pop();
      if (duke) {
        duke.damage = 0;
        board.player.souls.push(duke);
      }
      board.monsterDeckCount -= 1;
      board.monsterSlots[0].cards.push({ uid: nextUid('mon'), cardId: 'gaper', tapped: false, damage: 0, counters: 0 });
      board.lootDeckCount -= 2;
      board.player.hand.push({ uid: nextUid('h'), cardId: 'cents_3', tapped: false, damage: 0, counters: 0 });
      board.phase = 'action';
      board.combatTargetSlot = null;
      board.monsterKilledThisTurn = true;
      addLog(
        board,
        'soul',
        'Bomb! killed Duke of Flies! The fatal miss FIZZLED harmlessly — you survived at 1 HP and claimed Soul #2!',
        'Bomba! matou O Duque das Moscas! O erro fatal FALHOU sem te ferir — você sobreviveu com 1 HP e ganhou a Alma #2!'
      );
      return { board, stepCompleted: true };
    }
    case 'c5_s4':
      sfx.tap();
      board.player.character.tapped = true;
      board.player.lootPlaysLeft += 1;
      addLog(board, 'action', 'Tapped Isaac (↷) for +1 Loot Play.', 'Desativou Isaac (↷) para +1 Jogada de Loot.');
      return { board, stepCompleted: true };
    case 'c5_s5': {
      sfx.stepDone();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'lil_battery');
      if (idx >= 0) {
        const [card] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(card);
      }
      board.player.lootPlaysLeft = 0;
      board.player.items[0].tapped = false;
      addLog(board, 'action', 'Lil Battery resolved and recharged The D6!', 'Bateria pequena resolveu e recarregou O D6!');
      return { board, stepCompleted: true };
    }

    // ============ CH 6: DEATH, ETERNAL & PREVENTION ============
    case 'c6_s1':
      sfx.hit();
      board.monsterDeckCount -= 1;
      board.monsterDiscard.push({ uid: nextUid('ev'), cardId: 'troll_bombs', tapped: false, damage: 0, counters: 0 });
      board.stack.push({
        id: nextUid('stk'),
        kind: 'event',
        controller: 'game',
        sourceCardId: 'troll_bombs',
        title: { en: 'Event: Troll Bombs! (2 Damage)', 'pt-BR': 'Evento: Bombas Troll! (2 de Dano)' },
        description: {
          en: 'Deals 2 damage to active player! Events go straight to Monster Discard.',
          'pt-BR': 'Causa 2 de dano ao jogador ativo! Eventos vão direto ao Descarte de Monstros.',
        },
        damageAmount: 2,
      });
      addLog(board, 'danger', 'Revealed Event: Troll Bombs! (2 damage on the Stack).', 'Revelou Evento: Bombas Troll! (2 de dano na Pilha).');
      return { board, stepCompleted: true };
    case 'c6_s2': {
      sfx.cardPlay();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'soul_heart');
      if (idx >= 0) {
        const [card] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(card);
      }
      board.player.lootPlaysLeft = 0;
      board.stack.push({
        id: nextUid('stk'),
        kind: 'loot',
        controller: 'player',
        sourceCardId: 'soul_heart',
        title: { en: 'Soul Heart: Prevent Next 1 Damage', 'pt-BR': 'Coração de Alma: Prevenir Próximo 1 Dano' },
        description: {
          en: 'Creates a Replacement Effect reducing Troll Bombs from 2 damage → 1 damage.',
          'pt-BR': 'Cria um Efeito de Substituição reduzindo Bombas Troll de 2 → 1 de dano.',
        },
      });
      addLog(board, 'stack', 'Played Soul Heart on top of Troll Bombs!', 'Jogou Coração de Alma acima de Bombas Troll!');
      return { board, stepCompleted: true };
    }
    case 'c6_s3':
      sfx.death();
      board.stack = [];
      board.player.hp = 0;
      board.player.deadThisTurn = true;
      addLog(
        board,
        'danger',
        'Soul Heart prevented 1 damage (2 → 1), leaving 1 lethal damage! You hit 0 HP — pay the 4-Step Death Penalty!',
        'Coração de Alma preveniu 1 de dano (2 → 1), restando 1 de dano letal! Você chegou a 0 HP — pague a Penalidade de Morte!'
      );
      return { board, stepCompleted: true };
    case 'c6_s4': {
      sfx.stepDone();
      // Step 1: Destroy Mr. Boom (The D6 is Eternal!)
      const boomIdx = board.player.items.findIndex((i) => i.cardId === 'mr_boom');
      if (boomIdx >= 0) {
        const [destroyed] = board.player.items.splice(boomIdx, 1);
        board.treasureDiscard.push(destroyed);
      }
      // Step 2: Discard 1 loot
      const discardedLoot = board.player.hand.pop();
      if (discardedLoot) board.lootDiscard.push(discardedLoot);
      // Step 3: Lose 1¢
      board.player.coins = Math.max(0, board.player.coins - 1);
      // Step 4: Deactivate everything
      board.player.character.tapped = true;
      board.player.items.forEach((i) => (i.tapped = true));
      // Active player death -> jump to End Phase Step 4: Full Heal!
      board.phase = 'end_heal';
      board.player.hp = board.player.maxHp;
      board.monsterSlots.forEach((slot) => slot.cards.forEach((c) => (c.damage = 0)));
      addLog(
        board,
        'rule',
        'Death Penalty paid (Mr. Boom destroyed, The D6 protected by Eternal, -1 loot, -1¢, all tapped). End Phase Step 4: ALL players & monsters healed to full HP!',
        'Penalidade paga (Sr. Boom destruído, O D6 protegido por Eterno, -1 loot, -1¢, tudo desativado). Fim do Turno Passo 4: TODOS os jogadores e monstros curaram HP total!'
      );
      return { board, stepCompleted: true };
    }

    // ============ CH 7: TRINKETS, PAID ($), COUNTERS & TRIGGERS ============
    case 'c7_s1': {
      sfx.cardPlay();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'counterfeit_penny');
      if (idx >= 0) {
        const [trinket] = board.player.hand.splice(idx, 1);
        board.player.items.push(trinket);
      }
      board.player.lootPlaysLeft = 0;
      addLog(board, 'action', 'Counterfeit Penny entered play as a Silver Passive Item!', 'Moeda falsificada entrou em jogo como um Item Passivo Prateado!');
      return { board, stepCompleted: true };
    }
    case 'c7_s2':
      sfx.tap();
      board.player.character.tapped = true;
      board.player.lootPlaysLeft += 1;
      addLog(board, 'action', 'Tapped Isaac (↷) for +1 Loot Play.', 'Desativou Isaac (↷) para +1 Jogada de Loot.');
      return { board, stepCompleted: true };
    case 'c7_s3': {
      sfx.coin();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'cents_3');
      if (idx >= 0) {
        const [c3] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(c3);
      }
      board.player.lootPlaysLeft = 0;
      board.player.coins += 4; // 3 + 1 replacement effect!
      addLog(board, 'rule', '3 Cents! replaced with +4¢ via Counterfeit Penny (no stack used for replacement)!', '3 centavos! substituído por +4¢ pela Moeda Falsificada (sem usar a pilha)!');
      return { board, stepCompleted: true };
    }
    case 'c7_s4': {
      sfx.tap();
      const bpack = board.player.items.find((i) => i.cardId === 'battery_pack');
      if (bpack) bpack.counters = 0;
      board.player.items.forEach((i) => (i.tapped = false));
      addLog(
        board,
        'action',
        'Activated Paid ($) ability on tapped Battery Pack (-2 counters) → ALL your items recharged!',
        'Ativou habilidade Paga ($) no Pacote de Baterias desativado (-2 marcadores) → TODOS os itens recarregados!'
      );
      return { board, stepCompleted: true };
    }
    case 'c7_s5':
      sfx.stepDone();
      board.lootDeckCount -= 1;
      board.player.hand.push({ uid: nextUid('h'), cardId: 'cents_5', tapped: false, damage: 0, counters: 0 });
      addLog(
        board,
        'rule',
        'Rolled ①! At Step 5 resolution, The Relic’s circled ① triggered → Looted 1 card (5 Cents!)!',
        'Rolou ①! Na resolução do Passo 5, o ① circulado da Relíquia disparou → Comprou 1 loot (5 centavos!)!'
      );
      return { board, stepCompleted: true };

    // ============ CH 8: MONSTER DECK, COVERED, CURSES, INDOMITABLE, AMBUSH ============
    case 'c8_s1':
      sfx.cardPlay();
      board.monsterDeckCount -= 1;
      addLog(board, 'action', 'Revealed Fly from Monster Deck! Choose Monster Slot 1 to cover Big Spider.', 'Revelou Mosca do Deck de Monstros! Escolha o Espaço 1 para cobrir a Aranha Grande.');
      return { board, stepCompleted: true };
    case 'c8_s2':
      sfx.cardPlay();
      board.monsterSlots[0].cards.push({ uid: nextUid('mon'), cardId: 'fly', tapped: false, damage: 0, counters: 0 });
      addLog(
        board,
        'rule',
        'Fly placed on top of Slot 1! Big Spider is now in the "Covered in a Slot" zone (inactive until Fly leaves). Next card revealed: Curse of Greed!',
        'Mosca colocada no topo do Espaço 1! Aranha Grande agora está na zona "Coberto em um Espaço" (inativa até a Mosca sair). Próxima revelada: Maldição da Ganância!'
      );
      return { board, stepCompleted: true };
    case 'c8_s3':
      sfx.cancel();
      board.rival.curses.push({ uid: nextUid('cur'), cardId: 'curse_of_greed', tapped: false, damage: 0, counters: 0 });
      // Also reveal Dogma (Indomitable) to expand Monster Slots to 3!
      board.monsterSlots.push({
        slotIndex: 2,
        indomitableExpanded: true,
        cards: [{ uid: nextUid('mon'), cardId: 'delirium_indomitable', tapped: false, damage: 0, counters: 0 }],
      });
      addLog(
        board,
        'rule',
        'Assigned Curse of Greed to Judas! And Dogma (Indomitable) permanently expanded the board to 3 Monster Slots!',
        'Atribuiu Maldição da Ganância ao Judas! E Dogma (Indomável) expandiu permanentemente a mesa para 3 Espaços de Monstro!'
      );
      return { board, stepCompleted: true };
    case 'c8_s4': {
      sfx.stepDone();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'ambush_fly');
      if (idx >= 0) {
        const [ambush] = board.player.hand.splice(idx, 1);
        board.monsterSlots[1].cards.push(ambush);
      }
      addLog(
        board,
        'combat',
        'Played Dart Fly (Ambush) onto Slot 2! Ambush forces the active player to attack it before ending their turn!',
        'Jogou Mosca Dardo (Emboscada) no Espaço 2! Emboscada obriga o jogador ativo a atacá-la antes de encerrar o turno!'
      );
      return { board, stepCompleted: true };
    }

    // ============ CH 9: ROOMS & BARTERING ============
    case 'c9_s1': {
      sfx.dice();
      const discarded = board.player.hand.shift();
      if (discarded) board.lootDiscard.push(discarded);
      board.treasureDeckCount -= 1;
      board.player.items.push({ uid: nextUid('tr'), cardId: 'spoon_bender', tapped: false, damage: 0, counters: 0 });
      addLog(
        board,
        'action',
        'Activated Room Eternal Chest (discarded 1 loot) → Rolled 5 → Gained +1 Treasure (Spoon Bender)!',
        'Ativou a Sala Baú Eterno (descartou 1 loot) → Rolou 5 → Ganhou +1 Tesouro (Entortador de Colher)!'
      );
      return { board, stepCompleted: true };
    }
    case 'c9_s2':
      sfx.cardPlay();
      board.phase = 'combat';
      board.combatTargetSlot = 0;
      board.activeBarter = {
        id: 'barter_judas',
        from: 'rival',
        askCoins: 3,
        active: true,
        message: {
          en: 'Give me 3¢ right now, and I promise I won’t play Dice Shard to ruin your attack roll!',
          'pt-BR': 'Me dê 3¢ agora e eu prometo que não jogo Fragmento de Dado para estragar sua rolagem!',
        },
        promise: {
          en: 'Non-binding promise: Won’t interfere',
          'pt-BR': 'Promessa não-obrigatória: Não atrapalhar',
        },
      };
      addLog(board, 'info', 'Judas proposed an off-stack Barter deal (3¢ for peace)!', 'Judas propôs uma Barganha fora da pilha (3¢ por paz)!');
      return { board, stepCompleted: true };
    case 'c9_s3': {
      sfx.coin();
      board.activeBarter = null;
      board.player.coins -= 3;
      board.rival.coins += 3;
      // Fly dies smoothly
      const fly = board.monsterSlots[0].cards.pop();
      if (fly) board.monsterDiscard.push(fly);
      board.monsterSlots[0].cards.push({ uid: nextUid('mon'), cardId: 'big_spider', tapped: false, damage: 0, counters: 0 });
      board.player.coins += 1; // Fly reward
      board.monsterKilledThisTurn = true;
      board.phase = 'end_room';
      board.combatTargetSlot = null;
      addLog(
        board,
        'rule',
        'Barter completed off-stack (-3¢ to Judas). Fly defeated (+1¢)! Entering End Phase Step 3: you may discard the Room!',
        'Barganha concluída fora da pilha (-3¢ para Judas). Mosca derrotada (+1¢)! Entrando no Passo 3 da Fase Final: você pode trocar a Sala!'
      );
      return { board, stepCompleted: true };
    }
    case 'c9_s4':
      sfx.stepDone();
      if (board.roomSlot) board.roomDiscard.push(board.roomSlot);
      board.roomDeckCount -= 1;
      board.roomSlot = { uid: nextUid('room'), cardId: 'isaacs_blessing', tapped: false, damage: 0, counters: 0 };
      board.phase = 'end_heal';
      addLog(
        board,
        'action',
        'Discarded Eternal Chest at End Phase Step 3 → Revealed new Room: Isaac’s Blessing!',
        'Descartou Baú Eterno no Passo 3 da Fase Final → Revelou nova Sala: Bênção do Isaac!'
      );
      return { board, stepCompleted: true };

    // ============ CH 10: BONUS SOULS & WINNING WITH 4 SOULS ============
    case 'c10_s1': {
      sfx.cardPlay();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'guppys_hairball');
      if (idx >= 0) {
        const [card] = board.player.hand.splice(idx, 1);
        board.player.items.push(card);
      }
      board.player.lootPlaysLeft = 0;
      addLog(
        board,
        'soul',
        'Guppy’s Hairball entered play (2/2 Guppy items)! Soul of Guppy triggered — click it to claim!',
        'Bola de pelo do guppy entrou em jogo (2/2 itens Guppy)! Alma do Guppy disparou — clique para reivindicar!'
      );
      return { board, stepCompleted: true };
    }
    case 'c10_s2': {
      sfx.soul();
      const bs = board.bonusSouls.find((b) => b.card.cardId === 'soul_of_guppy');
      if (bs) {
        bs.claimedBy = 'player';
        board.player.souls.push(bs.card);
      }
      addLog(board, 'soul', 'Claimed Bonus Soul: Soul of Guppy! (Now at 2/4 Souls)', 'Conquistou Alma Bônus: Alma do Guppy! (Agora com 2/4 Almas)');
      return { board, stepCompleted: true };
    }
    case 'c10_s3':
      sfx.tap();
      board.player.character.tapped = true;
      board.player.lootPlaysLeft += 1;
      addLog(board, 'action', 'Tapped Isaac (↷) for one final Loot Play!', 'Desativou Isaac (↷) para a jogada final de Loot!');
      return { board, stepCompleted: true };
    case 'c10_s4': {
      sfx.soul();
      const idx = board.player.hand.findIndex((c) => c.cardId === 'bomb');
      if (idx >= 0) {
        const [card] = board.player.hand.splice(idx, 1);
        board.lootDiscard.push(card);
      }
      const mheart = board.monsterSlots[0].cards.pop();
      if (mheart) {
        mheart.damage = 0;
        board.player.souls.push(mheart); // Worth 2 Souls!
      }
      board.winner = 'player';
      addLog(
        board,
        'soul',
        'Mom’s Heart defeated (+2 Souls = 4 SOULS)! State-Based Check: YOU WIN THE GAME!',
        'Coração da Mãe derrotado (+2 Almas = 4 ALMAS)! Checagem de Estado: VOCÊ VENCEU A PARTIDA!'
      );
      return { board, stepCompleted: true };
    }

    default:
      return { board, stepCompleted: false };
  }
}
