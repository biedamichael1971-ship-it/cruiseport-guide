import Link from 'next/link';
import { dict } from '../lib/i18n';
import type { Lang } from '../lib/types';
import UnverbindlichBanner from './UnverbindlichBanner';

export default function Footer({ lang }: { lang: Lang }) {
  const d = dict(lang);
  return (
    <footer className="footer">
      <div className="container">
        <nav className="footer-links" aria-label="Footer">
          <Link href={`/${lang}/`}>{d.navHome}</Link>
          <Link href={`/${lang}/impressum/`}>{d.navImprint}</Link>
          <Link href={`/${lang}/datenschutz/`}>{d.navPrivacy}</Link>
          <Link href={`/${lang}/admin/`}>{d.navAdmin}</Link>
        </nav>
        <UnverbindlichBanner lang={lang} variant="panel" />
        <p>{d.footerAffiliate}</p>
        <p>
          © {new Date().getFullYear()} CruisePort Guide · {d.poweredBy}
        </p>
      </div>
    </footer>
  );
}
