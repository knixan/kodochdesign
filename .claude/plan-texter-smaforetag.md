# Nya texter och nytt upplägg: småföretag och längre konsultuppdrag

## Kortversion

Besökaren förstår direkt att Josefine bygger system åt småföretag, ser beviset i caset Skeninge VVS och hittar ett eget block för längre konsultuppdrag.
1. Skriv om alla texter i `se.json` och `en.json` enligt tabellerna nedan.
2. `projects.tsx`: stort case för Skeninge VVS, tre projektkort och en rad med egna projekt (Hittajobb, Workeatout) utan bild.
3. `services.tsx`: fyra kort i stället för sex, i ett rutnät med två kolumner.
4. Ny `consulting.tsx`: block för längre konsultuppdrag.
5. `page.tsx` och `Navbar.tsx`: ordningen Hero, Projekt, Tjänster, Konsult, Arbetssätt, Om mig, Kontakt.
6. `contact.tsx`: nya ikoner till de tre nya fördelarna. `layout.tsx`: ny titel, beskrivning och nyckelord.
7. `AGENTS.md`: regeln om AI och regeln om C#/.NET, React Native och PWA (bara om Josefine säger ja).
Senare: skärmbild av själva systemet för Skeninge VVS-loggen, Figma-bild av Hittajobb, engelska som indexeras.
Inte: ny design, nya färger, kontaktformulärets logik, prissidan, borttagning av bildfiler.

Läge: steg 3 av 6 klart, steg 4 provat av Claude 2026-12-05 (sv/en, 320/390/1280, inga fel). Nästa: Josefine provar själv, sedan /granska-mot-planen.

## Samsyn

- Mockup-bilder som saknas lägger Josefine in själv senare. Projektlistan i `projects.tsx` har en valfri `image`. Utan bild blir kortet ett textkort, med bild ett vanligt kort i lightboxen. Ändringen av `AGENTS.md` ingår.

## Förutsättningar

- Codex ljusa och redaktionella design (Playfair, Inter, salvia) ligger ocommittad i samma filer. Planen bygger på den och ändrar inte klasser, färger eller typsnitt utöver det som står här.
- Bekräftat 2026-12-05: Skeninge VVS får visas som case. Första samtalet är gratis. Hittajobb är inte publicerat, och en Figma-bild kommer senare. Kunduppdrag: Skeninge VVS (hemsida och system), Jonny Eriksson Konst, Sweet Time UF. Egna: Knegarloggen (växte ur Skeninge VVS), Hittajobb, Workeatout, Näthänget, Kläder efter väder. PWA, inte mobilappar. C#/.NET och React Native skrivs inte ut.
- Ingen uppgift om antal anställda eller om systemet används dagligen skrivs ut, eftersom det inte är bekräftat.

## Upplägg

| Ordning | Sektion | id | Komponent |
| --- | --- | --- | --- |
| 1 | Hero | `home` | `hero.tsx` (bara texter) |
| 2 | Projekt: case, tre kort, egna projekt | `projekt` | `projects.tsx` |
| 3 | Tjänster: fyra kort | `tjanster` | `services.tsx` |
| 4 | Konsultuppdrag | `konsult` | ny `consulting.tsx` |
| 5 | Arbetssätt | `arbetssatt` | `process.tsx` (bara texter) |
| 6 | Om mig | `om-mig` | `about-us.tsx` (bara texter) |
| 7 | Kontakt | `kontakt` | `contact.tsx` (ikoner) |

Navigationen: Hem, Projekt, Tjänster, Om mig, Kontakt.

**Projektsektionen.** Överst ett stort case i två kolumner på dator (bild till vänster, text till höger), staplat på mobil. Bilden är `skeningevvs.png` (hemsidan på tre skärmar) tills en skärmbild av systemet finns. Under det tre kort som i dag: Knegarloggen, Jonny Eriksson Konst, Sweet Time UF. Sist en rad med rubriken "Egna projekt just nu" och två textkort utan bild: Hittajobb (märkt Pågår) och Workeatout. Varje kort har en etikett: Kunduppdrag eller Eget projekt. Lightboxen får fyra bilder (caset och de tre korten).

**Tjänster.** Fyra kort med samma utseende som i dag, `sm:grid-cols-2` även på stor skärm så att inget kort blir ensamt. Ikoner: `FiSearch`, `FiDatabase`, `FiGlobe`, `FiPenTool`.

**Konsultblocket.** En yta i `bg-sand` med etikett, rubrik, text, teknikbrickor i samma stil som tjänsternas och en knapp till `#kontakt`.

## Texter

Alla nycklar läggs i samma ordning i båda filerna. Svenskan har inga tankstreck i meningarna.

### nav

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `services` | Tjänster | Services |

### hero

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `badge` | Fullstackutvecklare för småföretag | Full-stack developer for small businesses |
| `titleStart` | Från problem till | From problem to |
| `titleHighlight` | fungerande system. | working system. |
| `description` | Jag heter Josefine och bygger webbappar, webbutiker och hemsidor åt småföretag. Jag börjar med att förstå hur du jobbar och vad som tar tid. Sedan bygger jag det som behövs, från databas till gränssnitt. | I’m Josefine, and I build web apps, online shops and websites for small businesses. I start by understanding how you work and what takes up your time. Then I build what you need, from the database to the interface. |
| `cta` | Berätta vad du behöver | Tell me what you need |
| `ctaSecondary` | Se vad jag har byggt | See what I’ve built |
| `availability` | Östergötland och distans · även längre konsultuppdrag | Östergötland and remote · longer assignments too |

`imageAlt` behålls.

### projects

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `eyebrow` | Projekt | Projects |
| `heading` | Det här har jag byggt | What I’ve built |
| `subtitle` | Kunduppdrag och egna projekt. Jag har designat och byggt alla själv. Klicka på en bild för att se den större. | Client work and my own projects. I designed and built all of them myself. Click an image to see it larger. |
| `labels.client` | Kunduppdrag | Client project |
| `labels.own` | Eget projekt | Own project |
| `labels.ongoing` | Pågår | In progress |
| `ownHeading` | Egna projekt just nu | My own projects right now |
| `case.name` | Skeninge VVS | Skeninge VVS |
| `case.heading` | Från hemsida till eget fakturasystem | From website to a custom invoicing system |
| `case.paragraph1` | Skeninge VVS är en VVS-firma i Skänninge. Först byggde jag företagets hemsida. Sedan byggde jag ett system efter hur firman jobbar: jobb, kunder, offerter och fakturor som PDF med ROT-avdrag och omvänd moms. Grossistens prislistor går att läsa in direkt, och allt fungerar i mobilen ute på jobbet. | Skeninge VVS is a plumbing and heating company in Skänninge. First I built the company’s website. Then I built a system around how the company works: jobs, customers, quotes and PDF invoices with ROT tax deduction and reverse-charge VAT. The wholesaler’s price lists can be imported directly, and everything works on a phone out on the job. |
| `case.paragraph2` | Ur det växte Knegarloggen fram: samma idé som en tjänst för fler småföretagare. | That work grew into Knegarloggen: the same idea as a service for more small business owners. |
| `case.tags` | Next.js, PostgreSQL, PDF-fakturor, ROT | Next.js, PostgreSQL, PDF invoices, ROT |
| `case.imageAlt` | Skeninge VVS hemsida på dator, surfplatta och mobil. | The Skeninge VVS website on desktop, tablet and phone. |

`roles` tas bort (används bara i `projects.tsx`, som byter till `labels`).

Projektkort (`items.<nyckel>`):

| Nyckel | Fält | Svenska | Engelska |
| --- | --- | --- | --- |
| `knegarloggen` | type | SaaS-tjänst | SaaS product |
| | description | Jobblogg och fakturering för småföretagare. Tre appar från samma kod: för hantverkare med ROT, hushållsnära tjänster med RUT och frilansare. Prenumeration via Stripe, och appen går att installera i mobilen. | Job log and invoicing for small business owners. Three apps from the same code: for tradespeople with ROT, household services with RUT, and freelancers. Stripe subscriptions, and the app can be installed on a phone. |
| `jonnyEriksson` | type | Webbutik | Online shop |
| | description | Webbutik för posters och prints med kassa och adminpanel. Konstnären ändrar själv texter och bilder i Sanity. | Online shop for posters and prints with checkout and an admin panel. The artist edits texts and images directly in Sanity. |
| `sweetTimeUf` | name (ny) | Sweet Time UF | Sweet Time UF |
| | type | Webbutik | Online shop |
| | description | Webbutik för profilprodukter och godis med varianter, orderhantering, PDF-fakturor och adminpanel. Kunderna laddar upp egna designfiler. | Online shop for branded products and sweets with variants, order handling, PDF invoices and an admin panel. Customers upload their own design files. |
| `hittajobb` (ny) | name | Hittajobb | Hittajobb |
| | type | Webbapp med AI | Web app with AI |
| | description | Samlar jobbannonser från flera källor. AI rankar annonserna mot dina sökprofiler, föreslår profiler utifrån ditt CV och skriver utkast till personliga brev. | Collects job ads from several sources. AI ranks the ads against your search profiles, suggests profiles based on your CV and drafts cover letters. |
| `workeatout` (ny) | name | Workeatout | Workeatout |
| | type | SaaS-tjänst | SaaS product |
| | description | Kost och träning i samma app. Välj recept för veckan och få en färdig inköpslista, ett träningsschema och en matdagbok. | Food and training in one app. Pick recipes for the week and get a ready shopping list, a training schedule and a food diary. |
| `nathanget` | description | Mötesplats för unga med profiler, gästböcker, klotterplank och gruppchatt. | A meeting place for young people with profiles, guestbooks, graffiti walls and group chat. |

Övriga projekt (Visitum, Motionzone, Kläder efter väder, B-Movies, Skeninge VVS) visas inte och behålls oförändrade. Näthänget visas inte heller, men påståendet om mobilapp tas bort.

### services

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `eyebrow` | Tjänster | Services |
| `heading` | Det här kan jag hjälpa dig med | How I can help you |
| `analysis.title` | Förstå vad som behöver lösas | Understand what needs solving |
| `analysis.description` | Jag sätter mig in i hur du jobbar i dag och vad som tar onödig tid. Sedan föreslår jag den enklaste lösningen som räcker. | I get to know how you work today and what takes up unnecessary time. Then I suggest the simplest solution that does the job. |
| `analysis.tags` | Problemanalys, Offert | Problem analysis, Quote |
| `systems.title` | Webbappar och system | Web apps and systems |
| `systems.description` | Inloggning, databas, adminpanel, fakturor som PDF, betalningar och prenumerationer. Appen går att installera i mobilen. | Login, database, admin panel, PDF invoices, payments and subscriptions. The app can be installed on a phone. |
| `systems.tags` | React, Next.js, Node.js, PostgreSQL, Stripe | samma |
| `websites.title` | Hemsidor och webbutiker | Websites and online shops |
| `websites.description` | Snabba sidor som syns i sökningar, med kassa när du säljer och ett CMS där du själv ändrar texter och bilder. | Fast sites that show up in search, with checkout when you sell and a CMS where you edit texts and images yourself. |
| `websites.tags` | Next.js, Sanity, SEO | samma |
| `design.title` | Design och grafisk profil | Design and visual identity |
| `design.description` | Logotyp, färger och typsnitt. Gränssnittet ritar jag i Figma innan jag bygger, så att du ser hur det blir. | Logo, colours and typefaces. I draw the interface in Figma before I build it, so you can see how it will look. |
| `design.tags` | Figma, Logotyp, Grafisk profil | Figma, Logo, Visual identity |

`frontend`, `backend`, `applications`, `integrations` och `graphic` tas bort.

### consulting (ny)

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `eyebrow` | Konsultuppdrag | Consulting |
| `heading` | Behöver ditt företag en utvecklare en period? | Does your company need a developer for a while? |
| `text` | Jag tar också längre uppdrag som fullstackutvecklare. Jag skriver tester för det som är viktigt och låter CI kontrollera koden vid varje ändring. På plats i Östergötland eller på distans. | I also take on longer assignments as a full-stack developer. I write tests for what matters and let CI check the code on every change. On site in Östergötland or remote. |
| `tags` | TypeScript, React, Next.js, Node.js, PostgreSQL, Vitest, GitHub Actions | samma |
| `cta` | Hör av dig om ett uppdrag | Get in touch about an assignment |

### process

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| steg 1 | **Samtal:** Du berättar hur du jobbar och vad som skaver. Jag frågar tills jag förstår problemet. | **Conversation:** You tell me how you work and what’s getting in the way. I ask questions until I understand the problem. |
| steg 2 | **Förslag:** Du får ett förslag och en offert. Behövs det ritar jag lösningen i Figma så att du ser hur den blir. | **Proposal:** You get a proposal and a quote. If needed, I draw the solution in Figma so you can see how it will look. |
| steg 3 | **Bygge i små steg:** Du får testa tidigt och säga till medan det fortfarande är lätt att ändra. | **Building in small steps:** You get to try things early and speak up while it’s still easy to change. |
| steg 4 | **Lansering:** Jag visar hur allt fungerar och finns kvar när du vill ändra något. | **Launch:** I show you how everything works, and I’m still here when you want to change something. |
| `engagement` | Första samtalet kostar inget. Jag tar uppdrag som avgränsade projekt eller per timme. | The first conversation is free. I take on projects with a set scope or work by the hour. |

### about

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `headingStart` | En kontakt (med mellanslag) | One contact (med mellanslag) |
| `headingHighlight` | hela vägen | all the way |
| `paragraph1` | Jag heter Josefine och driver Kod & Design i Östergötland. Jag är fullstackutvecklare och bygger i TypeScript med React, Next.js, Node.js och PostgreSQL. | I’m Josefine and I run Kod & Design in Östergötland. I’m a full-stack developer and build in TypeScript with React, Next.js, Node.js and PostgreSQL. |
| `paragraph2` | Jag vill förstå verksamheten bakom koden. När jag byggde åt Skeninge VVS satte jag mig in i hur ROT-avdrag och omvänd moms ska stå på en faktura, så att systemet blev rätt. | I want to understand the business behind the code. When I built for Skeninge VVS, I learned how ROT deduction and reverse-charge VAT must appear on an invoice, so the system would be right. |
| `paragraph3` | Jag gör också design: logotyper, grafiska profiler och gränssnitt i Figma. Du pratar med samma person från första samtalet till lansering. | I also do design: logos, visual identities and interfaces in Figma. You talk to the same person from the first conversation to launch. |
| `imageAlt` | Josefine, fullstackutvecklare på Kod & Design | Josefine, full-stack developer at Kod & Design |
| `strengths` | Samma person från idé till lansering · Småföretag och längre konsultuppdrag · Östergötland och distans | The same person from idea to launch · Small businesses and longer assignments · Östergötland and remote |

### contact

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `heading` | Vad behöver du lösa? | What do you need to solve? |
| `subtitle` | Beskriv kort hur det fungerar i dag och vad du vill ändra. Jag svarar inom 1–2 arbetsdagar. | Briefly describe how things work today and what you want to change. I reply within 1–2 business days. |
| fördel 1 | **Du pratar direkt med mig:** Ingen säljare och ingen mellanhand. | **You talk directly to me:** No salesperson and no middleman. |
| fördel 2 | **Första samtalet kostar inget:** Du får höra vad jag föreslår innan något kostar pengar. | **The first conversation is free:** You hear what I suggest before anything costs money. |
| fördel 3 | **Ärliga råd:** Jag säger till om något inte behövs, även om uppdraget blir mindre. | **Honest advice:** I’ll tell you if something isn’t needed, even if it makes the job smaller. |
| `messagePlaceholder` | Vad gör ditt företag, vad vill du lösa och när vill du komma igång? | What does your company do, what do you want to solve and when would you like to start? |

Ikoner i `contact.tsx`: `FiUser`, `FiMessageCircle`, `FiCheckCircle`.

### Metadata (`layout.tsx`)

- Titel: `Kod & Design | Fullstackutvecklare för småföretag i Östergötland`
- Beskrivning, även Open Graph och Twitter: `Jag bygger webbappar, webbutiker och hemsidor åt småföretag och tar längre konsultuppdrag. Östergötland och distans.`
- Nyckelord läggs till: `småföretag`, `webbapp`, `e-handel`, `systemutveckling`. Inga tas bort.

### AGENTS.md (bara efter ja)

I § Texter, punkten "Påstå bara det hon kan", ersätts slutet med: *AI-funktioner får nämnas som en del av projektet Hittajobb, men inte som en tjänst. Skriv inte ut C#/.NET eller React Native, och kalla PWA:er för appar som går att installera i mobilen, aldrig mobilappar.*

## Risker

- **Ocommittad design från Codex i samma filer.** Mina ändringar blandas med Codex diff. Rekommendation: Josefine committar Codex arbete först, så att den här ändringen blir en egen diff. Jag ändrar bara de rader planen nämner.
- **Saknade nycklar.** `services.tsx` läser nycklarna från en lista, och `projects.tsx` läser `items.<nyckel>.name`. `sweetTimeUf` saknar `name` i dag och får det. Kontroll: skript som jämför alla nycklar i båda filerna, och att varje nyckel som komponenterna läser finns.
- **Ankare.** `#projekt`, `#tjanster`, `#om-mig`, `#kontakt` behålls. Nytt `#konsult` ligger inte i menyn. Ordningen i menyn ändras så att den följer sidan.
- **Lightbox.** Index i bildlistan måste stämma med det man klickar på. Caset blir index 0 och korten 1–3.
- **Engelska rubriker är längre** ("Does your company need a developer for a while?"). Rubrikerna har redan `text-balance` och `clamp`. Kontroll vid 320 px.
- **Caset visar hemsidan, texten handlar om systemet.** Det accepteras tills en skärmbild av systemet finns. Alt-texten beskriver bilden ärligt.
- **Påståenden.** Alla tekniska påståenden finns i projektens README (ROT, omvänd moms, grossistens prislistor, Stripe, PWA, Vitest, CI). Inget om antal anställda eller daglig användning.

## Säkerhet

Kontaktformulärets route handler, validering och miljövariabler ändras inte. Bara texter och ikoner i `contact.tsx`.

## Verifiering

- `npx tsc --noEmit`, `npm run build` (metadata ändras). `npm run lint` lagas inte här.
- Skript: samma nycklar i `se.json` och `en.json`, och inga tankstreck mitt i svenska meningar.
- `/granska-i-appen`: svenska och engelska vid 320, 390 och 1280 px. Hela sidan, menyankarna, lightboxen för caset och korten, ingen sidscroll, inga råa nycklar på sidan, konsolen.
- Formuläret skickas inte.
