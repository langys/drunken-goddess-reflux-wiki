'use client';

import Link from 'next/link';

export type IndexGroup = {
  label: string;
  href: string;
  active?: boolean;
  guides: { title: string; href: string }[];
};

export function ReadingIndex({
  groups,
  title,
  currentHref,
  browseSectionLabel,
  sticky = true,
}: {
  groups: IndexGroup[];
  title: string;
  currentHref: string;
  browseSectionLabel?: string;
  sticky?: boolean;
}) {
  return (
    <nav
      className={sticky ? 'reading-index' : 'reading-index reading-index--static'}
      aria-label={title}
      data-pagefind-ignore=""
    >
      <p className="reading-rail-title">{title}</p>
      <div className="reading-index-scroll">
        {groups.map((group) => {
          const isCurrentHub = group.href === currentHref;
          return (
            <details key={group.href} className="reading-index-group" open={group.active || isCurrentHub}>
              <summary>
                <span aria-hidden="true" className="reading-index-chevron">▸</span>
                <Link
                  href={group.href}
                  aria-current={isCurrentHub ? 'page' : undefined}
                  className="category-title-link"
                  onClick={(event) => event.stopPropagation()}
                >
                  {group.label}
                </Link>
                <span className="reading-index-count">{group.guides.length}</span>
              </summary>
              <ul>
                {browseSectionLabel && (
                  <li>
                    <Link href={group.href} className="reading-index-silo-link">
                      {browseSectionLabel}
                    </Link>
                  </li>
                )}
                {group.guides.map((guide) => (
                  <li key={guide.href}>
                    <Link href={guide.href} aria-current={guide.href === currentHref ? 'page' : undefined}>
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </nav>
  );
}
