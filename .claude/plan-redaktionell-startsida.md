# Redaktionell startsida för Kod & Design

## Kortversion

Besökaren möter en varm, krämvit startsida med olivgröna detaljer, stora rubriker i Playfair Display och brödtext i Inter.
1. Byt rubriktypsnitt och förfina den ljusa paletten i `layout.tsx` och `globals.css`.
2. Anpassa ordmärket och navigationen i `brand-mark.tsx` och `Navbar.tsx`.
3. Behåll laptopfotot i `hero.tsx` som motiv och gör en separat kopia med helt vit skärmyta.
4. Förfina rytmen från `services.tsx` och `projects.tsx` till `process.tsx`, `about-us.tsx`, `contact.tsx` och `Footer.tsx`.
5. Uppdatera bildens alt-text i `se.json` och `en.json`. Prova startsidan på båda språken.
Senare: användarens egen bild på den vita skärmytan.
Utanför uppgiften: nya tjänstepåståenden, ny projektstruktur, kontaktlogik och publicering.

Läge: steg 3 av 6 klart och steg 4 provat lokalt (2026-12-05). Nästa är Josefines egen kontroll på http://localhost:3000, följd av `$granska-mot-planen`.

## Visuell utformning

- Utgå från den pågående ljusa studiodesignen. Den befintliga svenska hero-rubriken ”Från idé till digital produkt.” matchar referensen redan. Behåll den engelska motsvarigheten och befintlig brödtext.
- Använd Playfair Display för ordmärket och huvudrubrikerna, Inter för brödtext, navigation, knappar och kortrubriker för samma hierarki som referensen.
- På dator ligger texten till vänster och det befintliga laptopfotot till höger i en mjuk organisk inramning. På mobil ligger text och länkar först, följda av bilden.
- Utgå från `public/images/hero/laptop-code.webp`. Gör en optimerad kopia i samma katalog där enbart bildytan innanför laptopens skärmram fylls med jämnt vitt. Kontrollera originalets utsnitt, perspektiv och motiv vid jämförelse. Originalfilen finns kvar och den befintliga bilden för social delning återanvänds.
- Behåll sex kompetenser i ett öppet rutnät. Låt tunna linjer, mjuka ikonbakgrunder och tekniketiketter kombinera grafisk precision med teknisk tydlighet.
- Låt projekten få utrymme för de befintliga bilderna av Knegarloggen, Näthänget och Jonny Eriksson Konst. Behåll hela motivet och möjligheten att öppna bilderna.
- Ge arbetssättet en sammanhängande följd, lyft det befintliga porträttet i en redaktionell om mig-sektion och rama in kontaktformuläret som sidans avslutning. Återanvänd samma typografi, linjer och olivgröna detaljer i sidfoten.

## Texter

| Nyckel | Svenska | Engelska |
| --- | --- | --- |
| `hero.imageAlt` | Laptop med vit skärm på ett träskrivbord. | Laptop with a blank white screen on a wooden desk. |

Endast denna nyckels värde ändras. Metadatans positionering och befintliga översättningar i övrigt fortsätter att gälla.

## Risker och kontroller

- Lokala ändringar finns redan i designen och kontaktformuläret. Bygg på de granskade filernas befintliga struktur och kontrollera diffen så att övrigt arbete bevaras.
- Begränsa de dekorativa formerna till sina sektioner. Kontrollera vid 320 px att sidan saknar sidscroll och att fokusramar, knappar och bildmotiv syns.
- Kontrollera långa engelska texter, gränsen där två kolumner blir en och kontrast på varje ljus yta. Normal text och knapptext ska nå minst 4,5:1.
- Bevara navigationsankare, språkbyte och projektens bildvisning. Prova klick, tangentbord, Esc och synligt fokus.
- Kontaktformulärets vy påverkas av typografi och färg. Behåll formulärlogik, servervalidering, escaping, felhantering och miljövariabler. Prova visning och klientstatus med simulerade svar utan SMTP.
- Kör typkontroll, lint, produktionsbygge och jämför översättningsnycklar. Öppna lokal startsida vid 320, 390 och 1280 px på svenska och engelska. Öppna skärmbilderna och kontrollera konsolen.

## Underlag

Startsidan använder redan Inter och Nexts fontvariabler. Se [Next.js Font API](https://nextjs.org/docs/app/api-reference/components/font#css-variables).

## Resultat

- Den reviderade planen godkändes i chatten. Befintliga porträtt- och projektbilder används fortsatt. Laptopversionen med vit skärm ligger i `public/images/hero/laptop-white-screen.webp` (1536 × 1024, 106 356 byte).
- Typkontroll, lint, produktionsbygge och jämförelse av översättningsnycklar gick igenom. Olivgrönt mot krämvitt ger 7,06:1, och olivgrönt mot beige ger 6,09:1.
- Chrome kontrollerades på svenska och engelska vid 320, 390 och 1280 px. Båda typsnitten användes, bilderna laddade, inga råa översättningsnycklar syntes och sidan hade ingen sidscroll. Navigering, mobilmeny, tangentbordsfokus och projektvisning med piltangenter och Esc provades. Ett projektmotiv saknades i en engelsk helsidesbild men syntes vid separat kontroll av projektsektionen. Inga oväntade konsolfel.
- Tomt fält, felaktig e-postadress, laddning, lyckad inlämning och serverfel provades. Svaren simulerades i webbläsaren. Riktig telefon och mejlleverans återstår utanför det lokala provet.

### Bildredigering

Codex inbyggda bildverktyg användes med `public/images/hero/laptop-code.webp` som redigeringsmål. Resultatet konverterades till WebP.

> Use case: precise-object-edit. Edit the attached existing laptop photo for a portfolio hero. Fill only the entire active display interior with uniform pure white #FFFFFF, exactly into the existing four slightly perspective-skewed corners, for later graphic insertion. Remove all UI and code from the display. Pixel-faithfully preserve the existing 3:2 crop, original scene and placement, laptop and black bezel, keyboard, plant, notebook, coffee cup, light, tones, shadows, and perspective. No changes whatsoever outside the screen interior; the rest of the original photo must remain as-is.

## Bildjustering: VS Code på laptopskärmen

Läge: steg 3 av 6 klart och steg 4 provat lokalt (2026-12-05). Nästa är Josefines kontroll på http://localhost:3000.

- Montera Josefines bifogade VS Code-bild i perspektiv innanför skärmramen och spara en separat WebP. Använd bilden i `hero.tsx` med befintliga bildmått och bibehållet laptopmotiv.
- Ändra `hero.imageAlt` till ”Laptop på ett träskrivbord med kod i Visual Studio Code på skärmen.” och ”Laptop on a wooden desk with code in Visual Studio Code on the screen.”
- Kontrollera skärmens passning, översättningarna och att bilden laddar vid 320, 390 och 1280 px. Kontaktformuläret och publicering ligger utanför bildjusteringen.

Resultat: `public/images/hero/laptop-vscode.webp` är 1536 × 1024 och cirka 200 kB. Typkontroll, lint och språknycklar gick igenom. Chrome laddade bilden och visade rätt alt-text vid 320, 390 och 1280 px på båda språken utan sidscroll eller konsolfel. Codex inbyggda bildverktyg monterade skärmbilden visuellt, så små detaljer i koden kan skilja sig från källan.

> Use case: compositing. There are exactly two relevant images, the close-up landscape photo of a laptop with a blank white screen on a wood desk next to a mug and plant, which is the base edit target, and the user's dark Visual Studio Code screenshot with the hitta jobb project explorer to the left, sync.ts code in the upper right and terminal along the bottom, which is the exact insert. Apply a four-corner perspective transform to put that exact screenshot inside the white active panel from corner to corner. Preserve the VS Code screenshot content, hierarchy and colors; place it as a static screenshot, not a reconstruction or new interface. Keep original photo composition, crop, lighting, laptop, black bezel, keyboard, mug and plant. Output only the edited landscape 3:2 photograph, not a website screenshot.

## Logotyp i navigation och sidfot

Läge: steg 3 av 6 klart och steg 4 provat lokalt (2026-12-05). Nästa är Josefines kontroll på http://localhost:3000.

- Visa `public/kodochdesign.logga.png` i den delade komponenten `brand-mark.tsx` med rätt proportioner och befintligt översatt företagsnamn som alt-text.
- Ge den mörka logotypen en ljus yta i `Footer.tsx`. Kontrollera att meny och språkval får plats vid 320 px och att båda logotyplänkarna går till startsidans topp.
- Prova svenska och engelska vid 320, 390 och 1280 px. Befintliga texter, metadata, kontaktfunktion och publicering ligger utanför ändringen.

Resultat: båda logotyperna laddade med företagsnamnet som alt-text, bibehållna proportioner och länk till toppen. Mobilmeny och språkval fick plats utan sidscroll i Chrome. Skärmbilderna öppnades för alla sex kombinationer utan nya konsolfel. Typkontroll och lint gick igenom.
