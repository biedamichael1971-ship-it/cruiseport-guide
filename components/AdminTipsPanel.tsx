'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { getTipsSupabaseClient, MAX_APPROVED_TIPS_PER_PORT, type CustomerTip } from '../lib/tipsClient';
import type { Lang } from '../lib/types';

export interface AdminPortOption {
  slug: string;
  name: string;
}

interface Props {
  lang: Lang;
  ports: AdminPortOption[];
}

type StatusFilter = 'pending' | 'approved' | 'all';

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('de-DE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminTipsPanel({ lang, ports }: Props) {
  const [configured, setConfigured] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Login form state
  const [email, setEmail] = useState('webmaster@ambergsulzbach.de');
  const [password, setPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Moderation state
  const [tips, setTips] = useState<CustomerTip[]>([]);
  const [tipsLoading, setTipsLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('pending');
  const [portFilter, setPortFilter] = useState<string>('all');
  const [actionMsg, setActionMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const portNames = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of ports) map.set(p.slug, p.name);
    return map;
  }, [ports]);

  const loadTips = useCallback(async () => {
    const supabase = getTipsSupabaseClient();
    if (!supabase) return;
    setTipsLoading(true);
    setActionMsg(null);
    const { data, error } = await supabase
      .from('port_customer_tips')
      .select('id, port_slug, author_name, tip_text, lang, status, created_at, approved_at')
      .order('created_at', { ascending: false });
    setTipsLoading(false);

    if (error) {
      setActionMsg({ type: 'err', text: `Fehler beim Laden der Tipps: ${error.message}` });
      return;
    }
    setTips((data ?? []) as CustomerTip[]);
  }, []);

  useEffect(() => {
    const supabase = getTipsSupabaseClient();
    if (!supabase) {
      setConfigured(false);
      setAuthLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const mail = data.session?.user?.email ?? null;
      setUserEmail(mail);
      setAuthLoading(false);
      if (mail) void loadTips();
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      const mail = session?.user?.email ?? null;
      setUserEmail(mail);
      if (mail) {
        void loadTips();
      } else {
        setTips([]);
      }
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [loadTips]);

  async function handlePasswordLogin(e: FormEvent) {
    e.preventDefault();
    const supabase = getTipsSupabaseClient();
    if (!supabase) return;
    setAuthMessage(null);
    setLoginBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoginBusy(false);
    if (error) {
      setAuthMessage({ type: 'err', text: `Anmeldung fehlgeschlagen: ${error.message}` });
      return;
    }
    setPassword('');
  }

  async function handleMagicLink() {
    const supabase = getTipsSupabaseClient();
    if (!supabase) return;
    if (!email.trim()) {
      setAuthMessage({ type: 'err', text: 'Bitte zuerst Ihre Admin-E-Mail-Adresse eingeben.' });
      return;
    }
    setAuthMessage(null);
    setLoginBusy(true);
    const redirectTo = typeof window !== 'undefined' ? window.location.href.split('#')[0] : undefined;
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: redirectTo, shouldCreateUser: false },
    });
    setLoginBusy(false);
    if (error) {
      setAuthMessage({ type: 'err', text: `Magic-Link konnte nicht gesendet werden: ${error.message}` });
      return;
    }
    setAuthMessage({
      type: 'ok',
      text: `Login-Link wurde an ${email.trim()} gesendet. Bitte Postfach prüfen und Link öffnen.`,
    });
  }

  async function handleLogout() {
    const supabase = getTipsSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setTips([]);
  }

  // Zählt freigegebene Tipps pro Hafen
  const approvedCountByPort = useMemo(() => {
    const counts = new Map<string, number>();
    for (const tip of tips) {
      if (tip.status === 'approved') {
        counts.set(tip.port_slug, (counts.get(tip.port_slug) ?? 0) + 1);
      }
    }
    return counts;
  }, [tips]);

  const pendingTotal = useMemo(() => tips.filter((t) => t.status === 'pending').length, [tips]);
  const approvedTotal = useMemo(() => tips.filter((t) => t.status === 'approved').length, [tips]);

  const filteredTips = useMemo(() => {
    return tips.filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (portFilter !== 'all' && t.port_slug !== portFilter) return false;
      return true;
    });
  }, [tips, statusFilter, portFilter]);

  async function handleApprove(tip: CustomerTip) {
    const supabase = getTipsSupabaseClient();
    if (!supabase) return;
    const currentApproved = approvedCountByPort.get(tip.port_slug) ?? 0;
    if (currentApproved >= MAX_APPROVED_TIPS_PER_PORT) {
      setActionMsg({
        type: 'err',
        text: `Für ${portNames.get(tip.port_slug) ?? tip.port_slug} sind bereits ${MAX_APPROVED_TIPS_PER_PORT} Tipps freigegeben. Bitte zuerst einen älteren Tipp löschen oder zurückziehen.`,
      });
      return;
    }

    setBusyId(tip.id);
    setActionMsg(null);
    const { data, error } = await supabase
      .from('port_customer_tips')
      .update({ status: 'approved', approved_at: new Date().toISOString() })
      .eq('id', tip.id)
      .select('id, port_slug, author_name, tip_text, lang, status, created_at, approved_at');
    setBusyId(null);

    if (error) {
      const msg = error.message.includes('MAX_TIPS_REACHED')
        ? `Maximal ${MAX_APPROVED_TIPS_PER_PORT} freigegebene Tipps je Hafen erlaubt. Bitte zuerst einen anderen Tipp dieses Hafens löschen.`
        : `Freigabe fehlgeschlagen: ${error.message}`;
      setActionMsg({ type: 'err', text: msg });
      return;
    }
    if (!data || data.length === 0) {
      setActionMsg({
        type: 'err',
        text: `Keine Berechtigung: Ist "${userEmail}" in der Supabase-Tabelle public.tip_admins hinterlegt?`,
      });
      return;
    }

    setTips((prev) => prev.map((item) => (item.id === tip.id ? (data[0] as CustomerTip) : item)));
    setActionMsg({ type: 'ok', text: `Tipp von ${tip.author_name} wurde freigegeben und ist sofort live.` });
  }

  async function handleUnpublish(tip: CustomerTip) {
    const supabase = getTipsSupabaseClient();
    if (!supabase) return;
    setBusyId(tip.id);
    setActionMsg(null);
    const { data, error } = await supabase
      .from('port_customer_tips')
      .update({ status: 'pending', approved_at: null })
      .eq('id', tip.id)
      .select('id, port_slug, author_name, tip_text, lang, status, created_at, approved_at');
    setBusyId(null);

    if (error || !data || data.length === 0) {
      setActionMsg({
        type: 'err',
        text: error ? `Zurückziehen fehlgeschlagen: ${error.message}` : 'Keine Admin-Berechtigung in public.tip_admins.',
      });
      return;
    }

    setTips((prev) => prev.map((item) => (item.id === tip.id ? (data[0] as CustomerTip) : item)));
    setActionMsg({ type: 'ok', text: `Freigabe für den Tipp von ${tip.author_name} wurde zurückgezogen.` });
  }

  async function handleDelete(tip: CustomerTip) {
    const portLabel = portNames.get(tip.port_slug) ?? tip.port_slug;
    if (typeof window !== 'undefined' && !window.confirm(`Tipp von "${tip.author_name}" (${portLabel}) dauerhaft löschen?`)) {
      return;
    }
    const supabase = getTipsSupabaseClient();
    if (!supabase) return;
    setBusyId(tip.id);
    setActionMsg(null);
    const { data, error } = await supabase
      .from('port_customer_tips')
      .delete()
      .eq('id', tip.id)
      .select('id');
    setBusyId(null);

    if (error || !data || data.length === 0) {
      setActionMsg({
        type: 'err',
        text: error ? `Löschen fehlgeschlagen: ${error.message}` : 'Löschen nicht erlaubt – Admin-E-Mail in public.tip_admins prüfen.',
      });
      return;
    }

    setTips((prev) => prev.filter((item) => item.id !== tip.id));
    setActionMsg({ type: 'ok', text: `Tipp von ${tip.author_name} wurde endgültig gelöscht.` });
  }

  if (!configured) {
    return (
      <div className="card">
        <h2>Supabase noch nicht verbunden</h2>
        <p>
          Um Kunden-Tipps dauerhaft zu speichern und hier freizugeben oder zu löschen, hinterlegen Sie bitte in Ihrem
          GitHub-Repository unter <strong>Settings → Secrets and variables → Actions</strong> die beiden Secrets:
        </p>
        <ul className="list" style={{ marginBottom: '1rem' }}>
          <li>
            <strong>NEXT_PUBLIC_SUPABASE_URL</strong> (Project URL aus Supabase → Project Settings → API)
          </li>
          <li>
            <strong>NEXT_PUBLIC_SUPABASE_ANON_KEY</strong> (öffentlicher <code>anon</code> / <code>publishable</code> Key)
          </li>
        </ul>
        <p style={{ margin: 0, color: 'var(--muted)' }}>
          Führen Sie außerdem <code>supabase/schema.sql</code> im Supabase SQL-Editor aus und legen Sie unter{' '}
          <strong>Authentication → Users</strong> Ihren Webadmin-Account (z. B. <code>webmaster@ambergsulzbach.de</code>) an.
        </p>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="card">
        <p style={{ margin: 0 }}>Sitzung wird geprüft …</p>
      </div>
    );
  }

  if (!userEmail) {
    return (
      <form className="card admin-login-card" onSubmit={handlePasswordLogin}>
        <h2>Webadmin-Anmeldung</h2>
        <p className="map-note">
          Melden Sie sich mit Ihrem Supabase-Admin-Konto an, um eingereichte Kunden-Tipps zu prüfen, freizugeben (max.{' '}
          {MAX_APPROVED_TIPS_PER_PORT} je Hafen) oder zu löschen.
        </p>

        <div className="tip-field">
          <label htmlFor="admin-email">Admin-E-Mail</label>
          <input
            id="admin-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            disabled={loginBusy}
          />
        </div>

        <div className="tip-field">
          <label htmlFor="admin-password">Passwort</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="Ihr Supabase-Passwort"
            disabled={loginBusy}
          />
        </div>

        {authMessage && (
          <p className={`tip-feedback ${authMessage.type === 'ok' ? 'ok' : 'err'}`} role="status">
            {authMessage.text}
          </p>
        )}

        <div className="btn-row">
          <button type="submit" className="btn secondary" disabled={loginBusy || !password}>
            {loginBusy ? 'Anmeldung …' : 'Mit Passwort anmelden'}
          </button>
          <button type="button" className="btn-outline" onClick={handleMagicLink} disabled={loginBusy}>
            Einmal-Login-Link per E-Mail senden
          </button>
        </div>
      </form>
    );
  }

  return (
    <div>
      <div className="card admin-toolbar">
        <div className="admin-toolbar-top">
          <div>
            <strong>Angemeldet als:</strong> {userEmail}
            <div className="admin-stats">
              <span className="badge sample">Ausstehend: {pendingTotal}</span>
              <span className="badge good">Freigegeben: {approvedTotal}</span>
              <span className="badge">Gesamt: {tips.length}</span>
            </div>
          </div>
          <div className="btn-row" style={{ marginTop: 0 }}>
            <button type="button" className="btn-outline" onClick={() => void loadTips()} disabled={tipsLoading}>
              {tipsLoading ? 'Lädt …' : 'Aktualisieren'}
            </button>
            <button type="button" className="btn-outline" onClick={handleLogout}>
              Abmelden
            </button>
          </div>
        </div>

        <div className="admin-filters">
          <div className="admin-tabs" role="tablist" aria-label="Status-Filter">
            <button
              type="button"
              className={statusFilter === 'pending' ? 'btn secondary' : 'btn-outline'}
              onClick={() => setStatusFilter('pending')}
            >
              Ausstehend ({pendingTotal})
            </button>
            <button
              type="button"
              className={statusFilter === 'approved' ? 'btn secondary' : 'btn-outline'}
              onClick={() => setStatusFilter('approved')}
            >
              Freigegeben ({approvedTotal})
            </button>
            <button
              type="button"
              className={statusFilter === 'all' ? 'btn secondary' : 'btn-outline'}
              onClick={() => setStatusFilter('all')}
            >
              Alle ({tips.length})
            </button>
          </div>

          <select
            aria-label="Nach Hafen filtern"
            value={portFilter}
            onChange={(e) => setPortFilter(e.target.value)}
          >
            <option value="all">Alle Häfen ({ports.length})</option>
            {ports.map((p) => {
              const count = approvedCountByPort.get(p.slug) ?? 0;
              return (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({count}/{MAX_APPROVED_TIPS_PER_PORT} live)
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {actionMsg && (
        <p className={`tip-feedback ${actionMsg.type === 'ok' ? 'ok' : 'err'}`} role="status" style={{ marginTop: '1rem' }}>
          {actionMsg.text}
        </p>
      )}

      <div className="admin-tip-list">
        {tipsLoading ? (
          <div className="card">
            <p style={{ margin: 0 }}>Kunden-Tipps werden geladen …</p>
          </div>
        ) : filteredTips.length === 0 ? (
          <div className="card">
            <p style={{ margin: 0, color: 'var(--muted)' }}>
              Keine Kunden-Tipps in dieser Ansicht vorhanden.
            </p>
          </div>
        ) : (
          filteredTips.map((tip) => {
            const portLabel = portNames.get(tip.port_slug) ?? tip.port_slug;
            const approvedForPort = approvedCountByPort.get(tip.port_slug) ?? 0;
            const portIsFull = tip.status === 'pending' && approvedForPort >= MAX_APPROVED_TIPS_PER_PORT;
            const isBusy = busyId === tip.id;

            return (
              <article key={tip.id} className="card admin-tip-card">
                <div className="admin-tip-meta">
                  <Link href={`/${lang}/port/${tip.port_slug}/#customer-tips`} className="admin-port-link">
                    {portLabel}
                  </Link>
                  <span className={`badge ${tip.status === 'approved' ? 'good' : 'sample'}`}>
                    {tip.status === 'approved' ? 'Freigegeben' : 'Wartet auf Freigabe'}
                  </span>
                  <span className="badge">
                    {approvedForPort} / {MAX_APPROVED_TIPS_PER_PORT} live
                  </span>
                  <span className="badge">{tip.lang.toUpperCase()}</span>
                  <small style={{ color: 'var(--muted)', marginLeft: 'auto' }}>
                    Eingereicht: {formatDateTime(tip.created_at)}
                  </small>
                </div>

                <p className="admin-tip-author">
                  <strong>{tip.author_name}</strong>
                </p>
                <p className="tip-card-body">{tip.tip_text}</p>

                {portIsFull && (
                  <p className="tip-notice-box" style={{ marginTop: '0.5rem' }}>
                    Für {portLabel} sind bereits {MAX_APPROVED_TIPS_PER_PORT} Tipps live. Bitte zuerst einen freigegebenen
                    Tipp dieses Hafens löschen oder zurückziehen, um diesen Tipp freizugeben.
                  </p>
                )}

                <div className="btn-row" style={{ marginTop: '0.75rem' }}>
                  {tip.status === 'pending' ? (
                    <button
                      type="button"
                      className="btn secondary"
                      disabled={isBusy || portIsFull}
                      onClick={() => void handleApprove(tip)}
                    >
                      {isBusy ? 'Speichert …' : '✓ Freigeben'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-outline"
                      disabled={isBusy}
                      onClick={() => void handleUnpublish(tip)}
                    >
                      {isBusy ? 'Speichert …' : 'Freigabe zurückziehen'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn danger"
                    disabled={isBusy}
                    onClick={() => void handleDelete(tip)}
                  >
                    {isBusy ? 'Löscht …' : 'Löschen'}
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
