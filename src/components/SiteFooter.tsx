import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { defaultLocale } from '@/i18n/config';

export default function SiteFooter({ locale }: { locale: string }) {
  const t = useTranslations('footer');
  // Legal and methodology pages exist in Korean only; the static blog has its own root for English.
  const legal = `/${defaultLocale}`;
  const blog = locale === defaultLocale ? `/${locale}/blog/` : '/blog/';
  return (
    <footer className="border-t bg-white py-8">
      <div className="container mx-auto max-w-6xl px-4 text-center text-sm text-slate-500">
        <nav aria-label="Footer" className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
          <a href="/about/" className="hover:text-slate-900">{t('about')}</a>
          <Link href={`${legal}/privacy`} className="hover:text-slate-900">{t('privacy')}</Link>
          <Link href={`${legal}/methodology`} className="hover:text-slate-900">{t('methodology')}</Link>
          <Link href={`${legal}/terms`} className="hover:text-slate-900">{t('terms')}</Link>
          <Link href={`${legal}/contact`} className="hover:text-slate-900">{t('contact')}</Link>
          <Link href={`/${locale}/tools`} className="hover:text-slate-900">{t('tools')}</Link>
          <a href={blog} className="hover:text-slate-900">{t('blog')}</a>
        </nav>
        <p>© 2026 HandyTools. All rights reserved.</p>
      </div>
    </footer>
  );
}
