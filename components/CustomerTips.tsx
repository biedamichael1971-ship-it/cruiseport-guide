'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { getTipsSupabaseClient, MAX_APPROVED_TIPS_PER_PORT, type CustomerTip } from '../lib/tipsClient';
import type { Lang } from '../lib/types';

export interface CustomerTipsLabels {
  title: string;
  intro: string;
  empty: string;
  slotsTemplate: string; // enthält "{used}" und "{max}"
  fullNote: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  textLabel: string;
  textPlaceholder: string;
  submit: string;
  submitting: string;
  noLoginNote: string;
  success: string;
  errorValidation: string;
  errorGeneric: string;
  setupNote: string;
  loading: string;
}

interface Props {
  portSlug: string;
  portName: string;
  lang: Lang;
  locale: string;
  labels: CustomerTipsLabels;
}

function formatTipDate(iso: string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export default function CustomerTips({ portSlug, portName, lang, locale, labels }: Props) {
  const [tips, setTips] = useState<CustomerTip[]>([]);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);

  const [authorName, setAuthorName] = useState('');
  const [tipText, setTipText] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    const supabase = getTipsSupabaseClient();
    if (!supabase) {
      setConfigured(false);
      setLoading(false);
      return;
    }

    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from('port_customer_tips')
        .select('id, port_slug, author_name, tip_text, lang, status, created_at, approved_at')
        .eq('port_slug', portSlug)
        .eq('status', 'approved')
        .order('approved_at', { ascending: false, nullsFirst: false })
        .limit(MAX_APPROVED_TIPS_PER_PORT);

      if (!active) return;
      if (!error && Array.isArray(data)) {
        setTips(data as CustomerTip[]);
      }
      setLoading(false);
    })();

    return () => {
      active = false;
    };
  }, [portSlug]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);

    // Honeypot gegen automatisierte Bots
    if (honeypot.trim() !== '') {
      setAuthorName('');
      setTipText('');
      setFeedback({ type: 'ok', msg: labels.success });
      return;
    }

    const cleanName = authorName.trim();
    const cleanText = tipText.trim();
    if (cleanName.length < 2 || cleanName.length > 60 || cleanText.length < 10 || cleanText.length > 600) {
      setFeedback({ type: 'err', msg: labels.errorValidation });
      return;
    }

    const supabase = getTipsSupabaseClient();
    if (!supabase) {
      setFeedback({ type: 'err', msg: labels.setupNote });
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('port_customer_tips').insert({
      port_slug: portSlug,
      author_name: cleanName,
      tip_text: cleanText,
      lang,
      status: 'pending',
    });
    setSubmitting(false);

    if (error) {
      setFeedback({ type: 'err', msg: labels.errorGeneric });
      return;
    }

    setAuthorName('');
    setTipText('');
    setFeedback({ type: 'ok', msg: labels.success });
  }

  const slotsText = labels.slotsTemplate
    .replace('{used}', String(tips.length))
    .replace('{max}', String(MAX_APPROVED_TIPS_PER_PORT));

  return (
    <section className="block" aria-labelledby="customer-tips">
      <div className="tips-header">
        <h2 id="customer-tips">
          {labels.title} – {portName}
        </h2>
        {configured && !loading && (
          <span className={`badge ${tips.length >= MAX_APPROVED_TIPS_PER_PORT ? 'sample' : ''}`}>{slotsText}</span>
        )}
      </div>
      <p className="map-note">{labels.intro}</p>

      {!configured ? (
        <div className="card">
          <p style={{ margin: 0 }}>{labels.setupNote}</p>
        </div>
      ) : (
        <>
          {loading ? (
            <p className="map-note">{labels.loading}</p>
          ) : tips.length === 0 ? (
            <div className="card" style={{ marginBottom: '1rem' }}>
              <p style={{ margin: 0, color: 'var(--muted)' }}>{labels.empty}</p>
            </div>
          ) : (
            <div className="grid cols-3" style={{ marginBottom: '1rem' }}>
              {tips.map((tip, idx) => (
                <article key={tip.id} className="card tip-card">
                  <div className="tip-card-head">
                    <span className="rank">#{idx + 1}</span>
                    <strong>{tip.author_name}</strong>
                    <small>{formatTipDate(tip.approved_at || tip.created_at, locale)}</small>
                  </div>
                  <p className="tip-card-body">{tip.tip_text}</p>
                </article>
              ))}
            </div>
          )}

          {tips.length >= MAX_APPROVED_TIPS_PER_PORT && (
            <p className="tip-notice-box">{labels.fullNote}</p>
          )}

          <form className="card tip-form" onSubmit={handleSubmit} noValidate>
            <h3>{labels.formTitle}</h3>
            <p className="tip-form-hint">{labels.noLoginNote}</p>

            {/* Verstecktes Honeypot-Feld für Spam-Bots */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor={`tip-website-${portSlug}`}>Website</label>
              <input
                id={`tip-website-${portSlug}`}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="tip-field">
              <label htmlFor={`tip-author-${portSlug}`}>{labels.nameLabel}</label>
              <input
                id={`tip-author-${portSlug}`}
                type="text"
                required
                minLength={2}
                maxLength={60}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder={labels.namePlaceholder}
                disabled={submitting}
              />
            </div>

            <div className="tip-field">
              <label htmlFor={`tip-text-${portSlug}`}>
                {labels.textLabel} <span className="tip-char-count">({tipText.trim().length} / 600)</span>
              </label>
              <textarea
                id={`tip-text-${portSlug}`}
                rows={4}
                required
                minLength={10}
                maxLength={600}
                value={tipText}
                onChange={(e) => setTipText(e.target.value)}
                placeholder={labels.textPlaceholder}
                disabled={submitting}
              />
            </div>

            {feedback && (
              <p className={`tip-feedback ${feedback.type === 'ok' ? 'ok' : 'err'}`} role="status">
                {feedback.msg}
              </p>
            )}

            <div>
              <button type="submit" className="btn secondary" disabled={submitting}>
                {submitting ? labels.submitting : labels.submit}
              </button>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
