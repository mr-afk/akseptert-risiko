# Akseptert risiko

Et humoristisk nettleserspill om å være CISO i en uke. Du går rundt i kontorene til Dingsverk AS, løser oppdrag og prøver å overleve til fredag.

- **Spill:** https://mr-afk.github.io/akseptert-risiko/
- **Julevariant:** https://mr-afk.github.io/akseptert-risiko/jul/

## Slik spiller du

Trykk der du vil gå, eller dra fingeren for å styre. På PC virker piltaster eller WASD, og mellomrom for å bruke ting. Spillet lagres i nettleseren din. Ingenting sendes ut.

Spillet er på norsk. Trykk på det britiske flagget oppe i hjørnet for engelsk. *The game is in Norwegian by default. Tap the British flag in the corner for English.*

## Om koden

Ren HTML, CSS og JavaScript uten avhengigheter. Åpne `index.html` for å kjøre det lokalt. Endrer du norsk tekst, legg til oversettelsen i `oversettelse/en.json` og kjør `node oversettelse/oversett.js . en lyd.js tegn.js verden.js minispill.js historie.js jul.js oppstart.js` (krever `acorn` og `acorn-walk`). Skriptet sier fra om tekst som mangler engelsk.

| Fil | Innhold |
|---|---|
| `tegn.js` | Figurer, møbler og tittelbilde |
| `verden.js` | Kart, bevegelse, samtaler og tegnesløyfe |
| `minispill.js` | Minispillene |
| `historie.js` | Dagene, replikkene og slutten |
| `jul.js` | Alt som er annerledes i julevarianten |
| `lyd.js` | Musikk, stemmer og lydeffekter |
| `sprak.js` | Språkvalg, laster norske eller engelske filer |
| `en/` | Engelske utgaver. Lages automatisk, ikke rediger dem |
| `oversettelse/` | Ordlista `en.json` og skriptene som lager `en/` |

Dingsverk AS og alle personer i spillet er oppdiktet. Skrifttypene Dela Gothic One og Rubik er lisensiert under SIL Open Font License, se `fonter/`.
