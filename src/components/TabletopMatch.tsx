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

type MatTheme = 'green' | 'yellow' | 'blue' | 'red';

const MAT_STYLES: Record<
  MatTheme,
  {
    matClass: string;
    slotBorder: string;
    soulActive: string;
    labelText: string;
  }
> = {
  green: {
    matClass: 'tts-mat-green',
    slotBorder: 'border-[#59bd52]/40 bg-[#1a3a18]/45',
    soulActive: 'border-[#73e36b] bg-[#2a5c26]/80 text-[#b7ffb2]',
    labelText: 'text-[#a8f0a2]',
  },
  yellow: {
    matClass: 'tts-mat-yellow',
    slotBorder: 'border-[#e5c94d]/40 bg-[#3a3312]/45',
    soulActive: 'border-[#ffe163] bg-[#5e5119]/80 text-[#fff3b0]',
    labelText: 'text-[#ffe680]',
  },
  blue: {
    matClass: 'tts-mat-blue',
    slotBorder: 'border-[#5ca3f5]/45 bg-[#122b4a]/45',
    soulActive: 'border-[#8ce7ff] bg-[#1b4b6e]/85 text-[#c7f5ff]',
    labelText: 'text-[#9bd0ff]',
  },
  red: {
    matClass: 'tts-mat-red',
    slotBorder: 'border-[#e05256]/40 bg-[#401215]/45',
    soulActive: 'border-[#ff7a7e] bg-[#691c20]/80 text-[#ffc7c9]',
    labelText: 'text-[#ffa6a8]',
  },
};

const TtsSoulTrack: React.FC<{ souls: number; theme: MatTheme; compact?: boolean }> = ({
  souls,
  theme,
  compact = false,
}) => {
  const st = MAT_STYLES[theme];
  return (
    <div className={`flex ${compact ? 'flex-row gap-1' : 'flex-col gap-1'} shrink-0`} title={`${souls}/4 Souls`}>
      {[0, 1, 2, 3].map((i) => {
        const filled = i < souls;
        return (
          <div
            key={i}
            className={`${
              compact ? 'w-6 h-6' : 'w-7 h-7'
            } rounded-md border flex items-center justify-center transition-all ${
              filled ? st.soulActive : `${st.slotBorder} opacity-45`
            }`}
          >
            <IconSoul className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          </div>
        );
      })}
    </div>
  );
};

const BotMatPanel: React.FC<{
  seat: SeatState;
  isActive: boolean;
  lang: Lang;
  tutorialId: string;
  theme: MatTheme;
  highlighted?: boolean;
  onInspect: (card: CardDef, instance?: CardInstance) => void;
}> = ({ seat, isActive, lang, tutorialId, theme, highlighted, onInspect }) => {
  const souls = countSouls(seat.souls);
  const st = MAT_STYLES[theme];
  const emptyItemSlots = Math.max(0, 3 - seat.items.length);

  return (
    <div
      data-tutorial-id={tutorialId}
      className={`relative rounded-xl p-2.5 border-2 transition-all ${st.matClass} ${
        isActive ? 'ring-2 ring-[#ffd24c] shadow-[0_0_18px_rgba(255,210,76,0.35)]' : ''
      } ${highlighted ? 'tutorial-target' : ''}`}
    >
      {/* Speech Bubble when bot reacts */}
      {seat.speech && (
        <div className="mb-2 rounded-xl bg-[#f5e7d3] border-2 border-[#140c08] px-2.5 py-1 text-[11px] font-isaac font-bold text-[#24150d] shadow-md animate-stack-in">
          💬 “{t(seat.speech, lang)}”
        </div>
      )}

      {/* Mat Header: Name + TTS Stat Counters (HP / Attack / Coins) */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className={`font-isaac font-bold text-xs sm:text-sm ${st.labelText}`}>
            {t(seat.name, lang)}
          </span>
          {isActive && (
            <span className="px-1.5 py-0.5 rounded bg-[#ffd24c] text-[#140c08] font-isaac font-bold text-[9px] uppercase">
              {lang === 'pt-BR' ? 'NA VEZ' : 'TURN'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-isaac font-bold text-[#f7ebd9]">
          <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#4a181c]/90 border border-[#d92b36]/70">
            <IconHeart className="w-3 h-3" /> {seat.hp}/{seat.maxHp}
          </span>
          <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/55 border border-white/20">
            <IconSword className="w-3 h-3" /> {seat.attack}
          </span>
          <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#4a3614]/90 border border-[#e5b349]/70 text-[#ffd86b]">
            <IconCoin className="w-3 h-3" /> {seat.coins}¢
          </span>
          <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#183847]/90 border border-[#8ce7ff]/50 text-[#8ce7ff]">
            <IconSoul className="w-3 h-3" /> {souls}/4
          </span>
        </div>
      </div>

      {/* TTS Playmat Interior: Soul Track + Character & Item Slots + Hidden Hand */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <FourSoulsCard instance={seat.character} lang={lang} size="xxs" onInspect={onInspect} />
          {seat.items.map((item) => (
            <FourSoulsCard key={item.uid} instance={item} lang={lang} size="xxs" onInspect={onInspect} />
          ))}
          {seat.curses.map((curse) => (
            <FourSoulsCard key={curse.uid} instance={curse} lang={lang} size="xxs" onInspect={onInspect} />
          ))}
          {/* Subtle empty TTS playmat grid outlines */}
          {Array.from({ length: emptyItemSlots }).map((_, idx) => (
            <div
              key={`empty-${idx}`}
              className={`hidden md:block w-[54px] h-[74px] rounded-md border border-dashed ${st.slotBorder} opacity-45`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Hidden Hand Backs */}
          <div className="flex items-center -space-x-6" title={`${seat.hand.length} cards`}>
            {seat.hand.slice(0, 3).map((c) => (
              <FourSoulsCard key={c.uid} lang={lang} size="xxs" faceDown="loot" />
            ))}
          </div>
          <TtsSoulTrack souls={souls} theme={theme} />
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
  const emptyShopSlots = Math.max(0, 3 - board.shopSlots.filter(Boolean).length);
  const emptyMonsterSlots = Math.max(0, 3 - board.monsterSlots.length);

  return (
    <div className="max-w-[1540px] mx-auto px-2 sm:px-4 py-2.5 space-y-2.5 pb-16">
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

      {/* ============ TABLETOP SIMULATOR WOODEN TABLE ============ */}
      <div className="tts-table-frame relative rounded-3xl p-2 sm:p-3.5">
        {/* Decorative TTS dark corner caps */}
        <div className="pointer-events-none absolute -top-1 -left-1 w-6 h-6 rounded-tl-3xl border-t-4 border-l-4 border-[#0c0705]" />
        <div className="pointer-events-none absolute -top-1 -right-1 w-6 h-6 rounded-tr-3xl border-t-4 border-r-4 border-[#0c0705]" />
        <div className="pointer-events-none absolute -bottom-1 -left-1 w-6 h-6 rounded-bl-3xl border-b-4 border-l-4 border-[#0c0705]" />
        <div className="pointer-events-none absolute -bottom-1 -right-1 w-6 h-6 rounded-br-3xl border-b-4 border-r-4 border-[#0c0705]" />

        <div className="tabletop-surface rounded-2xl border-2 border-[#140c08] p-2.5 sm:p-3.5 space-y-3">
          {/* ============ TOP ROW: CAIN (GREEN MAT) & JUDAS (YELLOW MAT) ============ */}
          <div className="grid md:grid-cols-2 gap-3">
            <BotMatPanel
              seat={board.seats.cain}
              isActive={board.activeSeat === 'cain'}
              lang={lang}
              tutorialId="seat-cain"
              theme="green"
              highlighted={spotlight === 'seat-cain'}
              onInspect={(card, inst) => setInspected({ card, instance: inst })}
            />
            <BotMatPanel
              seat={board.seats.judas}
              isActive={board.activeSeat === 'judas'}
              lang={lang}
              tutorialId="seat-judas"
              theme="yellow"
              highlighted={spotlight === 'seat-judas'}
              onInspect={(card, inst) => setInspected({ card, instance: inst })}
            />
          </div>

          {/* ============ MIDDLE STRIP (TTS LAYOUT): SHOP (LEFT) | LOOT & ROOM (CENTER) | MONSTERS (RIGHT) ============ */}
          <div data-tutorial-id="center-table" className="space-y-2.5">
            {/* Live LIFO Stack floats right above/over the center strip when active */}
            <StackOverlay
              stack={board.stack}
              prioritySeat={board.prioritySeat}
              lang={lang}
              onPassPriority={() => dispatchAction('PASS_PRIORITY')}
              highlightPass={spotlight === 'pass-priority-btn'}
            />

            <div className="grid xl:grid-cols-12 gap-3 items-stretch">
              {/* LEFT BOARD: SHOP / TREASURE (Treasure Deck on far left + Shop Slots to the right) */}
              <div className="xl:col-span-4 tts-shop-board rounded-xl p-2.5 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="isaac-section-tag text-[11px] text-[#ffd86b]">
                    {t(UI.shopZone, lang)}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#2a180d]/90 border border-[#d6a34f]/40 text-[#ffe3a3] font-isaac font-bold text-[9px]">
                    10¢
                  </span>
                </div>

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
                  {Array.from({ length: emptyShopSlots }).map((_, idx) => (
                    <div
                      key={`shop-empty-${idx}`}
                      className="hidden sm:flex w-[74px] h-[102px] rounded-lg border border-dashed border-[#c7995a]/35 bg-black/20 items-center justify-center text-[9px] font-isaac font-bold text-[#c7995a]/45"
                    >
                      SLOT
                    </div>
                  ))}
                </div>
              </div>

              {/* CENTER BOARD (LIGHT PARCHMENT TTS CENTER): ROOM + LOOT DECK IN THE MIDDLE + BONUS SOULS */}
              <div className="xl:col-span-4 tts-center-board rounded-xl p-2.5 flex flex-col justify-between gap-2 text-[#1a110d]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-isaac font-bold text-[11px] uppercase tracking-wider text-[#4a321d]">
                    {t(UI.decks.loot, lang)} · {t(UI.roomZone, lang)}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#2b1f16] text-[#9de6ff] font-isaac font-bold text-[9px]">
                    {t(UI.bonusSoulsZone, lang)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-around gap-2.5 py-0.5">
                  {/* Active Room */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[9px] font-isaac font-bold uppercase text-[#593c23]">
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
                    {spotlight === 'discard-room-btn' && (
                      <button
                        type="button"
                        data-tutorial-id="discard-room-btn"
                        onClick={() => dispatchAction('DISCARD_ROOM')}
                        className="fs-btn bg-[#c94a38] text-white px-2.5 py-1 rounded-lg text-[10px] flex items-center gap-1 tutorial-target mt-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{t(UI.discardRoomBtn, lang)}</span>
                      </button>
                    )}
                  </div>

                  {/* LOOT DECK RIGHT IN THE CENTER OF THE TABLE (like TTS!) */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[9px] font-isaac font-bold uppercase text-[#204c63]">
                      {t(UI.decks.loot, lang)}
                    </span>
                    <RealDeckPile
                      kind="loot"
                      count={board.lootDeckCount}
                      label={t(UI.decks.loot, lang)}
                      size="sm"
                      tutorialId="loot-deck"
                      highlighted={spotlight === 'loot-deck'}
                      onClick={() => dispatchAction('LOOT_STEP')}
                    />
                  </div>

                  {/* Bonus Souls */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[9px] font-isaac font-bold uppercase text-[#1e4f63]">
                      {t(UI.bonusSoulsZone, lang)}
                    </span>
                    <div className="flex items-center gap-1">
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

              {/* RIGHT BOARD: MONSTERS (Monster Slots on left + Monster Deck on far right, like TTS!) */}
              <div className="xl:col-span-4 tts-monster-board rounded-xl p-2.5 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="isaac-section-tag text-[11px] text-[#ff9e9e]">
                      {t(UI.monsterZone, lang)} ({board.monsterSlots.length})
                    </span>
                    {/* Decorative TTS purple monster hearts strip */}
                    <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] text-[#a655d9]/80">
                      💜💜💜
                    </span>
                  </div>
                  {board.monsterSlots.some((s) => s.indomitableExpanded) && (
                    <span className="px-1.5 py-0.5 rounded bg-[#9c252b] text-[#ffd86b] font-isaac font-bold text-[9px]">
                      INDOMITABLE +1
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  {Array.from({ length: emptyMonsterSlots }).map((_, idx) => (
                    <div
                      key={`mon-empty-${idx}`}
                      className="hidden sm:flex w-[74px] h-[102px] rounded-lg border border-dashed border-[#a6424a]/35 bg-black/25 items-center justify-center text-[9px] font-isaac font-bold text-[#a6424a]/45"
                    >
                      SLOT
                    </div>
                  ))}

                  {board.monsterSlots.map((slot) => {
                    const topCard = slot.cards[slot.cards.length - 1];
                    if (!topCard) return null;
                    const slotId = `monster-slot-${slot.slotIndex}`;
                    const isInCombat = board.combatTargetSlot === slot.slotIndex;
                    return (
                      <div key={slot.slotIndex} className="relative">
                        {isInCombat && (
                          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 px-1.5 py-0.5 rounded-full bg-[#c9292f] border border-[#140c08] text-white font-isaac font-bold text-[9px]">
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

                  {/* Monster Deck on the far right, matching TTS */}
                  <RealDeckPile
                    kind="monster"
                    count={board.monsterDeckCount}
                    label={t(UI.decks.monster, lang)}
                    size="xs"
                    tutorialId="monster-deck"
                    highlighted={spotlight === 'monster-deck'}
                    onClick={() => dispatchAction('ATTACK_MONSTER_DECK')}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ============ BOTTOM ROW: YOU / ISAAC (BLUE MAT) & MAGGY (RED MAT) ============ */}
          <div className="grid xl:grid-cols-12 gap-3 items-stretch">
            {/* BOTTOM-LEFT: YOU (ISAAC) BLUE PLAYMAT */}
            <div
              className={`xl:col-span-8 rounded-xl p-3 border-2 transition-all tts-mat-blue flex flex-col justify-between gap-2.5 ${
                board.activeSeat === 'player'
                  ? 'ring-2 ring-[#ffd24c] shadow-[0_0_20px_rgba(255,210,76,0.35)]'
                  : ''
              }`}
            >
              {/* Player HUD + Turn Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/15">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="isaac-section-tag text-sm text-[#9bd0ff]">
                    {t(player.name, lang)}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#102642] border border-[#5ca3f5]/50 text-[#d4ebff] font-isaac font-bold text-[11px]">
                    {lang === 'pt-BR' ? `Rodada ${board.turnNumber}` : `Round ${board.turnNumber}`}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#ffd24c] text-[#140c08] font-isaac font-bold text-[11px]">
                    {t(PHASE_LABELS[board.phase], lang)}
                  </span>

                  <div className="flex items-center gap-1.5 text-xs font-isaac font-bold text-[#fff3e0]">
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#4a181c] border border-[#d92b36]">
                      <IconHeart className="w-3.5 h-3.5" /> {player.hp}/{player.maxHp}
                    </span>
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#202d3d] border border-[#8fb2d9]">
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

              {/* Player Board: Character + Items + Claimed Souls Track */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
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
                </div>

                {/* Right side of Blue Mat: Soul cards or 4-Soul Track */}
                <div className="flex items-center gap-2 shrink-0 pl-2 border-l border-[#5ca3f5]/30">
                  {player.souls.length > 0 && (
                    <div className="flex items-center -space-x-6">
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
                  )}
                  <TtsSoulTrack souls={playerSouls} theme="blue" />
                </div>
              </div>
            </div>

            {/* BOTTOM-RIGHT: MAGGY (RED MAT) */}
            <div className="xl:col-span-4 flex flex-col">
              <div className="flex-1 flex flex-col [&>div]:flex-1">
                <BotMatPanel
                  seat={board.seats.maggy}
                  isActive={board.activeSeat === 'maggy'}
                  lang={lang}
                  tutorialId="seat-maggy"
                  theme="red"
                  highlighted={spotlight === 'seat-maggy'}
                  onInspect={(card, inst) => setInspected({ card, instance: inst })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ FLOATING PLAYER HAND ZONE (LIKE TTS HAND AT BOTTOM OF SCREEN) ============ */}
      <div className="rounded-2xl bg-[#16100c]/90 border-2 border-[#3f84d6]/55 px-3.5 py-2.5 shadow-xl">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="isaac-section-tag text-xs text-[#9bd0ff]">
            {t(UI.yourHand, lang)} ({player.hand.length}/10)
          </span>
          {board.logs[0] && (
            <span className="text-[11px] sm:text-xs text-[#d6c0a8] font-semibold truncate">
              {t(board.logs[0].text, lang)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 min-h-[116px]">
          {player.hand.length === 0 ? (
            <span className="text-xs text-[#9c846f] italic font-semibold">
              {lang === 'pt-BR' ? 'Nenhuma carta na mão.' : 'No cards in hand.'}
            </span>
          ) : (
            player.hand.map((cardInst) => {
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
            })
          )}
        </div>
      </div>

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
