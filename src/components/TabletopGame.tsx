import React, { useEffect, useState } from 'react';
import { BoardState, CardDef, CardInstance, Lang, TutorialActionType } from '../types/game';
import { CHAPTERS } from '../data/chapters';
import { getCard } from '../data/cards';
import { PHASE_LABELS, t, UI } from '../data/i18n';
import { countSouls, executeTutorialStep } from '../engine/tutorialEngine';
import { FourSoulsCard } from './FourSoulsCard';
import { DeckBackCard, IconCoin, IconHeart, IconSoul, IconSword } from './CardArt';
import { StackOverlay } from './StackOverlay';
import { BarterModal } from './BarterModal';
import { CardInspectorModal } from './CardInspectorModal';
import {
  CheckCircle2,
  Dices,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Swords,
  RefreshCw,
  ScrollText,
  Trophy,
  Skull,
  ArrowRight,
  Trash2,
} from 'lucide-react';

interface TabletopGameProps {
  lang: Lang;
  chapterIndex: number;
  completedChapters: string[];
  onChapterComplete: (chapterId: string) => void;
  onNextChapter: () => void;
  onOpenCodex: () => void;
}

export const TabletopGame: React.FC<TabletopGameProps> = ({
  lang,
  chapterIndex,
  completedChapters,
  onChapterComplete,
  onNextChapter,
  onOpenCodex,
}) => {
  const chapter = CHAPTERS[chapterIndex];
  const [board, setBoard] = useState<BoardState>(() => chapter.createInitialBoard());
  const [stepIndex, setStepIndex] = useState(0);
  const [chapterDone, setChapterDone] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [inspected, setInspected] = useState<{ card: CardDef; instance?: CardInstance } | null>(null);

  useEffect(() => {
    setBoard(chapter.createInitialBoard());
    setStepIndex(0);
    setChapterDone(false);
    setShowHint(false);
    setToast(null);
    setInspected(null);
  }, [chapter]);

  const currentStep = !chapterDone ? chapter.steps[stepIndex] : null;
  const spotlight = currentStep?.spotlightTarget ?? '';

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2400);
  };

  const dispatchAction = (type: TutorialActionType, cardId?: string, slotIndex?: number) => {
    if (chapterDone) return;
    const res = executeTutorialStep(board, chapter.id, stepIndex, { type, cardId, slotIndex });
    if (!res.stepCompleted) {
      triggerToast(t(UI.wrongActionToast, lang));
      return;
    }

    setBoard(res.board);
    setShowHint(false);

    if (res.inspectCardId) {
      setInspected({ card: getCard(res.inspectCardId) });
    }

    if (stepIndex + 1 >= chapter.steps.length) {
      setChapterDone(true);
      onChapterComplete(chapter.id);
    } else {
      setStepIndex(stepIndex + 1);
    }
  };

  const resetChapter = () => {
    setBoard(chapter.createInitialBoard());
    setStepIndex(0);
    setChapterDone(false);
    setShowHint(false);
    setInspected(null);
  };

  const playerSoulTotal = countSouls(board.player.souls);
  const rivalSoulTotal = countSouls(board.rival.souls);
  const isFinalChapterDone = chapterDone && chapterIndex === CHAPTERS.length - 1;

  return (
    <div className="max-w-[1440px] mx-auto px-2.5 sm:px-4 py-3 space-y-3">
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 animate-toast px-4 py-2 rounded-xl bg-[#9c252b] border-2 border-[#1a110d] text-white font-isaac font-bold text-sm shadow-xl">
          {toast}
        </div>
      )}

      <div className="parchment-panel rounded-2xl p-3.5 sm:p-4 text-[#1a110d]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b-2 border-[#1a110d]/25">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-lg bg-[#241711] text-[#ffd24c] font-isaac font-bold text-xs">
              CH {chapter.number}/{CHAPTERS.length}
            </span>
            <h2 className="font-isaac font-bold text-base sm:text-lg leading-tight">
              {t(chapter.title, lang)}
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1">
              {chapter.steps.map((st, idx) => (
                <div
                  key={st.id}
                  className={`h-2.5 rounded-full border border-[#1a110d] transition-all ${
                    chapterDone || idx < stepIndex
                      ? 'w-5 bg-[#4cb858]'
                      : idx === stepIndex
                        ? 'w-7 bg-[#ffd24c]'
                        : 'w-2.5 bg-[#8f7760]/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={resetChapter}
              className="fs-btn bg-[#e6d6c3] text-[#1a110d] px-2.5 py-1 rounded-lg text-xs flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t(UI.resetChapter, lang)}</span>
            </button>
          </div>
        </div>

        {currentStep ? (
          <div className="grid lg:grid-cols-12 gap-3 pt-3 items-start">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#a85c10] shrink-0" />
                <span className="font-isaac font-bold text-sm sm:text-base text-[#4a1e12]">
                  {t(currentStep.title, lang)}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#26170f] leading-relaxed">
                {t(currentStep.instruction, lang)}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {currentStep.expectedAction === 'ASSIGN_CURSE' && (
                  <button
                    type="button"
                    data-tutorial-id="assign-curse-rival"
                    onClick={() => dispatchAction('ASSIGN_CURSE')}
                    className={`fs-btn bg-[#7b3a94] text-white px-4 py-1.5 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 ${
                      spotlight === 'assign-curse-rival' ? 'tutorial-target' : ''
                    }`}
                  >
                    <Skull className="w-4 h-4" />
                    <span>
                      {lang === 'pt-BR'
                        ? 'Atribuir Maldição da Ganância ao Judas'
                        : 'Assign Curse of Greed to Judas'}
                    </span>
                  </button>
                )}

                {currentStep.expectedAction === 'DISCARD_ROOM' && (
                  <button
                    type="button"
                    data-tutorial-id="discard-room-btn"
                    onClick={() => dispatchAction('DISCARD_ROOM')}
                    className={`fs-btn bg-[#c94a38] text-white px-4 py-1.5 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 ${
                      spotlight === 'discard-room-btn' ? 'tutorial-target' : ''
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{t(UI.discardRoomBtn, lang)}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="text-xs font-isaac font-bold text-[#6e3b14] hover:underline flex items-center gap-1"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{t(UI.hintBtn, lang)}</span>
                </button>
              </div>

              {showHint && (
                <div className="rounded-xl bg-[#fff3c4] border-2 border-[#b57a14] px-3 py-2 text-xs font-bold text-[#4a2d08]">
                  💡 {t(currentStep.hint, lang)}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 parchment-card rounded-xl p-3 bg-[#e9d9c4]">
              <div className="text-[10px] font-isaac font-bold uppercase tracking-wider text-[#8c361c] mb-0.5">
                📖 {t(UI.rulebookTipLabel, lang)} — {t(currentStep.extendedRuleTitle, lang)}
              </div>
              <p className="text-xs text-[#2b1c13] leading-relaxed whitespace-pre-line">
                {t(currentStep.extendedRuleBody, lang)}
              </p>
            </div>
          </div>
        ) : (
          <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              {isFinalChapterDone ? (
                <Trophy className="w-9 h-9 text-[#d4961a] shrink-0" />
              ) : (
                <CheckCircle2 className="w-8 h-8 text-[#2d8a3e] shrink-0" />
              )}
              <div>
                <h3 className="font-isaac font-bold text-base sm:text-lg text-[#1c5927]">
                  {isFinalChapterDone ? t(UI.allCompleteTitle, lang) : t(UI.chapterComplete, lang)}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#2e1e14]">
                  {isFinalChapterDone
                    ? t(UI.allCompleteDesc, lang)
                    : lang === 'pt-BR'
                      ? `Você dominou ${chapter.mechanicsCovered.length} mecânicas neste capítulo! Pronto para o próximo?`
                      : `You mastered ${chapter.mechanicsCovered.length} mechanics in this chapter! Ready for the next?`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isFinalChapterDone ? (
                <button
                  type="button"
                  onClick={onOpenCodex}
                  className="fs-btn bg-[#ffd24c] text-[#1a110d] px-4 py-2 rounded-xl text-sm"
                >
                  {t(UI.codexBtn, lang)}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onNextChapter}
                  className="fs-btn bg-[#63c76b] text-[#112413] px-5 py-2 rounded-xl text-sm flex items-center gap-1.5 tutorial-target"
                >
                  <span>{t(UI.nextChapter, lang)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <StackOverlay
        stack={board.stack}
        priorityHolder={board.priorityHolder}
        lang={lang}
        onPassPriority={() => dispatchAction('PASS_PRIORITY')}
        highlightPass={spotlight === 'pass-priority-btn'}
      />

      <div className="tabletop-surface rounded-3xl border-[3px] border-[#1a110d] shadow-2xl p-3 sm:p-4 space-y-4">
        <div className="grid xl:grid-cols-12 gap-3 items-center">
          <div className="xl:col-span-7 rounded-2xl bg-black/35 border-2 border-[#593c2a] p-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FourSoulsCard
                instance={board.rival.character}
                lang={lang}
                size="xs"
                onInspect={(card, inst) => setInspected({ card, instance: inst })}
              />
              <FourSoulsCard
                instance={board.rival.items[0]}
                lang={lang}
                size="xs"
                onInspect={(card, inst) => setInspected({ card, instance: inst })}
              />
              {board.rival.curses.map((curse) => (
                <FourSoulsCard
                  key={curse.uid}
                  instance={curse}
                  lang={lang}
                  size="xs"
                  onInspect={(card, inst) => setInspected({ card, instance: inst })}
                />
              ))}
            </div>

            <div className="space-y-1.5 text-xs text-[#f7ebd9] font-isaac">
              <div className="font-bold text-[#ff9e9e] uppercase tracking-wide">
                {t(UI.rivalZone, lang)}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/50 border border-white/15">
                  <IconHeart className="w-3.5 h-3.5" /> {board.rival.hp}/{board.rival.maxHp}
                </span>
                <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/50 border border-white/15">
                  <IconCoin className="w-3.5 h-3.5" /> {board.rival.coins}¢
                </span>
                <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/50 border border-[#8ce7ff]/40 text-[#8ce7ff]">
                  <IconSoul className="w-3.5 h-3.5" /> {rivalSoulTotal}/4
                </span>
                <span className="px-2 py-0.5 rounded bg-black/50 border border-white/15">
                  🃏 {board.rival.hand.length}
                </span>
              </div>
            </div>
          </div>

          <div className="xl:col-span-5 rounded-2xl bg-black/40 border-2 border-[#75533a] p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-xs font-isaac">
              <span className="px-2.5 py-0.5 rounded-full bg-[#ffd24c] text-[#1a110d] font-bold">
                {t(PHASE_LABELS[board.phase], lang)}
              </span>
              <span className="text-[#e8d5bc] font-bold">
                {board.activePlayer === 'player' ? t(UI.activeTurnYou, lang) : t(UI.activeTurnRival, lang)}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                data-tutorial-id="recharge-btn"
                onClick={() => dispatchAction('RECHARGE_START')}
                disabled={spotlight !== 'recharge-btn'}
                className={`fs-btn bg-[#68b8d9] text-[#111d24] px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 ${
                  spotlight === 'recharge-btn' ? 'tutorial-target' : ''
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t(UI.rechargeBtn, lang)}</span>
              </button>

              <button
                type="button"
                data-tutorial-id="roll-attack-btn"
                onClick={() => dispatchAction('ROLL_ATTACK')}
                disabled={spotlight !== 'roll-attack-btn'}
                className={`fs-btn bg-[#d94343] text-white px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 ${
                  spotlight === 'roll-attack-btn' ? 'tutorial-target' : ''
                }`}
              >
                <Dices className="w-4 h-4" />
                <span>{t(UI.rollAttackBtn, lang)}</span>
              </button>

              {board.phase === 'combat' && (
                <span className="px-2.5 py-1 rounded-xl bg-[#9c252b]/80 border border-[#ff9999] text-white font-isaac text-xs flex items-center gap-1">
                  <Swords className="w-3.5 h-3.5" />
                  {lang === 'pt-BR' ? 'Em Combate!' : 'In Combat!'}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid xl:grid-cols-12 gap-3">
          <div className="xl:col-span-4 rounded-2xl bg-black/30 border-2 border-[#6e5033] p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="isaac-section-tag text-xs text-[#ffd86b]">{t(UI.shopZone, lang)}</span>
              <span className="text-[11px] font-isaac font-bold text-[#e5b349]">10¢</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <DeckBackCard
                kind="treasure"
                count={board.treasureDeckCount}
                label={t(UI.decks.treasure, lang)}
              />
              {board.shopSlots.map((item, idx) =>
                item ? (
                  <FourSoulsCard
                    key={item.uid}
                    instance={item}
                    lang={lang}
                    size="sm"
                    tutorialId={`shop-slot-${idx}`}
                    highlighted={spotlight === `shop-slot-${idx}`}
                    actionBadge={spotlight === `shop-slot-${idx}` ? t(UI.buyBtn, lang) : undefined}
                    onClick={() => dispatchAction('BUY_SHOP_SLOT', item.cardId, idx)}
                    onInspect={(card, inst) => setInspected({ card, instance: inst })}
                  />
                ) : null
              )}
            </div>
          </div>

          <div className="xl:col-span-5 rounded-2xl bg-black/35 border-2 border-[#7a2e2e] p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="isaac-section-tag text-xs text-[#ff9999]">
                {t(UI.monsterZone, lang)} ({board.monsterSlots.length})
              </span>
              {board.monsterSlots.some((s) => s.indomitableExpanded) && (
                <span className="px-2 py-0.5 rounded bg-[#9c252b] text-[#ffd86b] text-[10px] font-isaac font-bold">
                  INDOMITABLE +1 SLOT
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <DeckBackCard
                kind="monster"
                count={board.monsterDeckCount}
                label={t(UI.decks.monster, lang)}
                tutorialId="monster-deck"
                highlighted={spotlight === 'monster-deck'}
                onClick={() => dispatchAction('ATTACK_MONSTER_DECK')}
              />

              {board.monsterSlots.map((slot) => {
                const topCard = slot.cards[slot.cards.length - 1];
                if (!topCard) return null;
                const coveredCount = slot.cards.length - 1;
                const slotTutId = `monster-slot-${slot.slotIndex}`;
                const isTarget = spotlight === slotTutId;
                const isInCombat = board.combatTargetSlot === slot.slotIndex;

                return (
                  <div key={slot.slotIndex} className="relative">
                    {isInCombat && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full bg-[#c9292f] border-2 border-[#1a110d] text-white font-isaac text-[9px] font-bold">
                        ⚔ {lang === 'pt-BR' ? 'ALVO' : 'TARGET'}
                      </div>
                    )}
                    <FourSoulsCard
                      instance={topCard}
                      lang={lang}
                      size="sm"
                      coveredCount={coveredCount}
                      tutorialId={slotTutId}
                      highlighted={isTarget}
                      actionBadge={
                        isTarget
                          ? currentStep?.expectedAction === 'INSPECT_CARD'
                            ? t(UI.inspectBtn, lang)
                            : currentStep?.expectedAction === 'CHOOSE_COVER_SLOT'
                              ? lang === 'pt-BR'
                                ? 'Cobrir Aqui'
                                : 'Cover Here'
                              : t(UI.attackSlotBtn, lang)
                          : undefined
                      }
                      onClick={() => {
                        if (currentStep?.expectedAction === 'INSPECT_CARD') {
                          dispatchAction('INSPECT_CARD', topCard.cardId, slot.slotIndex);
                        } else if (currentStep?.expectedAction === 'CHOOSE_COVER_SLOT') {
                          dispatchAction('CHOOSE_COVER_SLOT', topCard.cardId, slot.slotIndex);
                        } else {
                          dispatchAction('ATTACK_MONSTER_SLOT', topCard.cardId, slot.slotIndex);
                        }
                      }}
                      onInspect={(card, inst) => setInspected({ card, instance: inst })}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="xl:col-span-3 rounded-2xl bg-black/30 border-2 border-[#5c788a] p-3 space-y-2">
            <span className="isaac-section-tag text-xs text-[#9de6ff] block">
              {t(UI.roomZone, lang)}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {board.roomSlot && (
                <FourSoulsCard
                  instance={board.roomSlot}
                  lang={lang}
                  size="xs"
                  tutorialId="room-slot"
                  highlighted={spotlight === 'room-slot'}
                  actionBadge={spotlight === 'room-slot' ? t(UI.paidBtn, lang) : undefined}
                  onClick={() => dispatchAction('ACTIVATE_ROOM', board.roomSlot?.cardId)}
                  onInspect={(card, inst) => setInspected({ card, instance: inst })}
                />
              )}

              <div className="flex flex-wrap gap-1.5">
                {board.bonusSouls.map((bs) => {
                  const bsId = `bonus-soul-${bs.card.cardId}`;
                  const isClaimed = bs.claimedBy !== null;
                  return (
                    <FourSoulsCard
                      key={bs.card.uid}
                      instance={bs.card}
                      lang={lang}
                      size="xs"
                      dimmed={isClaimed}
                      tutorialId={bsId}
                      highlighted={spotlight === bsId}
                      actionBadge={
                        spotlight === bsId
                          ? lang === 'pt-BR'
                            ? 'Reivindicar!'
                            : 'Claim Soul!'
                          : undefined
                      }
                      onClick={
                        !isClaimed
                          ? () => dispatchAction('CLAIM_BONUS_SOUL', bs.card.cardId)
                          : undefined
                      }
                      onInspect={(card, inst) => setInspected({ card, instance: inst })}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid xl:grid-cols-12 gap-3">
          <div className="xl:col-span-8 rounded-2xl bg-black/40 border-2 border-[#8c6b48] p-3 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/15">
              <div className="flex items-center gap-2">
                <span className="isaac-section-tag text-sm text-[#ffe3a3]">
                  {t(UI.yourBoard, lang)}
                </span>
                {completedChapters.includes(chapter.id) && (
                  <span className="px-2 py-0.5 rounded-full bg-[#2d8a3e] text-white text-[10px] font-bold">
                    ✓ {lang === 'pt-BR' ? 'Completo' : 'Done'}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-isaac font-bold text-[#fff3e0]">
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#4a181c] border border-[#d92b36]">
                  <IconHeart className="w-4 h-4" /> {board.player.hp}/{board.player.maxHp}
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#36281c] border border-[#c7b39d]">
                  <IconSword className="w-4 h-4" /> {board.player.attack}
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#4a3614] border border-[#e5b349] text-[#ffd86b]">
                  <IconCoin className="w-4 h-4" /> {board.player.coins}¢
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#183847] border border-[#8ce7ff] text-[#8ce7ff]">
                  <IconSoul className="w-4 h-4" /> {playerSoulTotal}/4 {t(UI.souls, lang)}
                </span>
                <span className="px-2 py-1 rounded-xl bg-black/45 border border-white/20 text-[11px]">
                  {t(UI.lootPlays, lang)}: {board.player.lootPlaysLeft}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-start gap-3">
              <FourSoulsCard
                instance={board.player.character}
                lang={lang}
                size="sm"
                tutorialId="player-character"
                highlighted={spotlight === 'player-character'}
                actionBadge={
                  spotlight === 'player-character'
                    ? currentStep?.expectedAction === 'INSPECT_CARD'
                      ? t(UI.inspectBtn, lang)
                      : t(UI.tapBtn, lang)
                    : undefined
                }
                onClick={() => {
                  if (currentStep?.expectedAction === 'INSPECT_CARD') {
                    dispatchAction('INSPECT_CARD', board.player.character.cardId);
                  } else {
                    dispatchAction('TAP_CHARACTER', board.player.character.cardId);
                  }
                }}
                onInspect={(card, inst) => setInspected({ card, instance: inst })}
              />

              {board.player.items.map((item, idx) => {
                const itemTutId = `player-item-${idx}`;
                const isTarget = spotlight === itemTutId;
                return (
                  <FourSoulsCard
                    key={item.uid}
                    instance={item}
                    lang={lang}
                    size="sm"
                    tutorialId={itemTutId}
                    highlighted={isTarget}
                    actionBadge={
                      isTarget
                        ? currentStep?.expectedAction === 'INSPECT_CARD'
                          ? t(UI.inspectBtn, lang)
                          : currentStep?.expectedAction === 'CHOOSE_DEATH_PENALTY'
                            ? lang === 'pt-BR'
                              ? 'Destruir (Penalidade)'
                              : 'Destroy (Penalty)'
                            : currentStep?.expectedAction === 'ACTIVATE_PAID_ITEM'
                              ? t(UI.paidBtn, lang)
                              : t(UI.tapBtn, lang)
                        : undefined
                    }
                    onClick={() => {
                      if (currentStep?.expectedAction === 'INSPECT_CARD') {
                        dispatchAction('INSPECT_CARD', item.cardId);
                      } else if (currentStep?.expectedAction === 'CHOOSE_DEATH_PENALTY') {
                        dispatchAction('CHOOSE_DEATH_PENALTY', item.cardId);
                      } else if (currentStep?.expectedAction === 'ACTIVATE_PAID_ITEM') {
                        dispatchAction('ACTIVATE_PAID_ITEM', item.cardId);
                      } else {
                        dispatchAction('ACTIVATE_ITEM', item.cardId);
                      }
                    }}
                    onInspect={(card, inst) => setInspected({ card, instance: inst })}
                  />
                );
              })}

              {board.player.souls.length > 0 && (
                <div className="pl-2 border-l-2 border-[#8ce7ff]/40 space-y-1">
                  <span className="text-[10px] font-isaac font-bold uppercase text-[#8ce7ff] block">
                    👻 {t(UI.souls, lang)} ({playerSoulTotal}/4)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {board.player.souls.map((s) => (
                      <FourSoulsCard
                        key={s.uid}
                        instance={s}
                        lang={lang}
                        size="xs"
                        onInspect={(card, inst) => setInspected({ card, instance: inst })}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2.5 border-t border-white/15">
              <div className="flex items-center justify-between mb-2">
                <span className="isaac-section-tag text-xs text-[#9ec9e0]">
                  {t(UI.yourHand, lang)} ({board.player.hand.length}/10)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <DeckBackCard
                  kind="loot"
                  count={board.lootDeckCount}
                  label={t(UI.decks.loot, lang)}
                  tutorialId="loot-deck"
                  highlighted={spotlight === 'loot-deck'}
                  onClick={() => dispatchAction('LOOT_STEP')}
                />

                {board.player.hand.map((cardInst) => {
                  const handTutId = `hand-card-${cardInst.cardId}`;
                  const isTarget = spotlight === handTutId;
                  return (
                    <FourSoulsCard
                      key={cardInst.uid}
                      instance={cardInst}
                      lang={lang}
                      size="sm"
                      tutorialId={handTutId}
                      highlighted={isTarget}
                      actionBadge={isTarget ? t(UI.playCardBtn, lang) : undefined}
                      onClick={() => dispatchAction('PLAY_LOOT', cardInst.cardId)}
                      onInspect={(card, inst) => setInspected({ card, instance: inst })}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 rounded-2xl bg-black/45 border-2 border-[#594230] p-3 flex flex-col max-h-[430px]">
            <div className="flex items-center gap-2 pb-2 mb-2 border-b border-white/15 text-[#e8d5bc]">
              <ScrollText className="w-4 h-4 text-[#ffd24c]" />
              <span className="font-isaac font-bold text-xs uppercase tracking-wider">
                {t(UI.actionLog, lang)}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {board.logs.map((entry) => {
                const toneClass: Record<typeof entry.tone, string> = {
                  info: 'bg-white/8 text-[#e8d5bc] border-white/10',
                  action: 'bg-[#2a4a30]/55 text-[#d9f7de] border-[#4cb858]/40',
                  stack: 'bg-[#4f3d1c]/65 text-[#ffebb3] border-[#ffd24c]/50',
                  combat: 'bg-[#5c2222]/65 text-[#ffd4d4] border-[#e64c4c]/45',
                  soul: 'bg-[#1a4354]/70 text-[#c9f3ff] border-[#8ce7ff]/50',
                  danger: 'bg-[#6e1c24]/75 text-[#ffd6d9] border-[#ff5263]/60',
                  rule: 'bg-[#3d2b4f]/65 text-[#ecd6ff] border-[#b785e8]/45',
                };
                return (
                  <div
                    key={entry.id}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs leading-snug ${toneClass[entry.tone]}`}
                  >
                    {t(entry.text, lang)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <BarterModal
        offer={board.activeBarter}
        lang={lang}
        highlightAccept={spotlight === 'accept-barter-btn'}
        onAccept={() => dispatchAction('ACCEPT_BARTER')}
        onDecline={() =>
          triggerToast(
            lang === 'pt-BR'
              ? 'Aceite a Barganha para ver como trocas de ¢ funcionam fora da pilha!'
              : 'Accept the Barter deal to experience off-stack coin trading!'
          )
        }
      />

      <CardInspectorModal
        card={inspected?.card ?? null}
        instance={inspected?.instance}
        lang={lang}
        onClose={() => setInspected(null)}
      />
    </div>
  );
};
