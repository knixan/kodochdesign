---
name: granska-kritiskt
description: 'Steg 6 i arbetsflödet: granska en ändring kritiskt på fyra axlar: A texter och översättningar (jag-form, tankstreck, sanna påståenden, sv/en lika), B kontaktformulär och säkerhet (validering, escaping, fel som läcker, hemligheter), C UI/UX och tillgänglighet (mobil, kontrast, bilder, tangentbord), D SEO och prestanda (metadata, sitemap, bilder, klientkod). Graderar fynd P0–P3 och prövar varje fynd innan rättning. Use after $granska-mot-planen, or when the user asks to review critically. Triggers on "granska kritiskt", "kritisk granskning", "red team", "är det här rätt", "$granska-kritiskt". Not a general bug hunt: that is /review.'
---

# Granska kritiskt

`$granska-mot-planen` frågar "gjorde vi det vi sa?". Det här steget frågar "är det vi sa
**rätt**, för besökaren och för hur hon framstår?". En plan kan vara uppfylld och texten
ändå sälja fel sak.

## 1. Vad granskas

Jobbet sker på `main` och användaren committar själv. Diffen är därför:

- argumentet om det finns (`HEAD~3`, en commit),
- annars det som inte är committat: `git status --short` och `git diff HEAD`. Nya filer
  syns inte i `git diff`, läs dem direkt.

Läs planfilen om det finns en. Kör bara de axlar diffen rör:

| Axel                                | Rörs när diffen har …                                                       |
| ----------------------------------- | --------------------------------------------------------------------------- |
| **A. Texter och översättningar**    | `src/locales/langs/`, metadata i `layout.tsx`/`page.tsx`, alt-texter        |
| **B. Kontaktformulär och säkerhet** | `src/app/api/`, `contact.tsx`, miljövariabler, `example.env`, `next.config` |
| **C. UI/UX och tillgänglighet**     | `.tsx`, `globals.css`, bilder i `public/`                                   |
| **D. SEO och prestanda**            | metadata, `robots.ts`, `sitemap.ts`, bilder, nya beroenden, `"use client"`  |

## 2. Axlarna, vad som granskas och mot vad

**A. Texter och översättningar, mot `AGENTS.md` § Texter**

- Jag-form på båda språken. Inget "vi", inget team.
- Inga tankstreck (– —) mitt i svenska meningar. Sök: `grep -n "[–—]" src/locales/langs/se.json`
  och bedöm varje träff (intervall är ok).
- Varje påstående om kompetens: har hon det? Inga wireframes, klickbara prototyper,
  designsystem, moln, realtid eller AI-integration i produkter utan bekräftelse.
- Samma nycklar i `se.json` och `en.json`. Jämför med ett skript, inte med ögat.
- Engelskan säger samma sak som svenskan. Metadatan följer med när positioneringen ändras.

**B. Kontaktformulär och säkerhet, mot `AGENTS.md` § Kontaktformuläret**

- Route handlern validerar varje fält på servern (finns, typ, längd, e-postformat).
- Allt från formuläret escapas innan det hamnar i mejlets HTML. Prova i huvudet:
  `name = "<a href=https://x>klicka</a>"`, vad hamnar i mejlet?
- Inget `err.message` eller stackspår till klienten. Ett fel i Nodemailer ger ett
  allmänt fel och formuläret visar det på båda språken.
- Hemligheter bara i `.env`, nya variabler i `example.env` och README, inga hemligheter
  med `NEXT_PUBLIC_`.
- Osäker på ett API (Next route handlers, Nodemailer)? Slå upp i dokumentationen.

**C. UI/UX och tillgänglighet, mot `AGENTS.md` § Gör så här**

- Komponenter i `src/components/`, ingen text i JSX, färger från paletten som redan används.
- Kontrast mot den mörka bakgrunden räknad där färger bytts (4,5:1 för brödtext).
- Mobil först: 320 px utan sidscroll, tryckytor, mobilmenyn.
- Bilder med `next/image`, rätt `sizes`, alt-text via `t`. Knappar med bara ikon har `aria-label`.
- Skärmbilderna från `$granska-i-appen` är underlaget: titta på dem igen med de här
  frågorna.

**D. SEO och prestanda, mot `AGENTS.md` § SEO**

- Titel, beskrivning, Open Graph och canonical stämmer med sidans innehåll.
- `sitemap.ts` och `robots.ts` pekar inte på dolda sidor (`/priser`) eller sidor som inte finns.
- Stora bilder: rätt format och storlek, `priority` bara på hero-bilden.
- Nya beroenden och ny klientkod: behövs `"use client"` här, eller räcker en serverkomponent?

## 3. Underagenter, bara när diffen är stor

Är diffen stor (många filer, flera axlar) kan en underagent (`default` i Codex) ta en
axel. Högst tre samtidigt. Ge den bara: diffkommandot, planfilens sökväg, axelns frågor
ovan och raden "Granska bara, ändra inga filer, starta inga skills eller agenter."
Starta varje granskare med egen kontext där verktyget stöder det. Ge den aldrig din egen
sammanfattning av arbetet: poängen är en läsare som inte skrev koden.

## 4. Gradera, och pröva varje fynd

- **P0** formuläret skickar inte eller går att missbruka (HTML i mejlet), en hemlighet
  läcker, sidan kraschar eller visar en tom sida
- **P1** en rå nyckel eller text på fel språk syns, en trasig länk eller ett ankare som
  inte hamnar rätt, ett påstående om kompetens hon inte har
- **P2** synligt fel som besökaren märker (text, tankstreck, layout på telefon, kontrast,
  suddig bild)
- **P3** kantfall, kosmetik, förbättring

Ett fynd är **bekräftat** först när du reproducerat det och hittat varför. Avvisar du ett
fynd: säg mekanismen som gör att det fungerar, inte bara att det fungerade där du tittade.
Behövs ett beslut som bara användaren kan ta (en text, en positionering): lägg det under
"Frågor".

## Ut

```
## Granska kritiskt, <axlarna som kördes>
P0/P1/P2/P3 per fynd: vad · var (fil:rad eller skärmbild) · regel (AGENTS.md §) · bekräftat ja/nej
Avvisade: <fynd>, <varför det inte håller>
Frågor: <beslut som behövs från användaren>
Inte granskat: <axel>, <varför>
```

Rätta bekräftade P0 till P2. Sedan steg 6 i `$arbetsflode`.

Den här skillen ska vara lika kort om ett år.
