# Plan: kontaktformuläret, integritetstext och säker route handler

## Kortversion

Besökaren ser en kort text under skicka-knappen om vad namn och e-post används till, och
servern tar bara emot rimliga fält och skickar dem escapade i mejlet.

1. `src/app/api/contact/route.ts`: validera fälten (typ, trimmad längd, e-postformat), escapa
   all text i mejlets HTML, lägg till en ren textversion, fånga fel och svara allmänt.
2. `src/components/contact.tsx`: `maxLength` på fälten (samma gränser som servern) och en
   integritetstext under knappen.
3. `se.json` / `en.json`: ny nyckel `contact.privacy` på samma plats i båda.

_Senare:_ en hel integritetspolicy-sida, skydd mot spam (honeypot, rate limit).
_Inte:_ cookies eller en cookie-banner (sidan sätter inga), byte från Nodemailer.

Läge: steg 3 av 6 klart, steg 4 provat av Claude 2026-12-05. Nästa: användaren provar själv, sedan /granska-mot-planen.

## Överens (grill-me)

- **Gör:** texten nedan ("raderas när det inte längre behövs"), Google nämns inte, gränser
  100/254/5000, allmänt felmeddelande vid 400 som i dag.
- **Gör inte:** cookie-banner, policy-sida, spamskydd, byte från Nodemailer.
- **Antar:** kontakt@kodochdesign.se tar emot mejl (står redan i sidfoten).

## Texter

Ny nyckel `contact.privacy`, efter `contact.error`:

- **sv:** "Jag använder ditt namn och din e-post bara för att svara på ditt meddelande. Det
  sparas i min inkorg och raderas när det inte längre behövs. Vill du att jag raderar det
  tidigare? Mejla kontakt@kodochdesign.se."
- **en:** "I only use your name and email to reply to your message. It is stored in my inbox
  and deleted when it is no longer needed. Want me to delete it sooner? Email
  kontakt@kodochdesign.se."

Jag-form, inga tankstreck, inga påståenden om kompetens.

## Gränser (server och klient lika)

| Fält    | Krav                                                      |
| ------- | --------------------------------------------------------- |
| name    | sträng, 1–100 tecken efter trim, radbrytningar tas bort   |
| email   | sträng, högst 254 tecken, enkelt format `x@y.z` utan blanksteg |
| message | sträng, 1–5000 tecken efter trim                          |

## Risker

- **Klienten visar fel för giltiga meddelanden** om gränserna skiljer sig. Undviks med samma
  siffror och `maxLength` i formuläret; ett 400-svar visar samma allmänna felmeddelande som i dag.
- **Header injection** via namnet i ämnesraden. Radbrytningar tas bort ur namnet; e-posten
  måste matcha formatet innan den blir `replyTo`.
- **Trasig JSON** gör att `req.json()` kastar. Fångas och ger 400.
- **Nodemailer-fel** ger i dag Nexts standard-500. Fångas, loggas på servern med
  `console.error`, klienten får `{ error: "..." }` utan detaljer.
- **Pågående omdesign** i samma filer (ostagade ändringar). Jag ändrar bara formulärets slut och
  route-filen, och följer klasserna som redan finns (`text-ink`).

## Säkerhet

Validering på servern, escaping av `& < > " '`, inga `err.message` till klienten, inga nya
miljövariabler.

## Verifiering

- `npx tsc --noEmit`, `npm run build` (route ändras), samma nycklar i båda språkfilerna.
- Starta `npm run dev`, se integritetstexten på sv och en i 320 px, telefon och dator.
- Anropa `/api/contact` med trasiga data (tomma fält, fel e-post, för långt meddelande,
  trasig JSON) och kontrollera 400-svaren. **Inget riktigt mejl skickas** utan ditt ja.
