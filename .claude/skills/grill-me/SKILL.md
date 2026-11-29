---
name: grill-me
description: 'Grilla användaren om en plan, ett beslut, en idé eller en ny text tills ni förstår den på samma sätt. Use when the user says "grill" in any form ("grill me", "grilla mig", "/grill-me"), or brings a vague idea or change without clear scope, behaviour, edge cases or a way to tell when it is done. Also step 2 in /arbetsflode. Not for a task that is already clearly specified.'
---

# Grill me

Fortsätt ställa frågor tills ni båda förstår planen på samma sätt. Skriv på svenska.

## Varje runda

1. Lista de öppna frågor du kan ställa nu, alltså de som inte hänger på ett svar du
   fortfarande väntar på. Ställ **högst 4 per runda**, först de vars svar öppnar eller
   stänger flest andra frågor. Resten väntar till nästa runda.
2. Varje fråga förklarar saken först: vad det är (en mening), hur det ser ut på sidan
   idag, ett konkret exempel (en besökare på telefonen, en rekryterare som läser på
   engelska, ett nytt projekt i listan) och alternativen. Använd aldrig ett filnamn eller
   en komponent som om användaren kände till den. Numrera och ge ditt förslag, formulerat
   så att "ja" godtar det:

   ❓ F1, <rubrik>: <frågan>

   ➡️ <föreslaget svar>

3. Vänta på svaren. Räkna ut vilka nya frågor svaren öppnat, och ställ nästa runda.

Slå upp fakta själv i koden, i `AGENTS.md`, i språkfilerna eller i dokumentationen. Fråga
bara användaren om **beslut**.

## Frågor som ofta glöms på den här sidan

Ta med de som berör planen, hoppa över resten:

- **Vem läser?** En kund som vill ha något byggt, eller en rekryterare/beställare som
  söker en konsult? Vad ska de göra efteråt (boka samtal, se projekt)?
- **Texten:** exakt vad står det, på svenska och engelska? Jag-form, inga tankstreck.
  Påstår den något hon inte har gjort?
- **Mobilen:** hur ser det ut på en smal telefon (320 px)? Vad syns ovanför vecket?
- **Båda språken:** blir den engelska texten mycket längre och bryter layouten?
- **Bilder:** finns bilden, i vilken storlek, och vad är alt-texten på båda språken?
- **Formuläret:** vad ser besökaren när det går bra, när det går fel, när ett fält saknas?
- **SEO:** ska titel, beskrivning eller `keywords` ändras med texten?
- **Det som tas bort:** finns länkar, ankare (`#kontakt`) eller nycklar som pekar dit?

## Klart

Klart när inga öppna frågor finns kvar och inget antas utan att det sägs. Skriv då ner
vad ni kommit överens om under tre rubriker: **Det här gör vi** · **Det här gör vi inte**
· **Det här antar vi**. Högst 15 rader, så kort som möjligt. Finns en planfil: uppdatera
den och läs den från början till slut, en plan som ändrats i omgångar säger lätt emot
sig själv. Gör ingenting av planen förrän användaren bekräftat att ni är överens.
