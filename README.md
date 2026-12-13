# CruisePort Guide (Beta)

Mehrsprachige (DE, EN, FR, ES, ZH, JA, RU) Kreuzfahrthafen-Informations- und Affiliate-Plattform als **statische Next.js-Seite** (`output: 'export'`) für **Strato-Webhosting** – ohne Node.js-Server.

- 25 Top-Kreuzfahrthäfen mit Terminals, Sehenswürdigkeiten, Tipps, Liegezeiten, Ausflügen, Google-Top-5-Reviews
- Affiliate-Deep-Links für **GetYourGuide** & **Viator** in allen 7 Sprachen ([`lib/affiliateLinks.ts`](lib/affiliateLinks.ts)) – funktionieren ab Tag 1, sobald die Partner-IDs gesetzt sind
- Unverbindlichkeits-Hinweise (Top-Bar, Liegezeiten, Ausflüge, Footer), Impressum, Datenschutzerklärung, Hinweis-Banner
- 24h-Auto-Update per GitHub Actions + SFTP-Upload zu Strato + IndexNow
- **Beta-Fallback:** Ohne API-Keys bricht nichts – es werden Seed-Daten verwendet (als „Beta-Beispieldaten“ gekennzeichnet)

## Schnellstart lokal

```bash
npm install
cp .env.example .env.local      # optional: Partner-IDs & Keys eintragen
npm run sync                    # erzeugt data/generated/ports.snapshot.json (Fallback ohne Keys)
npm run build                   # erzeugt out/ (HTML, .htaccess, sitemap.xml, robots.txt, llms.txt)
npx serve out                   # lokale Vorschau
```

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run sync` | 24h-Worker (Google Places, Liegezeiten, Ausflüge, DeepL, Supabase) |
| `npm run seed` | Seed der Top-25-Häfen (Snapshot + optional Supabase) |
| `npm run build` | Statischer Export + SEO-Dateien |
| `npm run indexnow` | IndexNow-Ping (nach Upload) |

## Projektstruktur

```
app/(root)/            "/"-Weiterleitung (Fallback zur .htaccess-Sprachweiche)
app/[lang]/            Startseite, Hafen-Detailseiten, Impressum, Datenschutz (7 Sprachen)
components/            Navbar, Footer, UnverbindlichBanner, CookieNotice, PortAndShipSearch
lib/                   i18n, affiliateLinks, legal, data, site
data/seedPorts.ts      Beta-Seed (25 Häfen)
worker/                dailyPortSync, syncPortCallsAndExcursions, googlePlaces, deepl, supabaseSync
scripts/               seedPorts, generateSeoFiles, indexNowPing
supabase/schema.sql    Datenbankschema
public/.htaccess       Strato-Apache-Konfiguration
.github/workflows/     daily-sync-strato.yml
```

---

# Schritt-für-Schritt-Anleitung: Strato & Affiliate-Start

## 1. Platzhalter ausfüllen (rechtlich zwingend vor Livegang)

In [`lib/legal.ts`](lib/legal.ts) im Objekt `PH` Ihre echten Betreiberdaten eintragen (Name, Anschrift, E-Mail, Telefon, USt-IdNr., Verantwortlicher nach § 18 Abs. 2 MStV) und den Absatz „Verbraucherstreitbeilegung“ an Ihre Situation anpassen. Die Rechtstexte sind eine Vorlage, **keine Rechtsberatung** – bitte juristisch prüfen lassen.

## 2. SFTP-Zugang bei Strato einrichten

1. Im **Strato Kundenservicebereich** → *Pakete* → Ihr Webhosting-Paket → **Server-/Zugangsdaten** (bzw. *SFTP/SSH-Zugang*).
2. Notieren Sie **Host** (i. d. R. `ssh.strato.de`), **Benutzername** und vergeben/lesen Sie das **Passwort** des SFTP-Zugangs. Port 22.
3. Prüfen Sie per SFTP-Client (z. B. FileZilla), in welchem Ordner der **Document Root** Ihrer Domain liegt (oft `/` oder ein Unterordner wie `/meinedomain`). Dieser Pfad wird `STRATO_REMOTE_DIR`.
4. Domain im Strato-Paket auf diesen Ordner zeigen lassen (*Domainverwaltung → Verzeichnis*).
5. **SSL aktivieren:** *Sicherheit → SSL-Verwaltung* (Strato-SSL/Let’s Encrypt) für die Domain zuweisen. Die `.htaccess` leitet dann automatisch auf HTTPS um.

## 3. Alternative: Strato-(Sub-)Domain per A-Record/CNAME anbinden

Falls die Seite nicht direkt im Strato-Webspace liegt (z. B. Hosting bei Netlify/Cloudflare Pages), in der Strato-**DNS-Verwaltung** der Domain:

- **Apex-Domain** (`deine-domain.de`): **A-Record** → IP-Adresse des Zielhosters.
- **Subdomain** (`www` oder `cruise`): **CNAME** → Hostname des Zielhosters (z. B. `deinprojekt.netlify.app`).
- Alte A-/AAAA-/CNAME-Einträge für denselben Host entfernen, TTL niedrig (300–3600 s) setzen; Propagation dauert bis zu 24 h.

Der Upload-Schritt im Workflow wird dann durch das jeweilige Deploy-Verfahren des Zielhosters ersetzt. Die `.htaccess` gilt nur für Apache (Strato-Webspace).

## 4. GitHub-Repository & Secrets

1. Projekt in ein (privates) GitHub-Repository pushen.
2. *Settings → Secrets and variables → Actions → New repository secret*:

| Secret | Pflicht | Beschreibung |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | ✔ | z. B. `https://www.deine-domain.de` (ohne Slash am Ende) |
| `STRATO_SFTP_HOST` | ✔ | z. B. `ssh.strato.de` |
| `STRATO_SFTP_USER` | ✔ | SFTP-Benutzer |
| `STRATO_SFTP_PASSWORD` | ✔ | SFTP-Passwort |
| `STRATO_SSH_KNOWN_HOSTS` | ✔ | SSH-Host-Key (`ssh-keyscan -t ed25519,rsa ssh.strato.de`) |
| `STRATO_REMOTE_DIR` | – | Zielordner, Standard `/` |
| `NEXT_PUBLIC_GYG_PARTNER_ID` | für Einnahmen | GetYourGuide-Partner-ID |
| `NEXT_PUBLIC_VIATOR_PARTNER_ID` | für Einnahmen | Viator-Partner-ID (`pid`) |
| `NEXT_PUBLIC_VIATOR_MCID` | – | Viator-Kampagnen-ID (Standard 42383) |
| `GOOGLE_PLACES_API_KEY` | – | Live-Reviews/Shops (sonst Fallback) |
| `DEEPL_API_KEY`, `DEEPL_PLAN` | – | Übersetzungen (`free`/`pro`) |
| `VIATOR_API_KEY`, `GYG_API_KEY` | – | Einzeltouren per Partner-API |
| `PORT_CALLS_API_URL`, `PORT_CALLS_API_KEY` | – | Liegezeiten-Quelle (JSON, siehe unten) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | – | zentrale Datenbank |
| `INDEXNOW_KEY` | – | beliebiger Schlüssel (8–128 Zeichen, a–z, 0–9, `-`) |

> Keine dieser optionalen Angaben ist für den Start nötig – ohne sie läuft die Beta mit Fallback-Daten.

## 5. Affiliate-Start (GetYourGuide & Viator)

1. **GetYourGuide:** Registrierung im *GetYourGuide Partner Programm* → nach Freischaltung die **Partner-ID** (Partner-Portal → Tools/Links) kopieren → Secret `NEXT_PUBLIC_GYG_PARTNER_ID`.
2. **Viator:** Registrierung im *Viator Partner Programm* (Affiliate) → **Partner-ID (`pid`)** kopieren → Secret `NEXT_PUBLIC_VIATOR_PARTNER_ID`. Die Kampagnen-ID (`mcid`) ist standardmäßig `42383`; falls Ihr Konto eine andere vorgibt, `NEXT_PUBLIC_VIATOR_MCID` setzen.
3. **PayPal-Auszahlung:** Im jeweiligen Partner-Portal unter *Zahlungs-/Auszahlungsdetails* PayPal als Auszahlungsmethode hinterlegen und Steuer-/Rechnungsangaben ausfüllen. Die Auszahlung erfolgt zwischen Partnerprogramm und Ihnen – für Nutzer entstehen keine Mehrkosten.
4. Workflow neu ausführen: Alle Buchungs-Buttons und „Alle Landausflüge in {Hafen}“-Buttons enthalten jetzt Ihre Partner-ID (`rel="nofollow sponsored noopener noreferrer"`).
5. **Wichtig:** Die Link-Parameter (`partner_id`, `cmp` bei GYG; `pid`, `mcid`, `medium` bei Viator) entsprechen den Standardformaten. Testen Sie einen Link nach Freischaltung und gleichen Sie ihn mit den Link-Vorgaben in Ihrem Partner-Portal ab.

## 6. 24h-Update aktivieren

- Der Workflow [`daily-sync-strato.yml`](.github/workflows/daily-sync-strato.yml) läuft täglich um **02:00 UTC** und manuell über *Actions → Daily Sync, Build & Strato Deploy → Run workflow*.
- Ablauf: Sync → Build → SFTP-Upload nach Strato → IndexNow-Ping.
- Erster Lauf manuell starten und im Log prüfen (`[sync] Modus: Google=…, DeepL=…`).
- Hinweis: Der Upload überschreibt Dateien, löscht aber keine alten (kein `--delete`), damit nichts Fremdes im Webspace entfernt wird.
- GitHub deaktiviert geplante Workflows in Repos ohne Aktivität nach 60 Tagen – bei Bedarf einmal manuell ausführen.

## 7. Liegezeiten-Quelle (`PORT_CALLS_API_URL`)

Es gibt keine kostenlose, universelle Liegezeiten-API. Der Worker ruft `PORT_CALLS_API_URL?locode=ESBCN` ab und erwartet JSON:

```json
[{ "ship": "AIDAnova", "line": "AIDA Cruises", "terminal": "Terminal A", "date": "2026-12-05", "eta": "07:00", "etd": "17:00" }]
```

Ohne diese Variable zeigen die Seiten als „Beta-Beispieldaten“ gekennzeichnete Platzhalter.

## 8. Supabase (optional)

1. Projekt anlegen → SQL-Editor → Inhalt von [`supabase/schema.sql`](supabase/schema.sql) ausführen.
2. `SUPABASE_URL` und `SUPABASE_SERVICE_ROLE_KEY` (nur als Secret, nie im Browser!) hinterlegen.
3. `npm run seed` befüllt die Top-25-Häfen.

## 9. Go-Live-Checkliste

- [ ] Betreiberdaten in `lib/legal.ts` ersetzt, Rechtstexte geprüft
- [ ] `NEXT_PUBLIC_SITE_URL` korrekt, HTTPS aktiv
- [ ] Partner-IDs gesetzt, ein Affiliate-Link manuell getestet
- [ ] Erster Workflow-Lauf grün, `https://…/sitemap.xml` und `/llms.txt` erreichbar
- [ ] Sitemap in Google Search Console / Bing Webmaster Tools eingereicht
- [ ] Google-Places-Key auf Ihre Server-IP/API beschränkt (Places API (New))

## Hinweise zu Datenquellen & Lizenzen

- **Google Places:** Inhalte nur mit „Powered by Google“ und Link zu Google Maps anzeigen; Cache-Fristen beachten (täglicher Refresh).
- **Beta-Platzhalter:** Beispiel-Liegezeiten, Review-Platzhalter und Richtpreise sind klar als Beispieldaten markiert und dürfen nicht als echte Daten ausgegeben werden. Eine „Pünktlich-zurück-Garantie“ wird nur eingeblendet, wenn die Partner-Produktbeschreibung sie ausdrücklich nennt.
- **Übersetzungen:** Redaktionelle Inhalte liegen in DE/EN vor; weitere Sprachen ergänzt DeepL (Hash-Cache). Ohne DeepL-Key fallen FR/ES/ZH/JA/RU bei Inhaltstexten auf Englisch zurück (UI-Texte sind vollständig übersetzt).
- **Rechtstexte:** Impressum/Datenschutz liegen in DE und EN vor; andere Sprachen zeigen die englische Fassung mit Hinweis, dass die deutsche Fassung maßgeblich ist.
