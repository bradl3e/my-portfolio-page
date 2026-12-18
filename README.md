# Portfolio von Brad

Meine persönliche Website mit Projekten und Lebenslauf, entstanden als Einzelarbeit im Modul EWEB an der Berner Fachhochschule.

**Live:** https://bradl3e.github.io/my-portfolio-page/

## Technik

- Next.js (App Router, statischer Export), React und TypeScript
- Tailwind CSS
- Motion und View Transitions für die Animationen
- GitHub API und D3.js für das Diagramm der Programmiersprachen
- Spotify iFrame API für den Plattenspieler
- GitHub Actions für Prüfung und Veröffentlichung auf GitHub Pages

## Lokal starten

```bash
npm ci
npm run dev
```

Danach ist die Seite unter http://localhost:3000 erreichbar.

Das Diagramm auf „Über mich“ braucht ein GitHub-Token, das nur Metadaten lesen darf (Fine-grained Token, „Metadata: Read-only“). Lokal steht es in der Datei `.env.local` als `PORTFOLIO_TOKEN=…`, auf GitHub als Repository secret mit demselben Namen. Ohne Token wird der Abschnitt weggelassen, der Rest funktioniert trotzdem.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `src/app/` | Seiten und Layouts |
| `src/components/` | Bausteine |
| `src/lib/` | Anbindung von GitHub und Spotify |
| `src/data/` | Texte zu Projekten, Lebenslauf und Kontakt |
| `docs/LEARNINGS.md` | Entscheidungen, Begründungen und Quellen |

## Einsatz von KI

Idee, Design in Figma, Inhalte und Entscheidungen sind von mir. Den Code hat zum grössten Teil Claude Code nach meinem Prototyp und meinen Vorgaben geschrieben, in Phasen, die ich einzeln geprüft und übernommen habe. Auch die Learnings und Texte sind mit Hilfe von KI entstanden. Die Projektbilder sind mit Gemini erzeugt.

# Researches, Libs and Doks

### Navigation
https://nextjs.org/docs/app/getting-started/linking-and-navigating

Dynamic Rendering better than Prerendering when using Motion??

Use Prefetching for the cat animation: Static Route

transition {{}}, horizontal scrolling for the lebenslauf page,  every motion.div needs a state var, variants{{}}

routing -> project structure festlegen = components inside src but outside app, so app will be used as only routing through the pages.

In next js, is a page equal to make a folder for it ? each folder has its routing page + css file, root css is still needed though -> background and btns bg and so on. deprecated because of new routing methods, 

nested routes makes for the portfolio sense, but in Lebenslauf probably dynamic routes needed, both useable??

use link component to not load everytime the page anew.




### Motion

https://www.youtube.com/playlist?list=PLA4qBVt61k3Phpwt7uqaptIg9NYZ5aNu_

https://www.youtube.com/playlist?list=PL4cUxeGkcC9iHDnQfTHEVVceOEBsOf07i


### Figma part:
https://www.figma.com/proto/RLN09HZka8GlFOG8vfRCzp/Brad-s-Portfolio?node-id=31-2&p=f&m=draw&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=31%3A2&show-proto-sidebar=1&page-id=1%3A4&t=R5TFwvodCENEdsRY-1


