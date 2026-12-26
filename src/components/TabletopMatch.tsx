import React, { useEffect, useState } from 'react';
import { CardDef, CardInstance, Lang, MatchActionType, MatchBoardState, MatchStageId, SeatState } from '../types/game';
import { PHASE_LABELS, STAGE_LABELS, t, UI } from '../data/i18n';
import {
  buildBoardForStep,
  countSouls,
  executeMatchStep,
  getStageStartStepIndex,
  MATCH_STEPS,
} from '../data/matchScript';
import { FourSoulsCard, RealDeckPile } from './FourSoulsCard';
import { IconCoin, IconHeart, IconSoul, IconSword } from './CardArt';
import { StackOverlay } from './StackOverlay';
import { BarterModal } from './BarterModal';
import { CardInspectorModal } from './CardInspectorModal';
import { TutorialTooltip } from './TutorialTooltip';
import {
  BookOpen,
  Dices,
  FastForward,
  RefreshCw,
  RotateCcw,
  Skull,
  Trash2,
  Trophy,
} from 'lucide-react';

interface TabletopMatchProps {
  lang: Lang;
  initialStepIndex: number;
  onStepChange: (idx: number) => void;
  onOpenCodex: () => void;
}

const STAGES: MatchStageId[] = ['setup', 'turn_shop', 'combat_stack', 'tricks_death', 'advanced', 'victory'];

const BotSeatPanel: React.FC<{
  seat: SeatState;
  isActive: boolean;
  lang: Lang;
  tutorialId: string;
  highlighted?: boolean;
  onInspect: (card: CardDef, instance?: CardInstance) => void;
  orientation: 'top' | 'side';
}> = ({ seat, isActive, lang, tutorialId, highlighted, onInspect, orientation }) => {
  const souls = countSouls(seat.souls);
  return (
    <div
      data-tutorial-id={tutorialId}
      className={`relative rounded-2xl p-2.5 border-2 transition-all bg-black/38 ${
        isActive
          ? 'border-[#ffd24c] ring-2 ring-[#ffd24c]/50 bg-[#3a2819]/70'
          : 'border-[#593c2a]'
      } ${highlighted ? 'tutorial-target' : ''}`}
    >
      {/* Speech Bubble when bot reacts */}
      {seat.speech && (
        <div className="mb-2 rounded-xl bg-[#f5e7d3] border-2 border-[#140c08] px-2.5 py-1.5 text-[11px] font-isaac font-bold text-[#24150d] shadow-md animate-stack-in">
          💬 “{t(seat.speech, lang)}”
        </div>
      )}

      <div
        className={`flex ${
          orientation === 'side' ? 'flex-col items-center gap-2' : 'flex-wrap items-center justify-between gap-3'
        }`}
      >
        {/* Header & Stats */}
        <div className={`space-y-1 ${orientation === 'side' ? 'text-center w-full' : ''}`}>
          <div className="flex items-center justify-center sm:justify-start gap-1.5 flex-wrap">
            <span className="font-isaac font-bold text-xs sm:text-sm text-[#ffe3a3]">
              {t(seat.name, lang)}
            </span>
            {isActive && (
              <span className="px-1.5 py-0.2 rounded bg-[#ffd24c] text-[#140c08] font-isaac font-bold text-[9px] uppercase">
                {lang === 'pt-BR' ? 'NA VEZ' : 'TURN'}
              </span>
            )}
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-1.5 flex-wrap text-[11px] font-isaac font-bold text-[#f7ebd9]">
            <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/55 border border-white/15">
              <IconHeart className="w-3 h-3" /> {seat.hp}/{seat.maxHp}
            </span>
            <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/55 border border-white/15 text-[#ffd86b]">
              <IconCoin className="w-3 h-3" /> {seat.coins}¢
            </span>
            <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/55 border border-[#8ce7ff]/40 text-[#8ce7ff]">
              <IconSoul className="w-3 h-3" /> {souls}/4
            </span>
          </div>
        </div>

        {/* Bot's Real Cards (Character + Eternal Item + Curses + Hidden Hand Backs) */}
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          <FourSoulsCard instance={seat.character} lang={lang} size="xxs" onInspect={onInspect} />
          {seat.items.map((item) => (
            <FourSoulsCard key={item.uid} instance={item} lang={lang} size="xxs" onInspect={onInspect} />
          ))}
          {seat.curses.map((curse) => (
            <FourSoulsCard key={curse.uid} instance={curse} lang={lang} size="xxs" onInspect={onInspect} />
          ))}

          {/* Fanned hidden hand cards */}
          <div className="flex items-center -space-x-6 pl-1" title={`${seat.hand.length} cards`}>
            {seat.hand.slice(0, 3).map((c) => (
              <FourSoulsCard key={c.uid} lang={lang} size="xxs" faceDown="loot" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const TabletopMatch: React.FC<TabletopMatchProps> = ({
  lang,
  initialStepIndex,
  onStepChange,
  onOpenCodex,
}) => {
  const [stepIndex, setStepIndex] = useState(initialStepIndex);
  const [board, setBoard] = useState<MatchBoardState>(() => buildBoardForStep(initialStepIndex));
  const [finished, setFinished] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [inspected, setInspected] = useState<{ card: CardDef; instance?: CardInstance } | null>(null);

  useEffect(() => {
    setStepIndex(initialStepIndex);
    setBoard(buildBoardForStep(initialStepIndex));
    setFinished(false);
    setToast(null);
  }, [initialStepIndex]);

  const currentStep = !finished ? MATCH_STEPS[stepIndex] : null;
  const spotlight = currentStep?.anchorId ?? '';

  const showWrongToast = (msg?: string) => {
    const text = msg ?? t(UI.wrongActionToast, lang);
    setToast(text);
    setTimeout(() => setToast((cur) => (cur === text ? null : cur)), 2200);
  };

  const dispatchAction = (action: MatchActionType, cardId?: string, slotIndex?: number) => {
    if (finished) return;
    const res = executeMatchStep(board, stepIndex, action, cardId, slotIndex);
    if (!res.completed) {
      showWrongToast();
      return;
    }
    setBoard(res.board);
    if (stepIndex + 1 >= MATCH_STEPS.length) {
      setFinished(true);
    } else {
      const next = stepIndex + 1;
      setStepIndex(next);
      onStepChange(next);
    }
  };

  const jumpToStage = (stage: MatchStageId) => {
    const idx = getStageStartStepIndex(stage);
    setStepIndex(idx);
    setBoard(buildBoardForStep(idx));
    setFinished(false);
    onStepChange(idx);
  };

  const restart = () => {
    setStepIndex(0);
    setBoard(buildBoardForStep(0));
    setFinished(false);
    onStepChange(0);
  };

  const player = board.seats.player;
  const playerSouls = countSouls(player.souls);
  const currentStage = currentStep?.stage ?? 'victory';

  return (
    <div className="max-w-[1520px] mx-auto px-2 sm:px-4 py-2.5 space-y-2.5 pb-16">
      {/* Wrong-action toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 animate-toast px-4 py-2 rounded-xl bg-[#9c252b] border-2 border-[#140c08] text-white font-isaac font-bold text-xs sm:text-sm shadow-xl">
          {toast}
        </div>
      )}

      {/* Compact Stage Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#1a110d]/85 border-2 border-[#3d291d] text-xs">
        <div className="flex items-center gap-1 overflow-x-auto">
          {STAGES.map((st) => {
            const active = st === currentStage;
            return (
              <button
                key={st}
                type="button"
                onClick={() => jumpToStage(st)}
                className={`px-2.5 py-1 rounded-lg font-isaac font-bold text-[11px] whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#ffd24c] text-[#140c08]'
                    : 'text-[#d6c0a8] hover:bg-white/10 hover:text-white'
                }`}
              >
                {t(STAGE_LABELS[st], lang)}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline text-[11px] text-[#bda48c] font-semibold">
            🔍 {t(UI.zoomHint, lang)}
          </span>
          <button
            type="button"
            onClick={restart}
            className="fs-btn bg-[#3a281d] text-[#f5e6d3] px-2.5 py-1 rounded-lg text-[11px] flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t(UI.restartMatch, lang)}</span>
          </button>
        </div>
      </div>

      {/* ============ 4-PLAYER TABLETOP SIMULATOR SURFACE ============ */}
      <div className="tabletop-surface rounded-3xl border-[3px] border-[#140c08] shadow-2xl p-2.5 sm:p-4 space-y-3">
        {/* TOP SEAT: JUDAS */}
        <div className="max-w-3xl mx-auto">
          <BotSeatPanel
            seat={board.seats.judas}
            isActive={board.activeSeat === 'judas'}
            lang={lang}
            tutorialId="seat-judas"
            highlighted={spotlight === 'seat-judas'}
            orientation="top"
            onInspect={(card, inst) => setInspected({ card, instance: inst })}
          />
        </div>

        {/* MIDDLE RING: CAIN (LEFT) | SHARED TABLETOP CENTER | MAGGY (RIGHT) */}
        <div className="grid xl:grid-cols-12 gap-3 items-center">
          {/* LEFT SEAT: CAIN */}
          <div className="xl:col-span-2">
            <BotSeatPanel
              seat={board.seats.cain}
              isActive={board.activeSeat === 'cain'}
              lang={lang}
              tutorialId="seat-cain"
              highlighted={spotlight === 'seat-cain'}
              orientation="side"
              onInspect={(card, inst) => setInspected({ card, instance: inst })}
            />
          </div>

          {/* CENTER TABLETOP: SHOP, MONSTERS, ROOM, BONUS SOULS & LIVE STACK */}
          <div
            data-tutorial-id="center-table"
            className="xl:col-span-8 rounded-2xl bg-black/28 border-2 border-[#6b4d35] p-3 space-y-3"
          >
            {/* Live LIFO Stack floats right in the center of the table when active */}
            <StackOverlay
              stack={board.stack}
              prioritySeat={board.prioritySeat}
              lang={lang}
              onPassPriority={() => dispatchAction('PASS_PRIORITY')}
              highlightPass={spotlight === 'pass-priority-btn'}
            />

            {/* Row 1: Shop + Monsters */}
            <div className="grid md:grid-cols-12 gap-3 items-start">
              {/* Shop */}
              <div className="md:col-span-5 rounded-xl bg-black/28 border border-[#80603c]/60 p-2.5 space-y-2">
                <span className="isaac-section-tag text-[11px] text-[#ffd86b] block">
                  {t(UI.shopZone, lang)}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <RealDeckPile
                    kind="treasure"
                    count={board.treasureDeckCount}
                    label={t(UI.decks.treasure, lang)}
                    size="xs"
                  />
                  {board.shopSlots.map((item, idx) =>
                    item ? (
                      <FourSoulsCard
                        key={item.uid}
                        instance={item}
                        lang={lang}
                        size="xs"
                        tutorialId={`shop-slot-${idx}`}
                        highlighted={spotlight === `shop-slot-${idx}`}
                        actionBadge={spotlight === `shop-slot-${idx}` ? '10¢' : undefined}
                        onClick={() => dispatchAction('BUY_SHOP_SLOT', item.cardId, idx)}
                        onInspect={(card, inst) => setInspected({ card, instance: inst })}
                      />
                    ) : null
                  )}
                </div>
              </div>

              {/* Monsters */}
              <div className="md:col-span-7 rounded-xl bg-black/32 border border-[#8c3636]/70 p-2.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="isaac-section-tag text-[11px] text-[#ff9e9e]">
                    {t(UI.monsterZone, lang)} ({board.monsterSlots.length})
                  </span>
                  {board.monsterSlots.some((s) => s.indomitableExpanded) && (
                    <span className="px-1.5 py-0.5 rounded bg-[#9c252b] text-[#ffd86b] font-isaac font-bold text-[9px]">
                      INDOMITABLE +1
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <RealDeckPile
                    kind="monster"
                    count={board.monsterDeckCount}
                    label={t(UI.decks.monster, lang)}
                    size="xs"
                    tutorialId="monster-deck"
                    highlighted={spotlight === 'monster-deck'}
                    onClick={() => dispatchAction('ATTACK_MONSTER_DECK')}
                  />

                  {board.monsterSlots.map((slot) => {
                    const topCard = slot.cards[slot.cards.length - 1];
                    if (!topCard) return null;
                    const slotId = `monster-slot-${slot.slotIndex}`;
                    const isInCombat = board.combatTargetSlot === slot.slotIndex;
                    return (
                      <div key={slot.slotIndex} className="relative">
                        {isInCombat && (
                          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 px-1.5 py-0.2 rounded-full bg-[#c9292f] border border-[#140c08] text-white font-isaac font-bold text-[9px]">
                            ⚔ {lang === 'pt-BR' ? 'COMBATE' : 'COMBAT'}
                          </div>
                        )}
                        <FourSoulsCard
                          instance={topCard}
                          lang={lang}
                          size="xs"
                          coveredCount={slot.cards.length - 1}
                          tutorialId={slotId}
                          highlighted={spotlight === slotId}
                          actionBadge={
                            spotlight === slotId
                              ? lang === 'pt-BR'
                                ? 'Atacar!'
                                : 'Attack!'
                              : undefined
                          }
                          onClick={() => dispatchAction('ATTACK_MONSTER_SLOT', topCard.cardId, slot.slotIndex)}
                          onInspect={(card, inst) => setInspected({ card, instance: inst })}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Row 2: Active Room + Bonus Souls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              {/* Room */}
              <div className="flex items-center gap-2.5">
                <div>
                  <span className="isaac-section-tag text-[10px] text-[#e0b889] block mb-1">
                    {t(UI.roomZone, lang)}
                  </span>
                  {board.roomSlot && (
                    <FourSoulsCard
                      instance={board.roomSlot}
                      lang={lang}
                      size="xs"
                      tutorialId="room-slot"
                      highlighted={spotlight === 'room-slot'}
                      actionBadge={
                        spotlight === 'room-slot'
                          ? board.roomSlot.cardId === 'isaacs_blessing'
                            ? '↻ Reroll'
                            : '$'
                          : undefined
                      }
                      onClick={() => dispatchAction('ACTIVATE_ROOM', board.roomSlot?.cardId)}
                      onInspect={(card, inst) => setInspected({ card, instance: inst })}
                    />
                  )}
                </div>

                {spotlight === 'discard-room-btn' && (
                  <button
                    type="button"
                    data-tutorial-id="discard-room-btn"
                    onClick={() => dispatchAction('DISCARD_ROOM')}
                    className="fs-btn bg-[#c94a38] text-white px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 tutorial-target"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t(UI.discardRoomBtn, lang)}</span>
                  </button>
                )}
              </div>

              {/* Bonus Souls */}
              <div>
                <span className="isaac-section-tag text-[10px] text-[#9de6ff] block mb-1">
                  {t(UI.bonusSoulsZone, lang)}
                </span>
                <div className="flex items-center gap-1.5">
                  {board.bonusSouls.map((bs) => {
                    const bsId = `bonus-soul-${bs.card.cardId}`;
                    const claimed = bs.claimedBy !== null;
                    return (
                      <FourSoulsCard
                        key={bs.card.uid}
                        instance={bs.card}
                        lang={lang}
                        size="xxs"
                        dimmed={claimed}
                        tutorialId={bsId}
                        highlighted={spotlight === bsId}
                        actionBadge={spotlight === bsId ? '+1 👻' : undefined}
                        onClick={
                          !claimed ? () => dispatchAction('CLAIM_BONUS_SOUL', bs.card.cardId) : undefined
                        }
                        onInspect={(card, inst) => setInspected({ card, instance: inst })}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SEAT: MAGGY */}
          <div className="xl:col-span-2">
            <BotSeatPanel
              seat={board.seats.maggy}
              isActive={board.activeSeat === 'maggy'}
              lang={lang}
              tutorialId="seat-maggy"
              highlighted={spotlight === 'seat-maggy'}
              orientation="side"
              onInspect={(card, inst) => setInspected({ card, instance: inst })}
            />
          </div>
        </div>

        {/* BOTTOM SEAT: YOU (ISAAC) — PLAY AREA + ACTION CONTROLS + YOUR HAND */}
        <div
          className={`rounded-2xl p-3 border-2 transition-all bg-black/45 space-y-3 ${
            board.activeSeat === 'player'
              ? 'border-[#ffd24c] ring-2 ring-[#ffd24c]/45'
              : 'border-[#7a5b3e]'
          }`}
        >
          {/* Player HUD + Turn Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/15">
            <div className="flex flex-wrap items-center gap-2">
              <span className="isaac-section-tag text-sm text-[#ffe3a3]">
                {t(player.name, lang)}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#3a281d] border border-[#e5b349]/50 text-[#ffe3a3] font-isaac font-bold text-[11px]">
                {lang === 'pt-BR' ? `Rodada ${board.turnNumber}` : `Round ${board.turnNumber}`}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#ffd24c] text-[#140c08] font-isaac font-bold text-[11px]">
                {t(PHASE_LABELS[board.phase], lang)}
              </span>

              <div className="flex items-center gap-1.5 text-xs font-isaac font-bold text-[#fff3e0]">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#4a181c] border border-[#d92b36]">
                  <IconHeart className="w-3.5 h-3.5" /> {player.hp}/{player.maxHp}
                </span>
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#36281c] border border-[#c7b39d]">
                  <IconSword className="w-3.5 h-3.5" /> {player.attack}
                </span>
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#4a3614] border border-[#e5b349] text-[#ffd86b]">
                  <IconCoin className="w-3.5 h-3.5" /> {player.coins}¢
                </span>
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#183847] border border-[#8ce7ff] text-[#8ce7ff]">
                  <IconSoul className="w-3.5 h-3.5" /> {playerSouls}/4
                </span>
              </div>
            </div>

            {/* Direct Turn Action Buttons */}
            <div className="flex items-center gap-2 flex-wrap">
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

              <button
                type="button"
                data-tutorial-id="end-turn-btn"
                onClick={() => dispatchAction('END_TURN')}
                disabled={spotlight !== 'end-turn-btn'}
                className={`fs-btn bg-[#e5b349] text-[#1a110d] px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 ${
                  spotlight === 'end-turn-btn' ? 'tutorial-target' : ''
                }`}
              >
                <FastForward className="w-3.5 h-3.5" />
                <span>{t(UI.endTurnBtn, lang)}</span>
              </button>
            </div>
          </div>

          {/* Your Board (Character + Items + Souls) AND Your Hand side-by-side */}
          <div className="grid lg:grid-cols-12 gap-3 items-end">
            {/* Character, Items & Claimed Souls */}
            <div className="lg:col-span-7 flex flex-wrap items-center gap-2.5">
              <FourSoulsCard
                instance={player.character}
                lang={lang}
                size="sm"
                tutorialId="player-character"
                highlighted={spotlight === 'player-character'}
                actionBadge={spotlight === 'player-character' ? '↷ +1 Loot' : undefined}
                onClick={() => dispatchAction('TAP_CHARACTER', player.character.cardId)}
                onInspect={(card, inst) => setInspected({ card, instance: inst })}
              />

              {player.items.map((item, idx) => {
                const itemId = `player-item-${idx}`;
                const isTarget = spotlight === itemId;
                return (
                  <FourSoulsCard
                    key={item.uid}
                    instance={item}
                    lang={lang}
                    size="sm"
                    tutorialId={itemId}
                    highlighted={isTarget}
                    actionBadge={
                      isTarget
                        ? currentStep?.expectedAction === 'CHOOSE_DEATH_PENALTY'
                          ? lang === 'pt-BR'
                            ? 'Sacrificar'
                            : 'Destroy'
                          : currentStep?.expectedAction === 'ACTIVATE_PAID_ITEM'
                            ? '$'
                            : '↷'
                        : undefined
                    }
                    onClick={() => {
                      if (currentStep?.expectedAction === 'CHOOSE_DEATH_PENALTY') {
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

              {player.souls.length > 0 && (
                <div className="pl-2.5 border-l-2 border-[#8ce7ff]/40">
                  <span className="text-[10px] font-isaac font-bold text-[#8ce7ff] block mb-1">
                    👻 {playerSouls}/4
                  </span>
                  <div className="flex items-center -space-x-5">
                    {player.souls.map((s) => (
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

            {/* Loot Deck + Your Hand */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-3">
              <span className="isaac-section-tag text-[11px] text-[#9ec9e0] block mb-1.5">
                {t(UI.yourHand, lang)} ({player.hand.length}/10)
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <RealDeckPile
                  kind="loot"
                  count={board.lootDeckCount}
                  label={t(UI.decks.loot, lang)}
                  size="xs"
                  tutorialId="loot-deck"
                  highlighted={spotlight === 'loot-deck'}
                  onClick={() => dispatchAction('LOOT_STEP')}
                />

                {player.hand.map((cardInst) => {
                  const handId = `hand-card-${cardInst.cardId}`;
                  const isTarget = spotlight === handId;
                  return (
                    <FourSoulsCard
                      key={cardInst.uid}
                      instance={cardInst}
                      lang={lang}
                      size="sm"
                      tutorialId={handId}
                      highlighted={isTarget}
                      actionBadge={isTarget ? (lang === 'pt-BR' ? 'Jogar' : 'Play') : undefined}
                      onClick={() => dispatchAction('PLAY_LOOT', cardInst.cardId)}
                      onInspect={(card, inst) => setInspected({ card, instance: inst })}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Live Event Ticker (1-line subtle status at bottom) */}
      {board.logs[0] && (
        <div className="text-center text-xs text-[#d6c0a8] font-semibold">
          {t(board.logs[0].text, lang)}
        </div>
      )}

      {/* ============ FLOATING ANCHORED TUTORIAL TOOLTIP ============ */}
      {currentStep && !board.activeBarter?.active && (
        <TutorialTooltip
          step={currentStep}
          stepIndex={stepIndex}
          totalSteps={MATCH_STEPS.length}
          lang={lang}
          onContinue={() => dispatchAction('CONTINUE')}
          specialButton={
            currentStep.expectedAction === 'ASSIGN_CURSE' ? (
              <button
                type="button"
                onClick={() => dispatchAction('ASSIGN_CURSE')}
                className="fs-btn bg-[#7b3a94] text-white px-4 py-1.5 rounded-xl text-xs flex items-center gap-1.5 tutorial-target"
              >
                <Skull className="w-4 h-4" />
                <span>
                  {lang === 'pt-BR'
                    ? 'Mandar Maldição da Ganância pro Judas'
                    : 'Send Curse of Greed to Judas'}
                </span>
              </button>
            ) : undefined
          }
        />
      )}

      {/* ============ VICTORY MODAL (4 SOULS!) ============ */}
      {finished && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="parchment-panel rounded-3xl max-w-lg w-full p-6 sm:p-7 text-[#1a110d] text-center space-y-4">
            <Trophy className="w-14 h-14 text-[#d4961a] mx-auto" />
            <h2 className="isaac-section-tag text-2xl">{t(UI.victoryTitle, lang)}</h2>
            <p className="text-sm font-semibold text-[#2e1e14] leading-relaxed">
              {t(UI.victoryDesc, lang)}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={restart}
                className="fs-btn bg-[#ffd24c] text-[#1a110d] px-5 py-2.5 rounded-xl text-sm flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t(UI.playAgain, lang)}</span>
              </button>
              <button
                type="button"
                onClick={onOpenCodex}
                className="fs-btn bg-[#e8d7c3] text-[#1a110d] px-5 py-2.5 rounded-xl text-sm flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t(UI.rulesBtn, lang)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Barter Deal Modal */}
      <BarterModal
        offer={board.activeBarter}
        lang={lang}
        highlightAccept={spotlight === 'accept-barter-btn'}
        onAccept={() => dispatchAction('ACCEPT_BARTER')}
        onDecline={() =>
          showWrongToast(
            lang === 'pt-BR'
              ? 'Aceite a Barganha pra ver a troca fora da pilha funcionando!'
              : 'Accept the Barter deal to see off-stack coin trading!'
          )
        }
      />

      {/* Real Card Zoom Inspector */}
      <CardInspectorModal
        card={inspected?.card ?? null}
        instance={inspected?.instance}
        lang={lang}
        onClose={() => setInspected(null)}
      />
    </div>
  );
};
