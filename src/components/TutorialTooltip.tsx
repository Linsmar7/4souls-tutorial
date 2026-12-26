import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Lang, MatchStep } from '../types/game';
import { t, UI } from '../data/i18n';
import { ArrowRight, Sparkles } from 'lucide-react';

interface TutorialTooltipProps {
  step: MatchStep;
  stepIndex: number;
  totalSteps: number;
  lang: Lang;
  onContinue: () => void;
  specialButton?: React.ReactNode;
}

interface Pos {
  top: number;
  left: number;
  centered: boolean;
}

/**
 * Anchored floating tooltip that pauses the tabletop match and points cleanly
 * next to the highlighted element (with automatic viewport clamping).
 */
export const TutorialTooltip: React.FC<TutorialTooltipProps> = ({
  step,
  stepIndex,
  totalSteps,
  lang,
  onContinue,
  specialButton,
}) => {
  const tipRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<Pos>({ top: 88, left: 20, centered: true });

  const recompute = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const box = tipRef.current;
    const w = box ? box.offsetWidth : Math.min(360, vw - 24);
    const h = box ? box.offsetHeight : 170;

    if (step.preferredSide === 'center' || !step.anchorId || vw < 768) {
      // On mobile or explicit center pause, dock cleanly at bottom-center or top-center
      setPos({
        top: Math.max(70, Math.min(vh - h - 14, step.preferredSide === 'center' ? (vh - h) / 2 : 70)),
        left: Math.max(12, (vw - w) / 2),
        centered: true,
      });
      return;
    }

    const target = document.querySelector(`[data-tutorial-id="${step.anchorId}"]`) as HTMLElement | null;
    if (!target) {
      setPos({ top: 76, left: Math.max(12, (vw - w) / 2), centered: true });
      return;
    }

    const r = target.getBoundingClientRect();
    const gap = 14;

    const overlaps = (top: number, left: number) =>
      !(left + w <= r.left - 4 || left >= r.right + 4 || top + h <= r.top - 4 || top >= r.bottom + 4);

    const clamp = (top: number, left: number) => ({
      top: Math.max(66, Math.min(vh - h - 12, top)),
      left: Math.max(12, Math.min(vw - w - 12, left)),
    });

    const pref = step.preferredSide ?? 'right';
    const order: ('top' | 'bottom' | 'left' | 'right')[] = [
      pref,
      ...(['top', 'right', 'left', 'bottom'] as const).filter((s) => s !== pref),
    ];

    const candidates = order.map((side) => {
      if (side === 'top') return clamp(r.top - h - gap, r.left + r.width / 2 - w / 2);
      if (side === 'bottom') return clamp(r.bottom + gap, r.left + r.width / 2 - w / 2);
      if (side === 'left') return clamp(r.top + r.height / 2 - h / 2, r.left - w - gap);
      return clamp(r.top + r.height / 2 - h / 2, r.right + gap);
    });

    const best = candidates.find((c) => !overlaps(c.top, c.left)) ?? {
      top: 70,
      left: Math.max(12, vw - w - 16),
    };

    setPos({ top: best.top, left: best.left, centered: false });
  };

  useLayoutEffect(() => {
    if (step.anchorId && step.preferredSide !== 'center') {
      const el = document.querySelector(`[data-tutorial-id="${step.anchorId}"]`);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.top < 70 || r.bottom > window.innerHeight - 20) {
          el.scrollIntoView({ behavior: 'auto', block: 'center' });
        }
      }
    }
    recompute();
    const t1 = setTimeout(recompute, 60);
    const t2 = setTimeout(recompute, 260);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.id, lang]);

  useEffect(() => {
    window.addEventListener('resize', recompute);
    window.addEventListener('scroll', recompute, true);
    return () => {
      window.removeEventListener('resize', recompute);
      window.removeEventListener('scroll', recompute, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.id]);

  const isContinueOnly = step.expectedAction === 'CONTINUE';

  return (
    <div
      ref={tipRef}
      style={{ top: pos.top, left: pos.left }}
      className="fixed z-40 w-[min(365px,calc(100vw-24px))] parchment-panel rounded-2xl p-3.5 sm:p-4 text-[#1a110d] transition-[top,left] duration-200 animate-stack-in"
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#a85c10] shrink-0" />
          <h3 className="font-isaac font-bold text-sm sm:text-base text-[#3d1a0d] leading-tight">
            {t(step.title, lang)}
          </h3>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#241711] text-[#ffd24c] font-isaac font-bold text-[10px] shrink-0">
          {stepIndex + 1}/{totalSteps}
        </span>
      </div>

      <p className="text-xs sm:text-sm font-semibold text-[#26170f] leading-relaxed">
        {t(step.body, lang)}
      </p>

      {step.tip && (
        <div className="mt-2 rounded-lg bg-[#241711]/10 border border-[#1a110d]/20 px-2.5 py-1.5 text-[11px] font-semibold text-[#472814] leading-snug">
          💡 {t(step.tip, lang)}
        </div>
      )}

      {specialButton && <div className="mt-2.5">{specialButton}</div>}

      {isContinueOnly && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            data-tutorial-id="continue-tooltip-btn"
            onClick={onContinue}
            className="fs-btn bg-[#ffd24c] text-[#1a110d] px-4 py-1.5 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 tutorial-target"
          >
            <span>{step.ctaLabel ? t(step.ctaLabel, lang) : t(UI.continueBtn, lang)}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
