import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AdminTipsPanel from '../../../components/AdminTipsPanel';
import { getPorts } from '../../../lib/data';
import { LANGS, isLang } from '../../../lib/types';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  title: 'Webadmin – Kunden-Tipps Moderation',
  robots: { index: false, follow: false },
};

export default async function AdminPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const ports = getPorts()
    .map((p) => ({ slug: p.slug, name: p.name }))
    .sort((a, b) => a.name.localeCompare(b.name, 'de'));

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Webadmin – Kunden-Tipps</h1>
          <p>Eingereichte Kunden-Tipps je Hafen prüfen, freigeben (maximal 3 je Hafen) oder löschen.</p>
        </div>
      </section>
      <div className="container" style={{ paddingTop: '1.5rem' }}>
        <AdminTipsPanel lang={lang} ports={ports} />
      </div>
    </>
  );
}
