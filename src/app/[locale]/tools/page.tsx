import type { Metadata } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { FaqSection, PostList, faqLd } from '@/components/Guide';
import { listCopy, postLinks } from '@/content/site-faq';
import SiteFooter from '@/components/SiteFooter';
import ToolFilter from '@/components/ToolFilter';
import { locales } from '@/i18n/config';
import { SEO_DATE, SITE, SITE_ID, toolsSeo, jsonLdScript } from '@/lib/seo';
import { CATEGORIES, getToolsByCategory, type ToolCategory } from '@/tools/registry';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = toolsSeo(locale);
  const alt = locale === 'ko' ? 'HandyTools - 무료 온라인 도구 모음' : 'HandyTools - free online tools';
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${locale}/tools`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/tools`])), 'x-default': `/en/tools` } },
    openGraph: { title, description, url: `${SITE}/${locale}/tools`, type: 'website', images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: '/og-image.png', alt }] },
  };
}

export default async function ToolsIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ToolsIndex locale={locale} />;
}

function ToolsIndex({ locale }: { locale: string }) {
  const t = useTranslations();
  const copy = listCopy(locale);
  const activeCategories = Object.keys(CATEGORIES)
    .map((category) => ({ category, tools: getToolsByCategory(category as ToolCategory) }))
    .filter((section) => section.tools.length > 0);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto flex max-w-6xl items-center justify-between p-4">
          <Link href={`/${locale}`} className="text-2xl font-bold text-emerald-600">
            HandyTools
          </Link>
          <Link href={`/${locale}`} className="text-sm text-slate-600 hover:text-slate-900">
            {t('nav.home')}
          </Link>
        </div>
      </header>

      <section className="container mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold tracking-tight">{copy.heading}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{copy.intro}</p>
        <ToolFilter label={t('nav.search')} empty={locale === 'ko' ? '맞는 도구가 없습니다.' : 'No matching tools.'} />

        <div id="categories" className="mt-8 space-y-8">
          {activeCategories.map(({ category, tools }) => (
            <section key={category} data-tool-section>
              <h2 className="mb-3 text-xl font-semibold">{t(`categories.${category}`)}</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => (
                  <Link
                    key={tool.slug}
                    data-tool={tool.slug}
                    href={`/${locale}/tools/${tool.slug}`}
                    className="rounded-lg border bg-white p-5 transition hover:border-emerald-400 hover:shadow"
                  >
                    <h3 className="font-semibold text-slate-900">{t(`tools.${tool.id}.name`)}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{t(`tools.${tool.id}.description`)}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
        <PostList title={t('ui.guides')} posts={postLinks(locale)} />
        <FaqSection title={t('ui.faq')} faq={copy.faq} />
      </section>
      <SiteFooter locale={locale} path="/tools" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${SITE}/${locale}/tools/#page`,
                url: `${SITE}/${locale}/tools/`,
                name: toolsSeo(locale).title,
                description: toolsSeo(locale).description,
                inLanguage: locale,
                dateModified: SEO_DATE,
                isPartOf: { '@id': SITE_ID },
                mainEntity: { '@type': 'ItemList', itemListElement: activeCategories.flatMap((s) => s.tools).map((tool, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/${locale}/tools/${tool.slug}/`, name: t(`tools.${tool.id}.name`) })) },
              },
              faqLd(`${SITE}/${locale}/tools/`, locale, copy.faq),
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: t('nav.home'), item: `${SITE}/${locale}/` },
                  { '@type': 'ListItem', position: 2, name: t('nav.tools'), item: `${SITE}/${locale}/tools/` },
                ],
              },
            ],
          }),
        }}
      />
    </main>
  );
}
