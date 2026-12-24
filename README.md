# Rock3 Barber Shop – Warstein (Webdesign & Präsentationsentwurf)

Ein maßgeschneidertes, modernes und responsives Webdesign für den lokalen Betrieb **Rock3 Barber Shop** in 59581 Warstein, Deutschland.

Entwickelt für eine direkte Präsentation beim Inhaber **Ahmad Al Ahmad**.

---

## 💈 Unternehmensdaten & Fakten

- **Betriebsname:** Rock3 Barber Shop
- **Standort:** Hauptstraße 59, 59581 Warstein, Deutschland
- **Inhaber:** Ahmad Al Ahmad
- **Telefon:** [+49 170 4970709](tel:+491704970709)
- **Eröffnung:** August 2025
- **Besonderheiten:**
  - Fundierte Berufserfahrung des Inhabers im Friseurhandwerk mit vorherigen Barbershops in Österreich
  - Moderne Salonausstattung mit bequemen Barber-Sesseln, großflächigen Wandspiegeln und maskuliner Wohlfühl-Lounge
  - Spezieller **kinderfreundlicher Sportwagen-Barbersitz** als Alleinstellungsmerkmal in der Region

---

## 🎨 Design- & Stilkonzept

Das Design wurde nach Maßgabe moderner Luxus-Barbershops und professioneller Webdesign-Agenturen umgesetzt:
- **Farbwelt:** Dunkles Anthrazit und tiefes Schwarz (`#0a0b0d`, `#101216`, `#171920`), kombiniert mit warmem Off-White (`#f5f2eb`) und dezenten Bronze-/Muted-Gold-Akzenten (`#c5a059`, `#e0c283`).
- **Typografie:** Klassisch-edle Überschriften (*Cinzel*) kombiniert mit moderner, hochgradig lesbarer Sans-Serif-Typografie (*Plus Jakarta Sans*).
- **Bildsprache:** Großformatige, stimmungsvolle Barber-Fotografie mit Fokus auf Präzision, Handwerkskunst und Salon-Interieur.
- **Micro-Interactions:** Subtile Hover-Effekte, weiche Übergänge, interaktive Lightbox-Galerie und Live-Öffnungszeiten-Status.

---

## 📐 Webseiten-Struktur & Sektionen

1. **Top Announcement Bar:**
   - Transparenter Demo-Hinweis zur Einstufung als Präsentationskonzept.
2. **Sticky Header & Navigation:**
   - Edles Monogramm-Logo (`R3`), Navigation, Direktanruf-Button und responsive mobile Drawer-Navigation mit Backdrop-Blur.
3. **Hero-Bereich:**
   - Großes cinematisches Barbershop-Hintergrundbild mit dezentem Zoom-Effekt
   - Haupttitel: `ROCK3 BARBER SHOP`
   - Slogan: `Präzision. Stil. Handwerk.`
   - Dynamischer Live-Status-Badge (z. B. *"Jetzt geöffnet"* oder *"Derzeit geschlossen"* basierend auf deutscher Ortszeit)
   - Sofortige Handlungsaufforderungen: `Jetzt anrufen` & `Wegbeschreibung` (Google Maps)
4. **Leistungen & Handwerk:**
   - 4 strukturierte Leistungskarten:
     - *Herrenhaarschnitte* (Fade, Fasson, Schere & Maschine)
     - *Bartpflege und Bartstyling* (Trimmen, Konturierung, Heißtuch & Bartöl)
     - *Konturen und Detailpflege* (Messerscharfe Haarlinien, Nackenausrasur)
     - *Augenbrauenpflege* (Symmetrie & dezente Formgebung)
   - Transparenter Hinweis: `Preise und individuelle Leistungen auf Anfrage vor Ort oder telefonisch` (keine erfundenen Fantasiepreise!)
   - **Besonderes Highlight:** Informationskarte zum kinderfreundlichen Sportwagen-Barbersitz
5. **Über uns (Ahmad Al Ahmad & Rock3):**
   - Vorstellung des Inhabers und seiner langjährigen Erfahrung aus Österreich
   - Eröffnung im August 2025 in Warstein
   - Salonphilosophie und Qualitätsmerkmale
6. **Galerie & Impressionen:**
   - Responsive Bildergalerie (moderne Stühle, Schnitte, Bärte, Werkzeuge)
   - Klickbare Lightbox zur Vollbildbetrachtung mit Tastatursteuerung (`Esc`, `←`, `→`)
   - Eindeutige Kennzeichnung als Demo-Impressionen
7. **Öffnungszeiten mit Live-Status:**
   - Vorläufige Wochenübersicht (Montag–Samstag geöffnet, Sonntag geschlossen)
   - Automatische Markierung des aktuellen Wochentags
   - Leicht konfigurierbar in `index.html` und `js/app.js`
   - Vermerk zur verbindlichen Endabstimmung mit dem Inhaber
8. **Kontakt & Standort:**
   - Klickbare Telefonnummer (`+49 170 4970709`)
   - Vollständige Anschrift (*Hauptstraße 59, 59581 Warstein*)
   - Direkte Navigationslinks (Google Maps & Apple Maps)
   - Stilisierte, interaktive Karten-Grafik mit Warstein-Standortpin
9. **Rechtliche Vorlagen & Demo-Modals:**
   - Modals für *Impressum (Muster mit Pflichtangaben-Platzhaltern)* und *Datenschutzerklärung (Grundstruktur ohne Tracking)*
   - Frei von Tracking-Cookies, Analyseskripten oder unnötigem Ballast

---

## 💻 Lokale Ausführung & Testen

Die Website basiert auf purem, modernem HTML5, CSS3 und JavaScript (Vanilla) und benötigt keine Build-Tools.

### Option 1: Mit Python (integrierter HTTP-Server)
```bash
cd d:\IT\Website-Buisness
python -m http.server 8080
```
Anschließend im Browser öffnen: [http://localhost:8080](http://localhost:8080)

### Option 2: Mit Node.js (npx)
```bash
cd d:\IT\Website-Buisness
npx serve .
```

### Option 3: Direktes Öffnen
Die Datei `index.html` kann direkt per Doppelklick in jedem modernen Webbrowser (Chrome, Edge, Firefox, Safari) geöffnet werden.

---

## 📝 Hinweise für die Übergabe an Herrn Ahmad Al Ahmad

Vor einem offiziellen Go-Live auf einer eigenen Domain (z. B. `rock3-barbershop-warstein.de`) sind folgende Schritte vorgesehen:
1. **Öffnungszeiten:** Bestätigung der hinterlegten Zeiten (Mo–Mi 08:00–19:00, Do–Fr 08:00–20:00, Sa 08:00–18:00).
2. **Rechtliches (Impressum & Datenschutz):** Eintragung der geschäftlichen E-Mail-Adresse und ggf. Umsatzsteuer-ID / Handwerkskammer-Registrierung im Impressum-Modal.
3. **Eigene Fotos (optional):** Sobald Originalfotos des Warsteiner Salons und des Sportwagen-Sitzes vorliegen, können diese 1:1 gegen die Demo-Platzhalterbilder ausgetauscht werden.
