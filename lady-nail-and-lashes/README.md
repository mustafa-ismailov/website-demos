# Lady Nail & Lashes — Meschede (Website-Konzept & Demo)

Unabhängiges, unverbindliches Website-Konzept zu Präsentationszwecken für **Lady Nail & Lashes** in 59872 Meschede, Deutschland.

> **Wichtiger Demo-Hinweis:** Dies ist **nicht** die offizielle Website von Lady Nail & Lashes. Das Projekt wurde nicht vom Unternehmen beauftragt. Alle Seiten sind mit `noindex, nofollow` versehen, enthalten keine erfundenen Preise, Öffnungszeiten, Mitarbeiterdaten oder Kundenrezensionen und erheben keinerlei Nutzerdaten.

---

## 1. Verifizierte Basisdaten (öffentliche Quellen)

- **Name:** Lady Nail & Lashes
- **Kategorie:** Nagelstudio / Beauty
- **Adresse:** Zeughausstraße 4, 59872 Meschede, Deutschland
- **Öffentliche Telefonnummer:** `+49 1520 1876084` (`tel:+4915201876084`)
- **WhatsApp-Direktlink:** `https://wa.me/4915201876084`
- **Google Maps Route:** `https://www.google.com/maps/search/?api=1&query=Zeughausstra%C3%9Fe+4%2C+59872+Meschede`
- **Öffentlicher Bewertungsstand (Recherchezeitpunkt):** 5,0 / 5 Sterne (ca. 40 öffentliche Bewertungen)

---

## 2. Projektstruktur

```text
lady-nail-and-lashes/
├── index.html                        # Hauptseite (Hero, Ethos, Behandlungen, Galerie, Studio, Vertrauen, Termin-CTA, Kontakt)
├── impressum.html                    # Platzhalter-Impressum (§ 5 DDG) mit noindex, nofollow
├── datenschutz.html                  # Datenschutz-Musterentwurf (kein Tracking, keine Cookies, noindex, nofollow)
├── netlify.toml                      # Vorbereitete Hosting-/Header-Konfiguration (noch nicht deployed)
├── README.md                         # Projektdokumentation
└── src/
    ├── assets/
    │   ├── favicon.svg               # Minimalistisches Monogramm-Favicon („L“)
    │   └── images/                   # 12 eigens erstellte, für Web optimierte WebP-Symbolbilder
    │       ├── hero-nails.webp
    │       ├── studio-atmosphere.webp
    │       ├── treatment-nails.webp
    │       ├── treatment-lashes.webp
    │       ├── treatment-pedicure.webp
    │       ├── treatment-headspa.webp
    │       ├── gallery-french.webp
    │       ├── gallery-lashes-calm.webp
    │       ├── gallery-nude-gloss.webp
    │       ├── gallery-hygiene.webp
    │       ├── gallery-lashes-detail.webp
    │       └── gallery-spa-ritual.webp
    ├── components/
    │   └── studio-data.js            # Zentrale Trennung verifizierter Fakten & offener Freigabepunkte
    ├── scripts/
    │   └── main.js                   # Vanilla JS: Mobile Drawer, Galerie-Filter, Tastatur-Lightbox, Scroll-Spy, Adresse kopieren
    └── styles/
        ├── tokens.css                # Design-Tokens (Farbpalette, Typografie, Abstände, Bewegung)
        ├── base.css                  # Reset, Typografie-Basis, Fokus- & Reduced-Motion-Regeln
        ├── components.css            # Header, Drawer, Buttons, Status-Tags, Lightbox, Toast
        └── sections.css              # Sektionslayouts (Hero bis Footer & Rechtliches)
```

---

## 3. Technologien & Designsystem

- **Frontend:** Semantisches **HTML5**, modulares **CSS3** (Custom Properties, Grid, Flexbox) und barrierefreies **Vanilla JavaScript** — ohne Framework-Ballast, ohne Build-Tooling und ohne Drittanbieter-Abhängigkeiten.
- **Farbpalette:**
  - Primärer Hintergrund: `#F8F5F0` (Warmes Alabaster)
  - Sekundäre Flächen: `#FFFFFF` (Reinweiß) & `#EFE9E0` (Warmes Sand)
  - Soft Rose: `#E8D5D1`
  - Akzent: `#B98787` (Flächen/Linien) sowie kontrastoptimiertes `#7F5252` für kleinen Text (WCAG AA)
  - Primärtext: `#352A28` (Warmes Espresso-Anthrazit)
- **Typografie:** *Cormorant Garamond* (Überschriften) kombiniert mit *DM Sans* (Fließtext & Navigation).
- **Performance & Datenschutz:**
  - Alle 12 Bilder sind als lokale, größenoptimierte `.webp`-Dateien (57–106 KB) mit festen `width`/`height`-Attributen (kein Layout-Shift) und `loading="lazy"` unterhalb des Folds eingebunden.
  - Keine Formulare zur Datenerhebung, keine Cookies, kein Analytics/Tracking und kein vorab geladenes Google-Maps-Iframe.

---

## 4. Lokale Ausführung

Es ist kein Build-Schritt erforderlich. Die Website kann direkt über jeden lokalen Webserver gestartet werden:

### Option A: Python (empfohlen)
```bash
cd d:\IT\Website-Buisness\lady-nail-and-lashes
python -m http.server 8080
```
Danach im Browser öffnen: `http://localhost:8080`

### Option B: Node.js (`npx serve`)
```bash
cd d:\IT\Website-Buisness\lady-nail-and-lashes
npx serve .
```

### Option C: Direkt im Browser
`index.html` kann direkt per Doppelklick geöffnet werden (alle relativen Pfade funktionieren statisch).

---

## 5. Build & Deployment (erst nach ausdrücklicher Freigabe)

- **Build:** Kein Build-Prozess nötig — das Projekt ist direkt statisch auslieferbar (`publish = "."`).
- **Deployment (z. B. Netlify):**
  - Eine vorbereitete `netlify.toml` liegt bereits im Projektordner und setzt standardmäßig `X-Robots-Tag: noindex, nofollow` sowie grundlegende Security-Header (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
  - **Wichtig:** Noch nicht veröffentlichen, bis der Einsatz ausdrücklich freigegeben wurde. Für eine spätere Vorschau über Netlify CLI:
    ```bash
    cd d:\IT\Website-Buisness\lady-nail-and-lashes
    netlify deploy
    ```
  - Erst nach offizieller Beauftragung und vollständiger Freigabe durch Lady Nail & Lashes:
    1. `noindex, nofollow` aus `<meta name="robots">` in allen HTML-Dateien und `X-Robots-Tag` in `netlify.toml` entfernen.
    2. Demo-Banner sowie Platzhalter-Hinweise entfernen.
    3. Google Fonts lokal als `.woff2` unter `src/assets/fonts/` selbst hosten (DSGVO).

---

## 6. Fehlende Unternehmensinformationen (zur Abstimmung mit der Inhaberin)

Folgende Informationen lagen bei der Erstellung nicht verifiziert vor und wurden bewusst **nicht erfunden**:

1. **Offizielles Markenbild:** Eigenes Logo, offizieller Slogan/Claim und gewünschte Farbwelt.
2. **Verbindliches Behandlungsmenü:** Exakte Leistungen, verwendete Methoden/Techniken, Behandlungsdauern und verbindliche Preise (insbesondere auch Bestätigung, ob Pediküre und Head Spa aktuell regulär angeboten werden).
3. **Öffnungszeiten:** Verbindliche Öffnungszeiten von Montag bis Sonntag sowie ggf. Hinweise zu Terminen nach Vereinbarung.
4. **Originalfotografie:** Autorisierte Fotos des Studios in der Zeughausstraße 4 sowie echter eigener Nagel- und Wimpernarbeiten (zum 1:1-Austausch gegen die aktuellen WebP-Symbolbilder in `src/assets/images/`).
5. **Über-uns-Inhalte:** Name der Inhaberin / Teamvorstellung, persönliche Studio-Philosophie oder gewünschte Schwerpunkte.
6. **Weitere offizielle Kanäle:** Offizielle geschäftliche E-Mail-Adresse sowie ggf. verifizierte Instagram-/Social-Media-Profile.
7. **Rechtliche Pflichtangaben:** Vollständige Betreiberangaben für das Impressum (§ 5 DDG, Rechtsform, ggf. USt-IdNr.) sowie juristisch geprüfte Datenschutzerklärung für die spätere Live-Domain.

---

## 7. Verbleibende Platzhalter in der Demo

| Bereich | Datei / Ort | Aktueller Status |
| :--- | :--- | :--- |
| Demo-Hinweisbanner & Footer-Vermerk | `index.html`, `impressum.html`, `datenschutz.html` | Kennzeichnet das Projekt transparent als unabhängige Konzept-Demo |
| Behandlungen (01–04) | `index.html#behandlungen` | Leistungsumfang, Dauer und Preisrahmen als editierbare Platzhalter markiert |
| Fotografie (12 Motive) | `src/assets/images/*.webp` | Lizenzfreie, art-directed Symbolbilder — 1:1 durch Originalfotos ersetzbar |
| Persönliche Studio-Vorstellung | `index.html#studio` | Gekennzeichneter editierbarer Bereich für Inhaberin/Team |
| Öffnungszeiten | `index.html#oeffnungszeiten` | Alle Zeilen explizit als `[Zeiten nach Bestätigung]` markiert |
| Impressum & Datenschutz | `impressum.html`, `datenschutz.html` | Rechtskonforme Musterstruktur mit klar sichtbaren `[Hier eintragen]`-Feldern |
| Schrifteinbindung | `<head>` aller HTML-Dateien | Google Fonts in der Demo; vor Go-Live in Deutschland lokal hosten |
