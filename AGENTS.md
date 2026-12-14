# Regler för AI-agenter i det här repot

Skriv på **svenska**: kommentarer, felmeddelanden och commit-meddelanden. Variabel-, funktions- och komponentnamn är på engelska. Allt som syns på sidan finns på **både svenska och engelska** (se § Texter).

## Vad är Kod & Design?

[kodochdesign.se](https://kodochdesign.se) är användarens egen konsultsida. Hon jobbar **ensam**: sidan säljer henne som fullstackutvecklare och konsult som går från ett problem i verksamheten till ett fungerande system. Design (Figma, grafisk profil, logotyp) är en styrka och en tjänst, men inte rubriken. Sidan är en enda startsida med sektioner (hero, tjänster, projekt, process, om mig, kontakt) och ett kontaktformulär som skickar mejl. Prissidan `/priser` är dold med en redirect i `next.config.ts` tills vidare.

| Del       | Teknik                                                                  |
| --------- | ----------------------------------------------------------------------- |
| Ramverk   | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5              |
| UI        | Tailwind v4 (inget komponentbibliotek), `clsx`, `react-icons`           |
| Översätt  | i18next + react-i18next, svenska (standard) och engelska, på klienten   |
| Karusell  | Embla Carousel (`embla-carousel-react`, `embla-carousel-autoplay`)      |
| E-post    | Nodemailer via Gmail SMTP i `src/app/api/contact/route.ts`              |
| Typsnitt  | Poppins via `next/font/google`                                          |
| Paket     | npm (`package-lock.json`)                                               |

`resend` är installerat men används inte. Kontaktformuläret går via Nodemailer. Byt inte utan att fråga.

### Struktur

```
src/app/                    sidor, layout.tsx (metadata/SEO), globals.css, robots.ts, sitemap.ts
src/app/api/contact/        kontaktformulärets route handler (POST, Nodemailer)
src/app/priser/             dold prissida (redirect i next.config.ts)
src/components/             alla sektioner och komponenter (hero, services, projects, contact …)
src/locales/                i18n: i18n.ts, config-lang.ts, use-locales.ts (useTranslate), provider
src/locales/langs/          se.json och en.json, samma nycklar i båda
public/images/              bilder (projekt, hero, carousel …)
```

### Gör så här

- **Komponenter i `src/components/`**, inte i `src/app/`. En sida är tunn: den sätter metadata och renderar komponenter. (`src/app/priser/priser-content.tsx` är ett äldre undantag på en dold sida; flytta den om sidan tas fram igen.)
- **Nya filer i kebab-case** på engelska (`section-heading.tsx` → `SectionHeading`). `Navbar.tsx` och `Footer.tsx` heter som de gör, döp inte om dem i förbifarten.
- **Ingen text i JSX.** All text går via `t("nyckel")` från `useTranslate()` i `@/locales`. Listor hämtas med `t("…", { returnObjects: true })` och typas där de används. Komponenter som använder `useTranslate` är klientkomponenter (`"use client"`).
- **Färger:** sidan är mörk (`bg-[#060818]` i `src/app/page.tsx`). Håll dig till paletten som redan används: `text-white`, `text-slate-300`/`text-slate-400` för brödtext, och accenterna pink/fuchsia, violet och cyan (gradienter `from-pink-… to-cyan-…`). Lägg inte till nya hexkoder eller nya färgfamiljer utan att användaren bett om det. Räkna kontrasten (WCAG AA 4,5:1 för brödtext) när du väljer en ljusare eller mörkare nyans.
- **Mobil först.** Bygg för smal skärm (320 px utan sidscroll) och lägg till `md:`/`lg:` uppåt. Stora tryckytor.
- **Bilder** med `next/image` och riktig `alt`-text på båda språken (via `t`). Lokala bilder i `public/images/<område>/`. En ny extern bildvärd läggs till i `images.remotePatterns` i `next.config.ts`.
- **Ikoner** från `react-icons` (mest `fi`, Feather). Knappar med bara ikon har `aria-label` via `t`.

## Texter

Texterna är det viktigaste på sidan. De här reglerna gäller både `se.json`, `en.json`, metadata i `layout.tsx` och `alt`-texter.

- **Jag, aldrig vi.** Skriv i första person singular på båda språken. Inga team-sektioner, inga "vi", inga andra personer.
- **Inga tankstreck mitt i svenska meningar** (– eller —). Skriv om med punkt, komma eller kolon. Intervall som "1–2 arbetsdagar" går bra. Engelskan får ha tankstreck.
- **Påstå bara det hon kan.** Fullstack (React, Next.js, Node.js, PostgreSQL), problemanalys, Figma-design, grafisk profil och logotyp, AI-assisterad utveckling. Hon har **inte** gjort wireframes, klickbara prototyper eller designsystem, och sidan ska inte påstå moln, realtid eller distribuerade system förrän hon bekräftat det. AI-funktioner får nämnas som en del av projektet Jobbsamlaren, men inte som en tjänst. Skriv inte ut C#/.NET eller React Native, och kalla PWA:er för appar som går att installera i mobilen, aldrig mobilappar. Osäker? Fråga.
- **Samma nycklar i båda filerna**, i samma ordning. En nyckel som saknas visar den råa nyckeln (`hero.badge`) på sidan. Lägger du till eller tar bort en nyckel: gör det i båda filerna samtidigt.
- Engelskan är en översättning, inte en egen text. Ändras svenskan i sak, ändra engelskan.
- Korta, konkreta meningar. Säg vad kunden får, inte hur duktig hon är.

## Kontaktformuläret

- **Servern har sista ordet.** Route handlern validerar varje fält (finns, typ, längd, e-postformat). Klientvalidering går att kringgå.
- **Escapa allt från formuläret** innan det hamnar i mejlets HTML (namn, e-post, meddelande). Annars kan vem som helst skicka HTML och länkar i ett mejl från hennes egen adress.
- **Fel läcker aldrig ut.** Svara med ett allmänt fel till klienten, aldrig `err.message` från Nodemailer. Formuläret visar ett fel som besökaren förstår, på båda språken.
- **Hemligheter** (`SMTP_*`, `CONTACT_TO`) ligger bara i `.env` (gitignore). En ny miljövariabel läggs också i `example.env` och README, med ett platshållarvärde. Inget hemligt får ett `NEXT_PUBLIC_`-prefix.
- **Skicka inte riktiga mejl när du testar** utan att användaren sagt ja: formuläret skickar till hennes inkorg via hennes Gmail.

## SEO

- Metadata (titel, beskrivning, Open Graph, canonical) ligger i `src/app/layout.tsx`, och per sida i dess `page.tsx`. `robots.ts` och `sitemap.ts` i `src/app/`.
- Metadata är på svenska och följer reglerna under § Texter. Ändras positioneringen i texterna, se över metadatan och `keywords` också.
- `<html lang="sv">` är fast. Språkbytet sker på klienten, så engelskan indexeras inte. Ändra inte det utan ett beslut.

## Dokumentation – gissa inte

Versionerna är nyare än det du lärt dig. Slå upp i dokumentationen innan du använder ett API du är osäker på.

- **`llms.txt` är en innehållsförteckning.** Hämta den, hitta rätt sida och hämta bara den sidan (oftast finns en `.md`-version). Hämta aldrig `llms-full.txt`.
- **Kolla versionen.** Dokumentationen beskriver oftast senaste versionen. Stämmer den inte med tabellen: leta efter en versionerad sida eller säg till.

| Bibliotek      | Version | Dokumentation                                                     |
| -------------- | ------- | ----------------------------------------------------------------- |
| Next.js        | 16.1    | https://nextjs.org/docs/llms.txt                                  |
| React          | 19.2    | https://react.dev/llms.txt                                        |
| Tailwind CSS   | 4.1     | https://tailwindcss.com/docs (ingen llms.txt)                     |
| i18next        | 26      | https://www.i18next.com/llms.txt                                  |
| react-i18next  | 17      | https://react.i18next.com/llms.txt                                |
| Embla Carousel | 8.6     | https://www.embla-carousel.com/get-started/react/ (ingen llms.txt) |
| Nodemailer     | 7       | https://nodemailer.com/about/ (ingen llms.txt)                    |
| Resend         | 6       | https://resend.com/llms.txt (installerat, används inte)           |
| react-icons    | 5.5     | https://react-icons.github.io/react-icons/                        |
| Prettier       | 3.8     | https://prettier.io/llms.txt                                      |
| ESLint         | 9       | https://eslint.org/docs/latest/ (ingen llms.txt)                  |
| Vercel         | –       | https://vercel.com/docs/llms.txt                                  |

## Claude Code och Codex

- Båda läser den här filen. Claude Code läser in den via `CLAUDE.md` och använder skills, agenter och hookar under `.claude/`.
- Codex använder skills i `.agents/skills/`, granskarna i `.codex/agents/` och hookarna i `.codex/hooks.json`. Anropa skills med `$namn` i Codex och `/namn` i Claude Code.
- Starta `arbetsflode` för uppgifter som ändrar sidan. `granska-mot-planen` startas uttryckligen av användaren och kör de namngivna granskarna enligt skillen.
- I en betrodd Codex-session, granska och godkänn projektets hookar via `/hooks` i CLI eller klientens hookinställningar där de finns. Då spärras shellkommandon för commit och push och filer lintkontrolleras efter `apply_patch`.
- Hookarna kör Prettier bara om repot har en Prettier-config. Det har det inte i dag, och flera filer är inte Prettier-formaterade. Följ stilen i filen du ändrar och formatera inte om hela filer i förbifarten.
- Båda klienterna använder den privata lärloggen i `.claude/larande/logg.md`.

## Kommandon

```bash
npm run dev                  # http://localhost:3000 (Turbopack)
npx tsc --noEmit             # typkontroll
npm run lint                 # ESLint (se nedan)
npm run build
```

**`npm run lint` är trasigt just nu:** `eslint-config-next` 15.5 går inte ihop med Next 16 och ESLint kraschar innan den läst en fil. Säg till användaren i stället för att laga det i förbifarten; det är en egen uppgift (uppgradera `eslint-config-next` till 16 och byta till dess flat config).

Det finns inga tester. Lägg inte till ett testramverk utan att fråga.

## Klart betyder

1. `npx tsc --noEmit` går igenom. `npm run lint` också, när den är lagad. Kör `npm run build` vid ändringar i konfig, beroenden, routes eller metadata.
2. Nya och ändrade texter finns i både `se.json` och `en.json` och följer § Texter.
3. Ändringar i UI: säg tydligt vad du **inte** har kunnat testa (t.ex. att formuläret faktiskt skickar ett mejl, en riktig telefon).
4. Du har skrivit ett commit-meddelande.
5. Du har avslutat med ett "Lär dig"-block (se nedan), om uppgiften var större än en småfix.

## Lärande

Användaren vill fräscha upp och fördjupa sina kunskaper medan hon bygger, inte bara få koden skriven. Avsluta därför varje **större** uppgift (ny funktion, buggfix med en lärdom, säkerhet, arkitektur) med ett kort block, **efter** sammanfattning och commit-meddelande:

```
**Lär dig: <ämne>**
**Fakta:** en sak från koden du just skrev, med länk till filen/raden.
**Varför:** varför man gör så, och vad som händer om man inte gör det.
**Frågor:**
1. en fråga om just den här koden (förstå, förutsäga eller hitta i koden),
2. en fråga till, gärna en vanlig intervjufråga inom samma ämne.
```

- **Max ca 10 rader och 2 frågor.** Hoppa över för småfix (stavfel, en text, formatering, konfig utan lärdom).
- **Utgå från det som just byggdes**, inte allmänna övningar. Rotera ämnen: TypeScript, React, Next.js (server/klientkomponenter, route handlers, metadata, bilder), i18n, Tailwind och CSS, tillgänglighet, SEO, säkerhet (formulär, e-post, hemligheter), verktyg (git, npm, ESLint).
- **Avslöja inte svaren.** Vänta på användarens svar, rätta kort (rätt/delvis/fel + det viktigaste i 2 till 4 meningar). Säger hon "vet inte": ledtråd först.
- **Logga** varje block i `.claude/larande/logg.md` (privat, gitignore) i samma format som de som redan finns, och uppdatera status när användaren har svarat (`ny` → `rätt`/`delvis`/`fel` + datum). Frågor med `fel` tas upp igen i ett senare block eller i `/quiz`.
- **Nivå:** användaren kan bygga projekt och förstår helheten, men har skrivit lite kod själv på sistone. Svarar hon lätt rätt: gå djupare (avvägningar, alternativ). Svarar hon fel: enklare och mer konkret.
- Användaren styr: "hoppa över" hoppar över ett block, "pausa lärandet" stänger av blocken tills hon säger till, "mer om det här" ger en fördjupning. `/quiz` i Claude Code och `$quiz` i Codex ger 5 repetitionsfrågor ur loggen. Båda versionerna är privata.

## Git

- **Committa och pusha aldrig.** Användaren committar själv. En hook stoppar `git commit` och `git push`.
- Avsluta med ett commit-meddelande på svenska: kort rubrik, tom rad, punktlista. Sist: `Co-Authored-By`-raden från systemet.
- Jobbet sker direkt på `main`.
- Det finns ingen CI och ingen kanban för det här repot. Kontrollerna under § Klart betyder körs lokalt.
