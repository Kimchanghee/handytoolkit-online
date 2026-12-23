import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { CONTACT_EMAIL, homeSeo, ORG_ID, SITE, SITE_ID, jsonLdScript } from '@/lib/seo';
import { locales, type Locale } from '@/i18n/config';
import Script from 'next/script';
import './globals.css';

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'site' });
  const seo = homeSeo(locale);
  const ogAlt = locale === 'ko' ? 'HandyTools - 무료 온라인 도구 모음' : 'HandyTools - free online tools';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://handytoolkit.online';

  return {
    metadataBase: new URL(baseUrl),
    title: { default: seo.title, template: `%s | ${t('name')}` },
    description: seo.description,
    keywords: ['online tools', 'free tools', 'JSON formatter', 'QR generator', 'password generator', 'developer tools', '무료 도구', '온라인 도구'],
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), 'x-default': `/en` },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${baseUrl}/${locale}`,
      siteName: t('name'),
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
      images: [{ url: "/og-image.png", width: 1200, height: 630, type: "image/png", alt: ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [{ url: "/og-image.png", alt: ogAlt }],
    },
    icons: { apple: "/apple-touch-icon.png" },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true, follow: true,
        'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1,
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: {
        'naver-site-verification': 'f38a47d490e8957953233d207dcf1e937a05d647',
        // AdSense: publisher meta lets Google verify the site and run auto ads.
        'google-adsense-account': 'ca-pub-4490818204529253',
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages({ locale });
  const ldJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'HandyToolkit',
        url: SITE + '/',
        email: CONTACT_EMAIL,
        description: locale === 'ko' ? 'JSON, JWT, Base64, QR, 비밀번호, UUID, 해시, 색상 변환 도구를 브라우저에서 무료로 제공합니다.' : 'Free JSON, JWT, Base64, QR, password, UUID, hash and color tools that run in the browser.',
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        name: 'HandyTools',
        url: SITE + '/',
        inLanguage: locale === 'ko' ? 'ko-KR' : 'en',
        publisher: { '@id': ORG_ID },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(ldJson) }} />
      <Script
        id="adsbygoogle-loader"
        async
        strategy="afterInteractive"
        crossOrigin="anonymous"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4490818204529253"
      />
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </>
  );
}
