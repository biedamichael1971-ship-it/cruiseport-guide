import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import CookieNotice from '../../components/CookieNotice';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import UnverbindlichBanner from '../../components/UnverbindlichBanner';
import { dict } from '../../lib/i18n';
import { SITE_NAME, alternatesFor, siteUrl } from '../../lib/site';
import { LANGS, isLang } from '../../lib/types';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: dict(lang).tagline,
    alternates: alternatesFor(lang),
    robots: { index: true, follow: true },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict(lang);

  return (
    <html lang={lang}>
      <body>
        <a className="skip-link" href="#main">
          {d.skipToContent}
        </a>
        <UnverbindlichBanner lang={lang} variant="bar" />
        <Navbar
          lang={lang}
          labels={{ home: d.navHome, imprint: d.navImprint, privacy: d.navPrivacy, language: d.languageLabel }}
        />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <CookieNotice lang={lang} text={d.cookieText} ok={d.cookieOk} more={d.cookieMore} />
      </body>
    </html>
  );
}
