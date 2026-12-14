import type { Lang } from './types';

export interface LegalSection {
  h: string;
  p: string[];
}

export interface LegalDoc {
  title: string;
  sections: LegalSection[];
}

const PH = {
  name: 'Michael Bieda – Handel mit Elektro und Elektronik',
  street: 'Forststraße 13',
  city: '92286 Rieden',
  mail: 'webmaster@ambergsulzbach.de',
  phone: '+49 157 88487107',
  vat: '',
  resp: 'Michael Bieda, Forststraße 13, 92286 Rieden',
};

function currentMonthYear(locale: 'de-DE' | 'en-US'): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Berlin',
  }).format(new Date());
}

const impressumDe: LegalDoc = {
  title: 'Impressum',
  sections: [
    { h: 'Angaben gemäß § 5 DDG', p: [`${PH.name}`, `${PH.street}`, `${PH.city}`] },
    { h: 'Kontakt', p: [`Telefon: ${PH.phone}`, `E-Mail: ${PH.mail}`] },
    ...(PH.vat ? [{ h: 'Umsatzsteuer-ID', p: [`Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${PH.vat}`] }] : []),
    { h: 'Verantwortlich für den Inhalt', p: [`Verantwortlich i.S.d. § 18 Abs. 2 MStV: ${PH.resp}`] },
    {
      h: 'Hosting',
      p: [
        'Diese Website wird statisch über GitHub Pages gehostet (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA; europäischer Vertreter: GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande). Die Domain- und DNS-Verwaltung erfolgt über die STRATO AG, Otto-Ostrowski-Straße 7, 10249 Berlin, Deutschland.',
      ],
    },
    {
      h: 'Haftungsausschluss für unverbindliche Reisedaten',
      p: [
        'Alle Angaben zu Kreuzfahrthäfen, Liegeplätzen, Terminals, Ankunfts- und Abfahrtszeiten (ETA/ETD), Sehenswürdigkeiten, lokalen Geschäften und Ausflügen sind unverbindlich und erfolgen ohne Gewähr auf Richtigkeit, Vollständigkeit und Aktualität. Routen, Liegeplätze, Zeiten, Orte und Konditionen können sich durch Reedereien, Hafenbehörden, Wetter- oder Sicherheitslagen jederzeit und kurzfristig ändern.',
        'Maßgeblich sind ausschließlich die offiziellen Borddurchsagen Ihrer Reederei sowie die Angaben der jeweiligen Veranstalter vor Ort. Eine Haftung für Schäden, die aus der Nutzung der bereitgestellten Informationen entstehen (z. B. verpasste Schiffsabfahrten), ist – soweit gesetzlich zulässig – ausgeschlossen.',
      ],
    },
    {
      h: 'Affiliate-Links / Werbekennzeichnung',
      p: [
        'Bei Ausflügen und Buchungslinks handelt es sich um unverbindliche Vermittlungen (Affiliate-Links) zu externen Anbietern, insbesondere GetYourGuide, Viator sowie Kreuzfahrt-Anbietern/Reedereien. Kommt über einen solchen Link ein Vertrag zustande, erhalten wir ggf. eine Provision. Für Sie entstehen dadurch keine Mehrkosten. Vertragspartner bei Buchungen ist ausschließlich der jeweilige Anbieter.',
      ],
    },
    {
      h: 'Haftung für Inhalte und Links',
      p: [
        'Als Diensteanbieter sind wir gemäß §§ 7 ff. DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen. Für Inhalte externer Links (z. B. Google Maps, GetYourGuide, Viator) sind ausschließlich deren Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.',
      ],
    },
    {
      h: 'Verbraucherstreitbeilegung',
      p: [
        'Wir sind weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
      ],
    },
    {
      h: 'Urheberrecht',
      p: [
        'Die durch die Seitenbetreiber erstellten Inhalte und Werke unterliegen dem deutschen Urheberrecht. Bewertungsdaten und Kartenverweise stammen von Google und unterliegen den dortigen Nutzungsbedingungen („Powered by Google“).',
      ],
    },
  ],
};

const impressumEn: LegalDoc = {
  title: 'Legal notice (Impressum)',
  sections: [
    { h: 'Information pursuant to § 5 DDG (German Digital Services Act)', p: [PH.name, PH.street, PH.city] },
    { h: 'Contact', p: [`Phone: ${PH.phone}`, `Email: ${PH.mail}`] },
    ...(PH.vat ? [{ h: 'VAT ID', p: [`VAT identification number pursuant to § 27a UStG: ${PH.vat}`] }] : []),
    { h: 'Responsible for content', p: [`Responsible pursuant to § 18(2) MStV: ${PH.resp}`] },
    {
      h: 'Hosting',
      p: [
        'This static website is hosted via GitHub Pages (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA; European representative: GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands). Domain and DNS services are provided by STRATO AG, Otto-Ostrowski-Straße 7, 10249 Berlin, Germany.',
      ],
    },
    {
      h: 'Disclaimer for non-binding travel data',
      p: [
        'All information on cruise ports, berths, terminals, arrival and departure times (ETA/ETD), attractions, local shops and excursions is non-binding and provided without guarantee of accuracy, completeness or timeliness. Routes, berths, times, locations and conditions may change at any time and at short notice due to cruise lines, port authorities, weather or security situations.',
        'Only the official announcements on board from your cruise line and the information from the respective local operators are authoritative. To the extent permitted by law, liability for damages arising from the use of the information provided (e.g. missed ship departures) is excluded.',
      ],
    },
    {
      h: 'Affiliate links / advertising disclosure',
      p: [
        'Excursions and booking links are non-binding referrals (affiliate links) to external providers, in particular GetYourGuide, Viator, and cruise lines. If a contract is concluded through such a link, we may receive a commission. This causes no extra cost for you. The contracting party for bookings is solely the respective provider.',
      ],
    },
    {
      h: 'Liability for content and links',
      p: [
        'As a service provider we are responsible for our own content under the general laws (§§ 7 ff. DDG). We are not obliged to monitor third-party information. The operators of linked external sites (e.g. Google Maps, GetYourGuide, Viator) are solely responsible for their content.',
      ],
    },
    {
      h: 'Consumer dispute resolution',
      p: [
        'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.',
      ],
    },
    {
      h: 'Copyright',
      p: [
        'Content created by the site operators is subject to German copyright law. Review data and map references originate from Google and are subject to Google’s terms (“Powered by Google”).',
      ],
    },
  ],
};

const datenschutzDe: LegalDoc = {
  title: 'Datenschutzerklärung',
  sections: [
    {
      h: '1. Verantwortlicher',
      p: [
        `Verantwortlich im Sinne der DSGVO ist: ${PH.name}, ${PH.street}, ${PH.city}, E-Mail: ${PH.mail}, Telefon: ${PH.phone}.`,
        'Diese Datenschutzerklärung informiert gemäß Art. 13 DSGVO über die Verarbeitung personenbezogener Daten beim Besuch dieser Website.',
      ],
    },
    {
      h: '2. Ihre Rechte als betroffene Person',
      p: [
        'Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie das Recht auf Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO).',
        'Außerdem haben Sie das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren (Art. 77 DSGVO), z. B. bei der Aufsichtsbehörde Ihres Wohnortes oder der für uns zuständigen Behörde.',
      ],
    },
    {
      h: '3. Hosting und Server-Logfiles (GitHub Pages & Domain-DNS bei STRATO)',
      p: [
        'Diese Website wird als rein statische Website über den Dienst GitHub Pages gehostet. Anbieter ist die GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA (für Nutzer im EWR: GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande). Beim Aufruf der Seiten erfasst der Webserver technisch bedingt Server-Logfiles (u. a. IP-Adresse, Datum und Uhrzeit, abgerufene Seite, Browsertyp, Referrer).',
        'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren, schnellen und zuverlässigen Bereitstellung). GitHub, Inc. ist nach dem EU-US Data Privacy Framework (DPF) zertifiziert; ergänzend stützt sich die Datenübermittlung auf EU-Standardvertragsklauseln. Weitere Informationen finden Sie unter https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement.',
        'Die Domain-Registrierung und DNS-Auflösung erfolgt über die STRATO AG, Otto-Ostrowski-Straße 7, 10249 Berlin, Deutschland (Art. 6 Abs. 1 lit. f DSGVO).',
      ],
    },
    {
      h: '4. Sprachwahl und Hinweis-Banner (technisch notwendige Speicherung)',
      p: [
        'Wir speichern Ihre Sprachwahl in einem kleinen Cookie („lang“) bzw. Ihre Kenntnisnahme des Hinweis-Banners im lokalen Speicher Ihres Browsers. Diese Speicherung ist technisch erforderlich, um den von Ihnen gewünschten Dienst bereitzustellen (§ 25 Abs. 2 Nr. 2 TDDDG; Art. 6 Abs. 1 lit. f DSGVO).',
        'Wir setzen keine Tracking- oder Analyse-Cookies ein. Sollten wir dies künftig tun, geschieht das nur nach Ihrer ausdrücklichen Einwilligung.',
      ],
    },
    {
      h: '5. Google Places / Google Maps & OpenStreetMap',
      p: [
        'Bewertungs- und Ortsdaten (Google Places API) werden regelmäßig serverseitig abgerufen und als Teil der statischen Seiten angezeigt. Beim Besuch dieser Seiten wird dafür keine Verbindung Ihres Browsers zu Google aufgebaut.',
        'Klicken Sie auf einen Link zu Google Maps, verlassen Sie unsere Website. Dann verarbeitet Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, Ihre Daten (u. a. IP-Adresse) nach eigener Verantwortung. Informationen finden Sie unter https://policies.google.com/privacy.',
        'Auf den Hafenseiten ist zur nutzerfreundlichen Darstellung von Terminals, Sehenswürdigkeiten, Märkten, Seilbahnen und Fähren standardmäßig eine interaktive Karte eingebunden, die Kartenkacheln der OpenStreetMap Foundation (St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Großbritannien; https://wiki.osmfoundation.org/wiki/Privacy_Policy) lädt. Dabei wird technisch bedingt Ihre IP-Adresse an OpenStreetMap übermittelt (Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an einer anschaulichen Orientierung im Hafen).',
      ],
    },
    {
      h: '6. Affiliate-Partnerprogramme (GetYourGuide, Viator)',
      p: [
        'Auf dieser Website finden Sie Links zu Partnern, u. a. GetYourGuide (GetYourGuide Deutschland GmbH, Sonnenburger Straße 73, 10437 Berlin), Viator (Viator, Inc., Teil der Tripadvisor-Gruppe) sowie zu Kreuzfahrt-Anbietern / Reedereien (z. B. über Affiliate-Netzwerke wie Awin oder direkte Partnerprogramme). Beim bloßen Aufruf unserer Seiten werden keine Partner-Cookies gesetzt.',
        'Erst nach einem Klick auf einen externen Buchungslink öffnet sich die Website des Partners. Dort können Affiliate-Parameter (z. B. unsere Partner-ID) und Cookies verarbeitet werden, damit eine Buchung uns zugeordnet werden kann. Es gelten die Datenschutzbestimmungen des jeweiligen Partners.',
        'Wir erhalten bei einer Buchung ggf. eine Provision, die uns über das jeweilige Partnerprogramm (z. B. per PayPal) ausgezahlt wird. Für Sie entstehen dadurch keine Mehrkosten.',
      ],
    },
    {
      h: '7. Kunden-Tipps & Datenbank (Supabase)',
      p: [
        'Auf den Hafenseiten können Besucher ohne Anmeldung freiwillig eigene Hafen-Tipps einreichen (angegebener Name bzw. Pseudonym und Tipp-Text). Diese Einträge werden bei Supabase (Supabase, Inc.) gespeichert, zunächst nicht öffentlich angezeigt und erst nach Prüfung und Freigabe durch den Webadmin veröffentlicht (maximal 3 Tipps je Hafen).',
        `Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO (Einwilligung durch Absenden) bzw. Art. 6 Abs. 1 lit. f DSGVO (Betrieb und Moderation hilfreicher Reisehinweise). Sie können jederzeit per E-Mail an ${PH.mail} die Löschung Ihres veröffentlichten Tipps verlangen.`,
        'Zusätzlich werden serverseitig Dienste wie Supabase und DeepL zur täglichen Aktualisierung redaktioneller Hafen- und Übersetzungsdaten genutzt.',
      ],
    },
    {
      h: '8. Kontaktaufnahme',
      p: [
        `Wenn Sie uns per E-Mail kontaktieren (${PH.mail}), verarbeiten wir Ihre Angaben zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO) und löschen sie, sobald sie nicht mehr erforderlich sind.`,
      ],
    },
    {
      h: '9. Datensicherheit',
      p: [
        'Diese Website nutzt aus Sicherheitsgründen eine SSL-/TLS-Verschlüsselung (erkennbar an „https://“ und dem Schloss-Symbol im Browser).',
      ],
    },
    {
      h: '10. Aktualität',
      p: [`Stand: ${currentMonthYear('de-DE')}. Wir passen diese Erklärung bei Änderungen an Angebot oder Rechtslage an.`],
    },
  ],
};

const datenschutzEn: LegalDoc = {
  title: 'Privacy policy',
  sections: [
    {
      h: '1. Controller',
      p: [
        `Controller within the meaning of the GDPR: ${PH.name}, ${PH.street}, ${PH.city}, email: ${PH.mail}, phone: ${PH.phone}.`,
        'This privacy policy informs you pursuant to Art. 13 GDPR about the processing of personal data when visiting this website.',
      ],
    },
    {
      h: '2. Your rights',
      p: [
        'You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and the right to object to processing based on legitimate interests (Art. 21 GDPR).',
        'You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR).',
      ],
    },
    {
      h: '3. Hosting and server log files (GitHub Pages & STRATO DNS)',
      p: [
        'This static website is hosted via GitHub Pages, provided by GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA (EEA representative: GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands). When pages are requested, the web server automatically records technical server log files (e.g. IP address, date and time, requested page, browser type, referrer).',
        'Legal basis: Art. 6(1)(f) GDPR (legitimate interest in secure, fast and reliable delivery). GitHub, Inc. is certified under the EU-US Data Privacy Framework (DPF), supplemented by EU Standard Contractual Clauses. Further details: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement.',
        'Domain registration and DNS resolution are provided by STRATO AG, Otto-Ostrowski-Straße 7, 10249 Berlin, Germany (Art. 6(1)(f) GDPR).',
      ],
    },
    {
      h: '4. Language choice and notice banner (technically necessary storage)',
      p: [
        'We store your language choice in a small cookie (“lang”) and your acknowledgement of the notice banner in your browser’s local storage. This storage is technically necessary to provide the service you requested (§ 25(2) no. 2 TDDDG; Art. 6(1)(f) GDPR).',
        'We do not use tracking or analytics cookies. Should we do so in the future, it will only happen with your explicit consent.',
      ],
    },
    {
      h: '5. Google Places / Google Maps & OpenStreetMap',
      p: [
        'Review and place data (Google Places API) are retrieved server-side at regular intervals and displayed as part of the static pages. Visiting these pages does not establish a connection between your browser and Google.',
        'If you click a link to Google Maps you leave our website. Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland then processes your data (e.g. IP address) under its own responsibility. See https://policies.google.com/privacy.',
        'Port pages embed an interactive street & fjord map by default to display terminals, sights, local markets, cable cars and ferries, loading map tiles from the OpenStreetMap Foundation (St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, UK; https://wiki.osmfoundation.org/wiki/Privacy_Policy). For technical reasons your IP address is transmitted to OpenStreetMap (Art. 6(1)(f) GDPR – legitimate interest in clear port orientation).',
      ],
    },
    {
      h: '6. Affiliate partner programmes (GetYourGuide, Viator)',
      p: [
        'This website contains links to partners, including GetYourGuide (GetYourGuide Deutschland GmbH, Sonnenburger Straße 73, 10437 Berlin), Viator (Viator, Inc., part of the Tripadvisor group) as well as cruise line / cruise operator affiliate programmes (e.g. via affiliate networks). No partner cookies are set merely by visiting our pages.',
        'Only after you click an external booking link does the partner’s website open. There, affiliate parameters (e.g. our partner ID) and cookies may be processed so that a booking can be attributed to us. The partner’s privacy policy applies.',
        'We may receive a commission for a booking, paid to us via the respective partner programme (e.g. via PayPal). This causes no extra cost for you.',
      ],
    },
    {
      h: '7. Traveller tips & database (Supabase)',
      p: [
        'On port pages, visitors may voluntarily submit port tips without creating an account (chosen name/pseudonym and tip text). Submissions are stored via Supabase (Supabase, Inc.), remain hidden while pending, and are only published after review and approval by the web admin (maximum 3 published tips per port).',
        `Legal basis: Art. 6(1)(a) GDPR (consent upon submission) and Art. 6(1)(f) GDPR (operating and moderating helpful travel advice). You may request deletion of your published tip at any time by emailing ${PH.mail}.`,
        'In addition, Supabase and DeepL may be used server-side for daily updates of editorial port and translation data.',
      ],
    },
    {
      h: '8. Contact',
      p: [
        `If you contact us by email (${PH.mail}), we process your details to handle your request (Art. 6(1)(b) or (f) GDPR) and delete them once they are no longer required.`,
      ],
    },
    {
      h: '9. Data security',
      p: ['For security reasons this website uses SSL/TLS encryption (recognisable by “https://” and the padlock icon in your browser).'],
    },
    {
      h: '10. Status',
      p: [`Status: ${currentMonthYear('en-US')}. We will update this policy when our services or the legal situation change.`],
    },
  ],
};

export function getImpressum(lang: Lang): LegalDoc {
  return lang === 'de' ? impressumDe : impressumEn;
}

export function getDatenschutz(lang: Lang): LegalDoc {
  return lang === 'de' ? datenschutzDe : datenschutzEn;
}
