'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { OddsCalculatorConfig } from '@/lib/content';

/**
 * Interactive multi-slot pool & multiplier calculator driven by article frontmatter.
 * Game-agnostic: presets, modifiers, unit label, and cap are defined in markdown.
 */
export function OddsCalculator({ config }: { config: OddsCalculatorConfig }) {
  const t = useTranslations('tools');
  const [presetIdx, setPresetIdx] = useState(0);
  const [activeMods, setActiveMods] = useState<Record<string, boolean>>({});

  const preset = config.presets[presetIdx] ?? config.presets[0];
  if (!preset) return null;

  const toggleMod = (id: string) =>
    setActiveMods((prev) => ({ ...prev, [id]: !prev[id] }));

  const totalFactor = config.modifiers.reduce(
    (acc, mod) => (activeMods[mod.id] ? acc * mod.factor : acc),
    1,
  );

  const slots = preset.values.map((base, idx) => {
    const raw = base * totalFactor;
    const effective = Math.min(config.cap, raw);
    return { index: idx + 1, base, effective, capped: raw >= config.cap };
  });

  const anyCapped = slots.some((s) => s.capped);
  const safeCount = slots.filter((s) => s.effective <= 3).length;
  const safePct = Math.round((safeCount / Math.max(slots.length, 1)) * 100);

  return (
    <section
      className="my-8 rounded-xl border border-border bg-card/85 p-5 shadow-sm"
      aria-label={config.heading}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="!mt-0 text-lg font-bold tracking-tight text-foreground">{config.heading}</h2>
          {config.subtitle && (
            <p className="mt-1 text-xs text-muted-foreground">{config.subtitle}</p>
          )}
        </div>
        <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-semibold text-foreground">
          ×{totalFactor}
        </span>
      </div>

      {/* Pool presets */}
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t('presetLabel')}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {config.presets.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                idx === presetIdx
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Modifiers */}
      {config.modifiers.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t('modifiersLabel')}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {config.modifiers.map((mod) => {
              const on = Boolean(activeMods[mod.id]);
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleMod(mod.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    on
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {mod.label} (×{mod.factor})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Results grid */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {slots.map((slot) => (
          <div
            key={slot.index}
            className={`rounded-lg border p-3.5 text-center ${
              slot.capped
                ? 'border-primary bg-primary/10'
                : slot.effective >= 9
                  ? 'border-amber-500/40 bg-amber-500/5'
                  : 'border-border bg-background/70'
            }`}
          >
            <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              #{slot.index} · {t('baseLabel')} {slot.base}
            </div>
            <div className="mt-1 text-2xl font-extrabold text-foreground">
              {slot.effective} <span className="text-xs font-semibold text-muted-foreground">{config.unitLabel}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/70 bg-background/60 px-3.5 py-2.5 text-xs">
        <span className="text-muted-foreground">
          {t('safePickOdds')}: <strong className="text-foreground">{safePct}%</strong> ({safeCount}/{slots.length})
        </span>
        {anyCapped && config.capLabel && (
          <span className="font-semibold text-primary">{config.capLabel}</span>
        )}
      </div>
    </section>
  );
}
