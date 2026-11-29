# Lärlogg

Privat (gitignore). Fylls i av agenten efter varje "Lär dig"-block och av `/quiz`.
Se AGENTS.md § Lärande.

**Status:** `ny` = inte besvarad · `rätt` · `delvis` · `fel` (tas upp igen)

<!--
Format per block:

## ÅÅÅÅ-MM-DD – från sessionen med <vad som byggdes>

### Ämne: rubrik
- **Fakta:** en sak från koden, med fil.
- **Fråga:** …
- **Intervju:** … (valfri)
- **Status:** ny
-->

---

## 2026-11-29 – från sessionen med granskning och rättning av hela sidan

### Ämne: Säkerhet, escaping av formulärdata i mejl
- **Fakta:** `escapeHtml` i `src/app/api/contact/route.ts` gör om `& < > " '` innan namn, e-post och meddelande sätts in i mejlets HTML. Namnet rensas från radbrytningar eftersom det hamnar i ämnesraden.
- **Fråga:** I vilken ordning måste `replace`-anropen i `escapeHtml` komma, och vad händer med texten `<b>` om `&` byts ut sist i stället för först?
- **Intervju:** Vad är skillnaden mellan att validera indata och att escapa utdata, och varför räcker inte det ena?
- **Status:** ny
