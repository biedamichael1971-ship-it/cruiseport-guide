import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dict } from '../../../lib/i18n';
import { getDatenschutz } from '../../../lib/legal';
import { alternatesFor } from '../../../lib/site';
import { LANGS, isLang } from '../../../lib/types';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: dict(lang).navPrivacy,
    alternates: alternatesFor(lang, 'datenschutz'),
    robots: { index: true, follow: true },
  };
}

export default async function DatenschutzPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const doc = getDatenschutz(lang);
  const d = dict(lang);

  return (
    <div className="container legal">
      <h1>{doc.title}</h1>
      {lang !== 'de' && lang !== 'en' && <p className="lang-note">{d.legalNote} (EN)</p>}
      {lang === 'en' && <p className="lang-note">{d.legalNote}</p>}
      {doc.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </section>
      ))}
    </div>
  );
}
