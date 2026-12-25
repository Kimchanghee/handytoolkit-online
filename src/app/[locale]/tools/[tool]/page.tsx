import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import nextDynamic from 'next/dynamic';
import Link from 'next/link';
import { TOOLS, getToolBySlug } from '@/tools/registry';
import { locales, type Locale } from '@/i18n/config';
import { FaqSection, PostList, faqLd } from '@/components/Guide';
import { postLinks } from '@/content/site-faq';
import { TOOL_LINKS, toolGuide } from '@/content/tool-guides';
import SiteFooter from '@/components/SiteFooter';
import SafeInlineSponsored from '@/components/SafeInlineSponsored';
import { ORG_ID, SEO_DATE, SITE, SITE_ID, toolSeo, jsonLdScript } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string; tool: string }>;
}

export const dynamic = 'force-dynamic';

// Used by the static export (STATIC_EXPORT=1 scripts/export-static.mjs, which switches dynamic to force-static)
export async function generateStaticParams() {
  return locales.flatMap((locale) => TOOLS.map((tool) => ({ locale, tool: tool.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, tool } = await params;
  const meta = getToolBySlug(tool);
  if (!meta) return {};
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://handytoolkit.online';
  let name = '';
  let description = '';
  try {
    name = t(`tools.${meta.id}.name`);
    description = t(`tools.${meta.id}.description`);
  } catch {
    name = meta.slug.replace(/-/g, ' ');
    description = `Free online ${name}. Browser-only, no signup required.`;
  }
  const seo = toolSeo(locale, tool);
  if (seo) {
    return {
      title: { absolute: seo.title },
      description: seo.description,
      alternates: { canonical: `/${locale}/tools/${tool}`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/tools/${tool}`])), 'x-default': `/en/tools/${tool}` } },
      openGraph: { title: seo.title, description: seo.description, url: `${baseUrl}/${locale}/tools/${tool}`, type: 'website', images: [{ url: "/og-image.png", width: 1200, height: 630, type: "image/png", alt: locale === 'ko' ? 'HandyTools - 무료 온라인 도구 모음' : 'HandyTools - free online tools' }] },
      twitter: { card: 'summary_large_image', title: seo.title, description: seo.description, images: [{ url: "/og-image.png", alt: locale === 'ko' ? 'HandyTools - 무료 온라인 도구 모음' : 'HandyTools - free online tools' }] },
    };
  }
  return {
    title: name,
    description,
    alternates: {
      canonical: `/${locale}/tools/${tool}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/tools/${tool}`])), 'x-default': `/en/tools/${tool}` },
    },
    openGraph: { title: name, description, url: `${baseUrl}/${locale}/tools/${tool}`, images: [{ url: "/og-image.png", width: 1200, height: 630, type: "image/png", alt: locale === 'ko' ? 'HandyTools - 무료 온라인 도구 모음' : 'HandyTools - free online tools' }] },
    twitter: { card: 'summary_large_image', title: name, description, images: [{ url: "/og-image.png", alt: locale === 'ko' ? 'HandyTools - 무료 온라인 도구 모음' : 'HandyTools - free online tools' }] },
  };
}

// 도구별 클라이언트 컴포넌트 동적 로드 (코드 스플리팅)
const TOOL_COMPONENTS: Record<string, ReturnType<typeof nextDynamic>> = {
  'json-formatter': nextDynamic(() => import('@/tools/json-formatter/JsonFormatter')),
  'qr-code-generator': nextDynamic(() => import('@/tools/qr-generator/QrGenerator')),
  'password-generator': nextDynamic(() => import('@/tools/password-generator/PasswordGenerator')),
  'base64-encoder-decoder': nextDynamic(() => import('@/tools/base64/Base64Tool')),
  'uuid-generator': nextDynamic(() => import('@/tools/uuid-generator/UuidGenerator')),
  'hash-generator': nextDynamic(() => import('@/tools/hash-generator/HashGenerator')),
  'color-converter': nextDynamic(() => import('@/tools/color-converter/ColorConverter')),
  'jwt-decoder': nextDynamic(() => import('@/tools/jwt-decoder/JwtDecoder')),
};

export default async function ToolPage({ params }: Props) {
  const { locale, tool } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const meta = getToolBySlug(tool);
  if (!meta) notFound();

  const Component = TOOL_COMPONENTS[tool];
  const guide = toolGuide(locale, tool);
  const links = TOOL_LINKS[tool];
  const t = await getTranslations({ locale });

  const related = links.tools.flatMap((slug) => getToolBySlug(slug) ?? []);

  let toolName = meta.slug.replace(/-/g, ' ');
  let toolDesc = '';
  try {
    toolName = t(`tools.${meta.id}.name`);
    toolDesc = t(`tools.${meta.id}.description`);
  } catch {}

  const seo = toolSeo(locale, tool);
  // One array feeds both the visible FAQ and the FAQPage JSON-LD.
  const faq = [...(seo?.faq ?? []), ...(guide?.faq ?? [])];
  const pageUrl = `${SITE}/${locale}/tools/${tool}/`;
  const ld = seo ? {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'SoftwareApplication', '@id': `${pageUrl}#app`, name: toolName, url: pageUrl, description: seo.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', inLanguage: locale, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' }, isPartOf: { '@id': SITE_ID }, publisher: { '@id': ORG_ID }, dateModified: SEO_DATE },
      faqLd(pageUrl, locale, faq),
      { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'HandyTools', item: `${SITE}/${locale}/` }, { '@type': 'ListItem', position: 2, name: t('nav.tools'), item: `${SITE}/${locale}/tools/` }, { '@type': 'ListItem', position: 3, name: toolName, item: pageUrl } ] },
    ],
  } : null;

  return (
    <main className="min-h-screen bg-slate-50">
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(ld) }} />}
      <header className="border-b bg-white">
        <div className="container mx-auto flex max-w-6xl items-center justify-between p-4">
          <Link href={`/${locale}`} className="text-2xl font-bold text-emerald-600">
            HandyTools
          </Link>
          <Link href={`/${locale}/tools`} className="text-sm text-slate-600 hover:text-slate-900">
            {t('ui.backToTools')}
          </Link>
        </div>
      </header>

      <div className="container mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-bold tracking-tight">{toolName}</h1>
        {seo ? <p className="mt-2 text-slate-600">{seo.answer}</p> : toolDesc && <p className="mt-2 text-slate-600">{toolDesc}</p>}

        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          {meta.clientOnly && (
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
              {t('ui.browserOnly')}
            </span>
          )}
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
            {t('ui.free')}
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
            {t('ui.noSignup')}
          </span>
        </div>

        {/* 도구 컴포넌트 */}
        {Component ? (
          <Component />
        ) : (
          <div className="rounded-lg border bg-white p-8 text-center text-slate-600">
            <p>Coming soon — this tool is being implemented.</p>
            <Link href={`/${locale}/tools`} className="mt-3 inline-block text-emerald-600 hover:underline">
              ← Browse other tools
            </Link>
          </div>
        )}

        {/* Ad slot below the tool result. The component reserves 250px, so the ad cannot shift layout. */}
        <SafeInlineSponsored placement={`tool-${tool}-result`} />

        {guide && (
          <>
            <section className="guide">
              <h2>{t('ui.howTo')}</h2>
              <p>{guide.intro}</p>
              <ol>
                {guide.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
            <section className="guide">
              <h2>{t('ui.examples')}</h2>
              <div className="guide-examples">
                {guide.examples.map((ex) => (
                  <div key={ex.title}>
                    <h3>{ex.title}</h3>
                    <p className="guide-label">{t('ui.input')}</p>
                    <pre>{ex.input}</pre>
                    <p className="guide-label">{t('ui.output')}</p>
                    <pre className="out">{ex.output}</pre>
                    <p>{ex.note}</p>
                  </div>
                ))}
              </div>
            </section>
            <section className="guide">
              <h2>{t('ui.limits')}</h2>
              <ul>
                {guide.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </section>
          </>
        )}

        {faq.length > 0 && <FaqSection title={t('ui.faq')} faq={faq} />}

        <PostList title={t('ui.relatedPosts')} posts={postLinks(locale, links.posts)} />

        {/* 관련 도구 */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-semibold">{t('ui.related')}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => {
                let rname = r.slug.replace(/-/g, ' ');
                try {
                  rname = t(`tools.${r.id}.name`);
                } catch {}
                return (
                  <Link
                    key={r.slug}
                    href={`/${locale}/tools/${r.slug}`}
                    className="rounded-lg border bg-white p-4 transition hover:border-emerald-400 hover:shadow"
                  >
                    <div className="font-medium text-slate-900">{rname}</div>
                    <div className="mt-1 text-xs text-slate-500">{t(`tools.${r.id}.description`)}</div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

      </div>
      <SiteFooter locale={locale} path={`/tools/${tool}`} />
    </main>
  );
}
