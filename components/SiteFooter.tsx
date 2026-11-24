import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { siteConfig } from '@/config/site.config';
import { getAllGuides } from '@/lib/content';

export function SiteFooter({ locale }: { locale: string }) {
  const t = useTranslations();
  const prefix = locale === siteConfig.defaultLocale ? '' : `/${locale}`;
  const year = new Date().getFullYear();

  // Hubs without a single article in this locale are empty pages; leaving them
  // out of the footer keeps a partial translation from linking to dead sections.
  const guides = getAllGuides(locale);
  const footerHubs = (Object.keys(siteConfig.hubs) as Array<keyof typeof siteConfig.hubs>).filter((key) =>
    guides.some((guide) => guide.hub === key),
  );

  // Key topics matching featured pre-release articles
  const keyTopics: Array<{ label: string; href: string }> = [];
  for (const topic of siteConfig.footerKeyTopics || []) {
    const guide = guides.find((g) => g.slug === topic.slug);
    if (guide) {
      keyTopics.push({
        label: topic.label,
        href: guide.href,
      });
    }
  }

  const steamAppId = siteConfig.external.store?.match(/\/app\/(\d+)/)?.[1];
  const storeButtonText = steamAppId
    ? t.has('footer.steamStoreButton')
      ? t('footer.steamStoreButton', { appId: steamAppId })
      : `Steam Store Page (App ${steamAppId}) →`
    : siteConfig.external.storeLabel || 'Steam Store Page →';

  const developer = siteConfig.developer || 'WHO YOU';
  const publisher = siteConfig.publisher || 'Alliance Arts';

  const aboutText = t.has('footer.aboutText')
    ? t('footer.aboutText', {
        name: siteConfig.name,
        developer,
        publisher,
      })
    : `Independent fan-made companion and strategy guide for ${siteConfig.name}, the psychological Russian roulette demon drinking game developed by ${developer} and published by ${publisher}.`;

  const disclaimer = t.has('footer.disclaimer')
    ? t('footer.disclaimer', {
        year,
        domain: siteConfig.domain,
        developer,
        publisher,
      })
    : `© ${year} ${siteConfig.domain}. Not affiliated with ${developer} or ${publisher}. All game assets © ${developer}.`;

  const legalLinks = [
    { href: '/about', label: t.has('footer.about') ? t('footer.about') : 'About Us' },
    { href: '/contact', label: t.has('footer.contact') ? t('footer.contact') : 'Contact' },
    { href: '/privacy', label: t.has('footer.privacy') ? t('footer.privacy') : 'Privacy Policy' },
    { href: '/terms', label: t.has('footer.terms') ? t('footer.terms') : 'Terms of Service' },
    { href: '/sitemap.xml', label: t.has('footer.sitemap') ? t('footer.sitemap') : 'Sitemap', external: true },
    { href: `${prefix}/search`, label: t.has('footer.search') ? t('footer.search') : 'Search' },
  ];

  return (
    <footer
      data-pagefind-ignore=""
      data-site-footer=""
      className="mt-16 border-t border-border bg-muted/30 py-12 text-xs text-muted-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link
              href={prefix || '/'}
              className="mb-3 block text-sm font-bold text-foreground transition hover:text-primary"
              aria-label={`${siteConfig.fullName} Home`}
            >
              {siteConfig.fullName}
            </Link>
            <p className="leading-relaxed text-muted-foreground">
              {aboutText}
            </p>
          </div>

          <div>
            <div className="mb-3 text-sm font-bold text-foreground">
              {t.has('footer.silosTitle') ? t('footer.silosTitle') : 'Silos & Hubs'}
            </div>
            <ul className="space-y-2">
              {footerHubs.map((key) => {
                const hub = siteConfig.hubs[key];
                const hubLabel = t.has(`hubs.${key}.label`) ? t(`hubs.${key}.label`) : hub.label;
                return (
                  <li key={key}>
                    <Link href={`${prefix}${hub.href}`} className="transition hover:text-primary">
                      {hubLabel}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-sm font-bold text-foreground">
              {t.has('footer.keyTopicsTitle') ? t('footer.keyTopicsTitle') : 'Pre-Release Key Topics'}
            </div>
            <ul className="space-y-2">
              {keyTopics.map((topic) => (
                <li key={topic.href}>
                  <Link href={topic.href} className="transition hover:text-primary">
                    {topic.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-sm font-bold text-foreground">
              {t.has('footer.verificationTitle') ? t('footer.verificationTitle') : 'Official Verification'}
            </div>
            <p className="mb-3 leading-relaxed text-muted-foreground">
              {t.has('footer.verificationNote')
                ? t('footer.verificationNote')
                : 'Verified against Steam updates, developer patch notes & official announcements.'}
            </p>
            {siteConfig.external.store && (
              <a
                href={siteConfig.external.store}
                target="_blank"
                rel="noopener nofollow"
                className="inline-block rounded bg-primary/10 border border-primary/30 px-3 py-1.5 font-medium text-primary transition hover:bg-primary/20"
              >
                {storeButtonText}
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 sm:flex-row text-muted-foreground">
          <p>{disclaimer}</p>
          <div className="flex flex-wrap items-center gap-4">
            {legalLinks.map((item) =>
              item.external ? (
                <a key={item.href} href={item.href} className="transition hover:underline hover:text-primary">
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href} className="transition hover:underline hover:text-primary">
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
