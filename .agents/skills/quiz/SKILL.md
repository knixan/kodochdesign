---
name: quiz
description: 'Kort quiz för att repetera det som byggts i repot: 5 frågor från lärloggen (.claude/larande/logg.md), med fokus på frågor som besvarats fel eller inte testats på länge, blandat med vanliga intervjufrågor inom samma ämnen. Use when the user writes $quiz, "quiza mig", "förhör mig", "repetera" or asks to practice.'
---

# $quiz – repetera det du byggt

Användaren är en utvecklare som vill fräscha upp och fördjupa sina kunskaper i
TypeScript, React, Next.js, i18n, Tailwind och CSS, tillgänglighet, SEO och säkerhet.
Frågorna ska utgå från **den här kodbasen** så att de har ett sammanhang.

## Gör så här

1. **Läs** `.claude/larande/logg.md`. Finns den inte: skapa den med rubriken från
   AGENTS.md § Lärande och ta frågor från koden i stället.
2. **Välj 5 frågor**, i den här ordningen:
   - först sådana med status `fel` eller `delvis`,
   - sedan `ny`,
   - sedan de äldsta `rätt` (repetition med mellanrum).
     Blanda ämnen. Minst en ska vara en **intervjufråga** (allmän, som man får på en
     anställningsintervju) och minst en ska handla om **kod i repot**; visa då
     filen och raden.
     Skriver användaren ett ämne (`$quiz react`): ta bara det ämnet.
3. **Ställ en fråga i taget.** Avslöja aldrig svaret innan användaren har svarat.
   Säger användaren "vet inte": ge en ledtråd först, svaret först efter andra försöket.
4. **Rätta kort:** rätt/delvis/fel, det viktigaste i ett riktigt svar (2 till 4 meningar),
   och gärna en följdfråga om svaret var bra ("och om …?").
5. **Uppdatera loggen** efter varje svar: sätt status och datum, t.ex.
   `- **Status:** delvis (2026-11-29)`. Lägg till nya frågor du hittat på under
   rätt ämne.
6. **Avsluta** med en rad: hur många rätt, och vilket ämne som är värt att repetera.

## Ton

Vänlig och rak, som en kollega, inte en lärare. Svenska. Korta frågor. Inga
fällfrågor. Nivån anpassas: svarar användaren lätt rätt, gå djupare
(varför, avvägningar, alternativ); svarar fel, enklare och mer konkret.
