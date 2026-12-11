'use client';

import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { ChecklistConfig } from '@/lib/content';

/**
 * Interactive local-storage progress checklist driven purely by article frontmatter.
 * Game-agnostic: all items, categories, and warning rules come from content markdown.
 */
export function ChecklistTracker({ config }: { config: ChecklistConfig }) {
  const t = useTranslations('tools');
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(config.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        if (parsed && typeof parsed === 'object') setChecked(parsed);
      }
    } catch {
      // Ignore storage access errors in private browsing.
    }
  }, [config.storageKey]);

  const persist = (next: Record<string, boolean>) => {
    setChecked(next);
    try {
      localStorage.setItem(config.storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  };

  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    persist(next);
  };

  const resetAll = () => persist({});

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const item of config.items) {
      if (item.category) seen.add(item.category);
    }
    return Array.from(seen);
  }, [config.items]);

  const total = config.items.length;
  const doneCount = config.items.filter((item) => checked[item.id]).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  const visibleItems =
    activeCategory === 'ALL'
      ? config.items
      : config.items.filter((item) => item.category === activeCategory);

  const showWarning = useMemo(() => {
    if (!config.warningRule) return false;
    const missingRequired = config.warningRule.requireIds.some((id) => !checked[id]);
    const triggered = config.warningRule.triggerIds.some((id) => checked[id]);
    return missingRequired && triggered;
  }, [checked, config.warningRule]);

  return (
    <section
      className="my-8 rounded-xl border border-border bg-card/85 p-5 shadow-sm"
      aria-label={config.heading}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="!mt-0 text-lg font-bold tracking-tight text-foreground">{config.heading}</h2>
          {config.subtitle && (
            <p className="mt-1 text-xs text-muted-foreground">{config.subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            {doneCount} / {total} ({pct}%)
          </span>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
            >
              {t('reset')}
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Category filters */}
      {categories.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={config.heading}>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'ALL'}
            onClick={() => setActiveCategory('ALL')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              activeCategory === 'ALL'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
            }`}
          >
            {t('allCategories')} ({total})
          </button>
          {categories.map((cat) => {
            const count = config.items.filter((i) => i.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Optional prerequisite warning */}
      {showWarning && config.warningRule && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200 dark:text-amber-200 light:text-amber-900"
        >
          <span className="font-semibold text-amber-500">{t('warningLabel')}: </span>
          <span className="text-foreground">{config.warningRule.message}</span>
        </div>
      )}

      {/* Checklist items */}
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {visibleItems.map((item) => {
          const isDone = Boolean(checked[item.id]);
          return (
            <li key={item.id}>
              <label
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 transition ${
                  isDone
                    ? 'border-primary/35 bg-primary/5'
                    : 'border-border/80 bg-background/70 hover:border-primary/35'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggle(item.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--primary))]"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`text-sm font-semibold ${
                        isDone ? 'text-muted-foreground line-through' : 'text-foreground'
                      }`}
                    >
                      {item.title}
                    </span>
                    {item.category && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        {item.category}
                      </span>
                    )}
                  </span>
                  {item.hint && (
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                      {item.hint}
                    </span>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-[11px] text-muted-foreground">{t('savedLocally')}</p>
    </section>
  );
}
