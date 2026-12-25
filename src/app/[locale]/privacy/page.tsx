import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import PolicyPage from '@/components/PolicyPage';
import { PRIVACY_KO } from '@/content/legal';
import { CONTACT_EMAIL, ORG_ID, SEO_DATE, SITE, jsonLdScript } from '@/lib/seo';

// Korean only: no English version of this page is published.
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'ko' }];

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const title = '개인정보 처리방침';
  const description = 'HandyTools가 입력값, 방문 통계(Google Analytics), 광고와 제휴 링크를 어떻게 다루는지 안내합니다. 도구에 입력한 내용은 브라우저 밖으로 나가지 않습니다.';
  return {
    title,
    description,
    alternates: { canonical: `/${locale}/privacy` },
    openGraph: { title, description, url: `${SITE}/${locale}/privacy`, siteName: 'HandyTools', locale: 'ko_KR', type: 'website', images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'HandyTools - 무료 온라인 도구 모음' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  };
}

export default async function Privacy({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const url = `${SITE}/${locale}/privacy`;
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#page`, url, name: '개인정보 처리방침', inLanguage: 'ko', dateModified: SEO_DATE, publisher: { '@id': ORG_ID } };
  return (
    <PolicyPage locale={locale} title="개인정보 처리방침">
      <div className="legal-body" dangerouslySetInnerHTML={{ __html: PRIVACY_KO }} />
    </PolicyPage>
  );
}
