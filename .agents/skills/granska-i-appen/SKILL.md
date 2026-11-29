---
name: granska-i-appen
description: 'Steg 4 i arbetsflödet: prova en ändring på den riktiga sidan. Starta npm run dev, klicka som en besökare, på svenska och engelska, ta och ÖPPNA skärmbilder av varje läge (320 px, telefon, dator), läs konsolen och kontrollera texter, bilder, länkar och formulärets lägen. Use after building and before $granska-mot-planen, and again after fixes that show on the page. Triggers on "prova på sidan", "testa hur det blev", "ta skärmbilder", "visuell QA", "granska i UI", "$granska-i-appen".'
---

# Granska på sidan

En typkontroll räknar ingen layout och läser inga texter. Det här steget fångar det som
**syns**.

## 1. Starta

- Kolla först om en dev-server redan går (`http://localhost:3000`). Next tillåter en
  dev-server per mapp; en andra `npm run dev` stannar och visar adressen till den som går.
- Annars: `npm run dev` i en pågående terminalsession. Första sidan kompileras kallt, ladda den en
  gång innan du mäter.
- `/priser` redirectar till `/` med flit (se `next.config.ts`).

## 2. Verktyg och skärmbilder

- Använd det webbläsarverktyg som Codex-sessionen har tillgång till för att klicka, läsa
  konsol, nätverk och DOM samt ta skärmbilder. Saknas webbläsaråtkomst, redovisa vilka
  lägen som återstår och håll steget öppet.
- Lägg egna skript och skärmbilder i en tillfällig katalog, aldrig i repot.
- **Gissa inte en etikett, slå upp den** i `se.json`/`en.json` och i komponenten.
- **Språk:** byt med språkväljaren i navbaren, eller sätt `localStorage.i18nextLng = "en"`
  före laddning. Kontrollera att texten verkligen bytt.

## 3. Vad du provar, som en besökare, inte som koden

- **Bredder:** 320 px, telefon (390 px) och dator (1280 px). På 320 px: mät
  `document.documentElement.scrollWidth > clientWidth`.
- **Båda språken** för varje berörd sektion. Leta efter råa nycklar (`hero.badge`), text
  som bara finns på ett språk och engelska som bryter layouten.
- **Texterna:** jag-form, inga tankstreck i svenskan, inga påståenden om sådant hon inte
  gjort (se `AGENTS.md` § Texter). Läs dem som en kund skulle läsa dem.
- **Navigering:** länkar och ankare i navbaren och footern (`#kontakt` …) hamnar rätt,
  mobilmenyn öppnar och stänger, inget hamnar under den fasta navbaren.
- **Bilder:** laddar, rätt beskärning, ingen suddig eller utdragen bild, alt-text satt.
  Karusellen och lightboxen: bläddra, stäng, tangentbord (Esc, pilar).
- **Kontaktformuläret** (om det rörs): tomma fält, felaktig e-post, laddning, lyckat och
  fel. **Skicka inte ett riktigt mejl** utan att användaren sagt ja: fånga anropet till
  `/api/contact` i webbläsarverktyget och svara med 200 eller 500 för att se lägena.
- **Konsolen:** läs `console` och `pageerror` under hela körningen. Nya varningar räknas
  (hydrering, nycklar, bilder, `next/image`-storlekar).
- **Tillgänglighet** vid nytt UI: kontrast mot den mörka bakgrunden, etiketter på knappar
  med bara ikon, synligt fokus med tangentbordet.

## 4. Öppna bilderna

Ta en skärmbild efter varje steg och **öppna den**. En bild som aldrig öppnats är ingen
granskning. Leta efter tomma rutor, text som bryts konstigt, saker som sticker ut, låg
kontrast, överlappande element.

## Ut

- Skärmbilderna visade i chatten (Markdown-bild med full sökväg).
- En kort lista: **vad jag såg** · **vad som var fel** · **vad jag inte kunde prova** (och varför).
- **Prova själv**, högst sex rader, så att användaren ser det med egna ögon:

  ```
  Prova själv
  • Öppna http://localhost:3000 i ett smalt fönster
  • Byt till English i navbaren
  • Rätt: <exakt vad som ska synas, t.ex. tre tjänstekort under varandra>
  • Klicka Kontakt i menyn, sidan ska skrolla till formuläret
  ```

- Fel du hittar rättas och provas om innan nästa steg. Steget är klart först när
  användaren sagt att det ser rätt ut.
