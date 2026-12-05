# Ljus studiodesign för startsidan

## Kortversion

Besökaren möter en varm, ljus och redaktionell konsultportfolio med salviagrön accent, en hero-bild av en laptop med kod och Josefines porträtt i avsnittet om henne.
1. Byt färg- och typsnittssystem i `layout.tsx`, `globals.css` och `page.tsx`.
2. Bygg om navigation och hero i `Navbar.tsx`, `language-switcher.tsx` och `hero.tsx`.
3. Gör kompetens, projekt, arbetssätt, om mig, kontakt och footer till den ljusa studiodesignen.
4. Skapa en varm, fotorealistisk laptopbild för hero och återanvänd befintligt porträtt i om mig.
5. Uppdatera svenska och engelska texter samt svensk metadata för konsultpositioneringen.
6. Typkontrollera, bygg och prova startsidan på svenska och engelska vid 320 px, telefon och dator.
Senare: egna case-sidor för projekten och en separat sida med alla projekt.
Inte: prototyper, wireframes, designsystem, ny kontaktlösning, prissidan eller påståenden om kompetens som inte är bekräftad.

Läge: steg 3 av 6 klart och steg 4 provat lokalt (2026-12-03). Nästa: Josefines egen kontroll på http://localhost:3001, sedan `$granska-mot-planen`.

## Besökarens upplevelse

- Sidan går från mörk neon till varmvit och beige med kolsvart text och salviagröna accenter.
- Uttrycket blir personligt och exklusivt, med tydlig designkänsla men fullstackutveckling som huvudpositionering.
- På dator ligger herotext till vänster och den nya laptopbilden till höger. På 320 px ligger texten först och bilden under, utan sidscroll.
- Befintligt porträtt används i avsnittet om Josefine, inte i hero.
- Knappar är mörka eller salviagröna, hörn är lätt rundade och neon, glow och gradienter tas bort.

## Visuellt system och filer

### Grund

- `src/app/layout.tsx`: byt Poppins till Manrope för rubriker, Inter för brödtext/gränssnitt och IBM Plex Mono för tekniketiketter via `next/font/google`.
- `src/app/globals.css`: registrera fontvariabler och designtokens för `#F8F6F2`, `#EAE5DE`, `#252522`, `#77736C` och `#657363`. Ta bort automatisk mörk färgpalett.
- `src/app/page.tsx`: varmvit sidbakgrund, kolsvart text och inga bakgrundsglöd.
- Maxbredd cirka 1280 px, 80–112 px mellan större sektioner, 8–12 px hörnradie och tunna beige kantlinjer.

### Navigation och hero

- `src/components/Navbar.tsx`: ljus, diskret sticky navigation med textbaserat mörkt Kod & Design-märke eftersom den befintliga neonlogotypen inte passar paletten. Behåll ankare och aktiv länk.
- `src/components/language-switcher.tsx`: ljus meny med samma tillgängliga knappbeteende.
- `src/components/hero.tsx`: två kolumner på dator, text först på mobil, nya CTA-knappar och `next/image` för laptopbilden.
- `public/images/hero/laptop-code.webp`: ny fotorealistisk bild med en modern laptop i en varm, skandinavisk arbetsmiljö. Skärmen visar en delad vy med en neutral webblayout och trovärdig kod. Ingen logotyp, ingen läsbar varumärkestext, inga personer, inget neon.
- Bildens alt-text: `Laptop med en webbsida och kod på skärmen i en varm arbetsmiljö.` / `Laptop showing a web page and code in a warm workspace.`

### Sektioner

- `src/components/services.tsx`: sex kompakta kompetenskort med tunna Feather-ikoner och monoetiketter. Inga dekorativa stockbilder.
- `src/components/projects.tsx`: lyft Knegarloggen, Näthänget och Jonny Eriksson Konst i tre större kort. Behåll fungerande lightbox. Ta inte bort övriga bildfiler eller översättningar.
- `src/components/process.tsx`: fyra numrerade steg i en luftig horisontell följd på dator och staplat på mobil.
- `src/components/about-us.tsx`: återanvänd `public/images/team/josefine.png` i en ren rund bild utan glow. Text och kompetenspunkter balanseras i två kolumner.
- `src/components/contact.tsx`: behåll formuläret och dess befintliga submitflöde, men ge det ljusa fält, tydliga fokuslägen och salviagröna detaljer.
- `src/components/Footer.tsx`: mörk kolsvart footer med ljus text och den textbaserade logotypen.
- `src/components/section-heading.tsx` och `src/components/lightbox.tsx`: anpassa rubriker och lightbox till det nya systemet.

## Texter

Alla följande ändringar görs i samma ordning i `se.json` och `en.json`. Övriga befintliga projekt- och formulärtexter behålls om de inte listas här.

### Navigation

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `nav.services` | Kompetens | Expertise |

### Hero

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `hero.badge` | UI-designer & fullstackutvecklare | UI designer & full-stack developer |
| `hero.titleStart` | Från idé till | From idea to |
| `hero.titleHighlight` | digital produkt. | digital product. |
| `hero.description` | Jag är Josefine, konsult inom UI-design och fullstackutveckling med fokus på frontend. Jag kombinerar design och teknik för att utveckla digitala produkter. | I’m Josefine, a consultant in UI design and full-stack development with a focus on frontend. I combine design and technology to develop digital products. |
| `hero.cta` | Diskutera uppdrag | Discuss a project |
| `hero.ctaSecondary` | Utforska mina projekt | Explore my projects |
| `hero.availability` | Konsultuppdrag · Östergötland och distans | Consulting · Östergötland and remote |
| `hero.imageAlt` | Laptop med en webbsida och kod på skärmen i en varm arbetsmiljö. | Laptop showing a web page and code in a warm workspace. |

`hero.subtitle` och de fyra gamla ikontexterna tas bort eftersom de inte längre används.

### Kompetens

| Område | Svenska | Engelska |
| --- | --- | --- |
| Rubrik | Min kompetens / Design och utveckling för digitala produkter | My expertise / Design and development for digital products |
| UI-design | Gränssnittsdesign i Figma med tydliga flöden, responsiva layouter och ett sammanhållet visuellt uttryck. | Interface design in Figma with clear flows, responsive layouts and a cohesive visual expression. |
| Frontendutveckling | Komponentbaserade, responsiva och tillgängliga gränssnitt i React och Next.js. | Component-based, responsive and accessible interfaces in React and Next.js. |
| Backend och databaser | Serverlogik, datamodellering, API:er och autentisering med Node.js och PostgreSQL. | Server logic, data modelling, APIs and authentication with Node.js and PostgreSQL. |
| Applikationsutveckling | Webbapplikationer, SaaS-lösningar, mobilappar och administrativa gränssnitt. | Web applications, SaaS products, mobile apps and administrative interfaces. |
| Integrationer och funktionalitet | Betalningar, prenumerationer, PDF-generering, CMS och externa API:er. | Payments, subscriptions, PDF generation, CMS platforms and external APIs. |
| Visuell design | Logotyp, grafisk profil, typografi och material för digital kommunikation. | Logos, visual identity, typography and assets for digital communication. |

Inga texter nämner prototyper, wireframes eller designsystem.

### Projekt, arbetssätt, om mig och kontakt

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `projects.eyebrow` | Utvalda projekt | Selected projects |
| `projects.heading` | Projekt som visar min bredd | Projects that show my range |
| `process.heading` | Så jobbar jag | How I work |
| `about.headingStart` + `about.headingHighlight` | Design och kod / i samma roll | Design and code / in one role |
| `contact.heading` | Behöver du förstärkning i ditt team? | Need an extra pair of hands in your team? |
| `contact.subtitle` | Berätta vad du vill lösa, så återkommer jag inom 1–2 arbetsdagar. | Tell me what you need to solve and I’ll reply within 1–2 business days. |

Processens svenska texter skrivs om från `vi` till jag/du utan tankstreck. Engelskan speglar samma innehåll. Kontaktformulärets etiketter, statusmeddelanden och funktion behålls.

### Metadata

- Titel: `Kod & Design | Fullstackutvecklare och UI-designer i Östergötland`
- Beskrivning: `Jag hjälper företag att gå från problem och idé till fungerande digital produkt med UI-design, frontend, backend och databaser. Konsult i Östergötland och på distans.`
- Open Graph och Twitter får motsvarande konsultpositionering och den nya hero-bilden.
- Relevanta nyckelord behålls. `digital produktutveckling`, `fullstackkonsult` och `applikationsutveckling` läggs till.

## Risker och motåtgärder

- **Otillåtna kompetenspåståenden:** underlaget nämner prototyper. De tas bort och texterna begränsas till verifierad kompetens och funktioner som redan beskrivs i befintliga projekt.
- **Logotyp på ljus bakgrund:** befintlig fil är neonfärgad och transparent. Ett textbaserat märke byggs i gränssnittet i stället för att göra en oplanerad logotypredesign.
- **Mobil hero:** två kolumner kan bli för trånga. Vid 320 px staplas text, knappar och bild; inga absoluta bredder används.
- **Engelska texter:** längre engelska rubriker kan bryta korten. Kortens höjd får växa och text trunkeras inte.
- **Projektankare och lightbox:** projektsektionens id och bildöppning behålls trots att endast tre projekt visas.
- **Kontrast:** `#252522` mot `#F8F6F2` ger 14,24:1 och används för brödtext. `#77736C` ger bara 4,37:1 och används därför inte för normal brödtext. Salviagrönt `#657363` ger 4,65:1 mot varmvit och kan användas sparsamt för normal text; knappar får kontrollerad textfärg.
- **Bildgenerering:** kod på AI-genererade skärmar kan bli oläslig. Bilden behandlas som stämningsbild och får ingen text som besökaren behöver kunna läsa.
- **SEO-bild:** den nya bilden behöver beskäras för både hero och 1200 × 630-förhandsvisning utan att motivet kapas.

## Säkerhet

- Kontaktformulärets route handler, Nodemailer och miljövariabler ändras inte.
- Ingen riktig formulärinlämning görs under test eftersom det skulle skicka mejl.
- Formulärets befintliga klientstatus provas visuellt där det går utan nätverksanrop; servervalidering och escaping ligger utanför denna designuppgift.

## Verifiering

- Kör `npx tsc --noEmit` och `npm run build` eftersom metadata och typsnitt ändras.
- `npm run lint` förväntas fortfarande krascha på den dokumenterade versionskonflikten och lagas inte i denna uppgift.
- Jämför rekursivt att svenska och engelska språkfiler har samma nycklar.
- Starta sidan och prova svenska och engelska vid 320 px, en vanlig telefonbredd och datorbredd.
- Öppna och visa skärmbilder för hero, kompetens, projekt, om mig, kontakt och footer i varje relevant bredd.
- Kontrollera navigationsankare, mobilmeny, språkbyte, projekt-lightbox, tangentbordsfokus och konsol.
- Skicka inte formuläret och kontrollera inte riktig telefon i denna miljö; detta redovisas tydligt.

## Resultat av lokal verifiering

- Typkontroll, lint, produktionsbygge och jämförelse av språknycklar gick igenom.
- Startsidan öppnades i Chrome på svenska och engelska vid 320, 390 och 1280 px. Bilder laddade och ingen bredd gav sidscroll. Navigering, mobilmeny, språkbyte, tangentbordsfokus och projektvisning med piltangenter och Esc provades. Inga konsolvarningar eller fel i sista körningen.
- Tomt formulär, felaktig e-postadress, laddning och simulerade svar med 200 och 500 provades. Inget mejl skickades. Telefonbredderna kördes i Chrome på dator.
- Poppins behölls för den dolda prissidan och förladdas inte.

### Bildgenerering

Bildverktyget som är inbyggt i Codex användes för `public/images/hero/laptop-code.webp`. En 1200 × 630-version finns i `public/images/hero/laptop-code-social.jpg`.

> Photorealistic editorial photograph for a Swedish independent full-stack developer and design portfolio hero. Landscape 3:2, comfortably framed for crop to 16:9. Modern unbranded graphite laptop open on a pale oak desk, main subject centered, three-quarter angle with clear view of screen and keyboard. Split screen: a restrained light architectural webpage preview on left, credible TypeScript code with subtle syntax highlighting in dark editor on right. Warm off-white wall, softly out of focus sage green houseplant, white ceramic mug and dark notebook at edge. Soft natural window light, authentic understated Scandinavian workspace, rich tactile detail, calm premium color grading. No people, logos, overlay typography, watermark or neon.

## Samsyn

**Det här gör vi:** Manrope, Inter och IBM Plex Mono, tre utvalda projekt, ett textbaserat Kod & Design-märke och ett komplett kontaktformulär.

**Det här gör vi inte:** se avgränsningen i kortversionen.

**Det här antar vi:** godkännandet gäller de fyra rekommendationerna i planen.
