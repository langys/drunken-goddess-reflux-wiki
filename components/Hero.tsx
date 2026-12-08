import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { siteConfig } from '@/config/site.config';
import { cn } from '@/lib/utils';

type HubKey = keyof typeof siteConfig.hubs;
export type HeroShortcut = { label: string; description?: string; href: string };

/**
 * Home hero: brand identity, live search, official showcase visual, and a 4-card
 * tactical guide launcher resolved from real locale content.
 */
export function Hero({
  locale,
  hubs,
  featuredGuides = [],
  quickTopics = [],
  launchHref,
}: {
  locale?: string;
  hubs?: HubKey[];
  featuredGuides?: HeroShortcut[];
  quickTopics?: HeroShortcut[];
  launchHref?: string;
}) {
  const t = useTranslations();
  const image = siteConfig.heroImage;
  const prefix = locale && locale !== siteConfig.defaultLocale ? `/${locale}` : '';
  const tagline = t.has('hero.tagline') ? t('hero.tagline') : siteConfig.tagline;

  const available = hubs ?? (Object.keys(siteConfig.hubs) as HubKey[]);
  const configured = (
    (siteConfig as { home?: { quickLinks?: string[] } }).home?.quickLinks ?? []
  ).filter((key): key is HubKey => key in siteConfig.hubs);
  const quickKeys = [...configured, ...available.filter((key) => !configured.includes(key))]
    .filter((key, index, all) => available.includes(key) && all.indexOf(key) === index)
    .slice(0, 4);

  const searchHref = `${prefix}/search`;
  const allGuidesHref = quickKeys[0] ? `${prefix}${siteConfig.hubs[quickKeys[0]].href}` : `${prefix}/guide`;
  const titleParts = siteConfig.fullName.endsWith(' Wiki')
    ? { base: siteConfig.fullName.slice(0, -5), suffix: 'Wiki' }
    : { base: siteConfig.fullName, suffix: '' };

  return (
    <section className="full-bleed relative isolate overflow-hidden border-b border-border bg-background">
      {/* Subtle Pandemonium crimson glow + masked background ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(60%_75%_at_78%_20%,hsl(var(--primary)/0.16),transparent_70%)]"
      />
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover object-center opacity-[0.06] dark:opacity-[0.14] [mask-image:radial-gradient(ellipse_at_75%_35%,#000_10%,transparent_72%)]"
        />
      )}

      <div className="home-hero-frame">
        <div className="home-hero-inner">
          <div className="home-hero-top">
            <div className="min-w-0">
              {t.has('hero.launchBadge') && (
                launchHref ? (
                  <Link
                    href={launchHref}
                    className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition hover:border-primary/50 hover:bg-primary/15"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                    <span>{t('hero.launchBadge')}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    <span>{t('hero.launchBadge')}</span>
                  </div>
                )
              )}

              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
                {titleParts.base}
                {titleParts.suffix && (
                  <>
                    {' '}
                    <span className="text-primary">{titleParts.suffix}</span>
                  </>
                )}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {tagline}
              </p>

              <form action={searchHref} method="get" role="search" className="home-search-form mt-5">
                <label htmlFor="home-search-query" className="sr-only">
                  {t('home.searchLabel')}
                </label>
                <div className="home-search-field">
                  <svg
                    className="home-search-icon"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    id="home-search-query"
                    name="q"
                    type="search"
                    required
                    minLength={2}
                    maxLength={200}
                    placeholder={t('home.searchPlaceholder')}
                    autoComplete="off"
                    spellCheck={false}
                    className="home-search-input"
                  />
                </div>
                <button type="submit" className="home-search-submit">
                  <span>{t('home.searchSubmit')}</span>
                  <span aria-hidden="true" className="ml-1.5">→</span>
                </button>
              </form>

              {quickTopics.length > 0 && (
                <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                  <span className="font-medium text-muted-foreground">
                    {t.has('hero.popularLabel') ? t('hero.popularLabel') : 'Popular:'}
                  </span>
                  {quickTopics.map((topic) => (
                    <Link
                      key={topic.href}
                      href={topic.href}
                      className="text-foreground/80 underline decoration-border underline-offset-4 transition hover:text-primary hover:decoration-primary"
                    >
                      {topic.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {image && (
              <div className="hidden lg:block">
                <div className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={siteConfig.fullName}
                    width={1920}
                    height={1080}
                    fetchPriority="high"
                    className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                  />
                  {t.has('hero.showcaseMeta') && (
                    <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                      {t('hero.showcaseMeta')}
                    </span>
                  )}
                  {t.has('hero.showcaseCaption') && (
                    <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-white/90">
                      {t('hero.showcaseCaption')}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {featuredGuides.length > 0 && (
            <nav aria-label={t('home.startHere')} className="mt-7 border-t border-border/60 pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {t.has('hero.jumpHeading') ? t('hero.jumpHeading') : t('home.startHere')}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  {quickKeys.map((key) => {
                    const hubLabel = t.has(`hubs.${key}.label`) ? t(`hubs.${key}.label`) : siteConfig.hubs[key].label;
                    return (
                      <Link
                        key={key}
                        href={`${prefix}${siteConfig.hubs[key].href}`}
                        className="font-medium text-muted-foreground transition hover:text-primary"
                      >
                        {hubLabel}
                      </Link>
                    );
                  })}
                  <span aria-hidden="true" className="text-border">|</span>
                  <Link href={allGuidesHref} className="font-semibold text-primary transition hover:underline underline-offset-4">
                    {t.has('hero.allGuides') ? t('hero.allGuides') : 'All guides'} →
                  </Link>
                </div>
              </div>

              <div className="home-guide-grid">
                {featuredGuides.map((guide) => (
                  <Link key={guide.href} href={guide.href} className="group home-guide-link">
                    <span className="home-guide-title">
                      <span>{guide.label}</span>
                      <span aria-hidden="true" className="text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </span>
                    {guide.description && (
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {guide.description}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Thumbnail for a guide card or article header.
 *
 * Uses explicitly selected images. Listings show thumbnails only when every
 * guide in the group has one; arbitrary gallery shots do not explain the topic.
 *
 * `image` points at the page's social card (`/images/og/…`), which has the page
 * title painted onto the artwork. Rendering that beside the card heading or the
 * `<h1>` printed every title twice, so the `card/` variant — the same artwork
 * with no painted title — is preferred for anything drawn inside the page. The
 * painted version stays in `og:image`, where the picture is the whole message.
 */
export function displayImage(image: string | undefined): string | undefined {
  if (!image) return undefined;
  // Only generated social cards have a title-free sibling; a hand-picked image
  // or a hot-linked Steam URL is used exactly as given.
  const match = image.match(/^(.*)\/images\/og\/(.+)$/);
  return match ? `${match[1]}/images/card/${match[2]}` : image;
}

export function guideImage(image: string | undefined, key?: string): string | undefined {
  if (image) return displayImage(image);
  if (!key) return undefined;
  const shots = siteConfig.media.screenshots;
  if (shots.length === 0) return undefined;
  let hash = 0;
  for (let index = 0; index < key.length; index += 1) {
    hash = (hash * 31 + key.charCodeAt(index)) % 100000;
  }
  return shots[hash % shots.length]?.url;
}

/** Keep each visible listing uniform without inventing covers for missing images. */
export function hasCompleteGuideImages(guides: readonly { image?: string; slug?: string }[]): boolean {
  return siteConfig.media.screenshots.length > 0 || (guides.length > 0 && guides.every((guide) => Boolean(guideImage(guide.image, guide.slug))));
}

export function GuideThumb({
  src,
  alt,
  className,
}: {
  src: string | undefined;
  alt: string;
  className?: string;
}) {
  if (!src) return null;
  return (
    <div className={cn('overflow-hidden rounded-lg bg-muted', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={640}
        height={360}
        loading="lazy"
        className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}
