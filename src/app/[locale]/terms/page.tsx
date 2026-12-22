import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import PolicyPage from '@/components/PolicyPage';
import { TERMS_KO } from '@/content/legal';
import { CONTACT_EMAIL, ORG_ID, SEO_DATE, SITE, jsonLdScript } from '@/lib/seo';

// Korean only: no English version of this page is published.
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'ko' }];

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: '이용약관 | HandyTools',
    description: 'HandyTools 이용약관: 도구는 있는 그대로 제공되며 결과의 정확성과 특정 목적 적합성을 보증하지 않습니다. 제3자 링크와 약관 변경 안내를 포함합니다.',
    alternates: { canonical: `/${locale}/terms` },
  };
}

export default async function Terms({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const url = `${SITE}/${locale}/terms`;
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#page`, url, name: '이용약관', inLanguage: 'ko', dateModified: SEO_DATE, publisher: { '@id': ORG_ID } };
  return (
    <PolicyPage locale={locale} title="이용약관">
      <div className="legal-body" dangerouslySetInnerHTML={{ __html: TERMS_KO }} />
    </PolicyPage>
  );
}
