import { descending, rollups } from "d3-array";

const token = process.env.PORTFOLIO_TOKEN;

type Repo = { fork: boolean; languages_url: string };

export type Programmiersprachen = {
  anzahlProjekte: number;
  sprachen: [name: string, anzahl: number][]; // häufigste zuerst
};

async function frageGitHub(url: string) {
  const antwort = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "force-cache", // Next.js merkt sich die Antwort, statt jedes Mal neu zu fragen
  });
  if (!antwort.ok) throw new Error(`GitHub antwortet mit Status ${antwort.status}`);
  return antwort;
}

// GitHub liefert höchstens 100 Repositories pro Seite. Der Link zur nächsten Seite steht im Header "link"
async function ladeRepos() {
  const repos: Repo[] = [];
  let url: string | undefined = "https://api.github.com/user/repos?affiliation=owner&per_page=100";

  while (url) {
    const antwort = await frageGitHub(url);
    repos.push(...(await antwort.json()));
    url = antwort.headers.get("link")?.match(/<([^>]+)>; rel="next"/)?.[1];
  }
  return repos.filter((repo) => !repo.fork);
}

async function ladeSprachenVon(repo: Repo) {
  const antwort = await frageGitHub(repo.languages_url); // zum Beispiel { "Python": 9482, "CSS": 3059 }
  return Object.keys(await antwort.json());
}

// Zählt, in wie vielen Projekten jede Sprache vorkommt. Läuft nur beim Build.
// Namen von Repositories dürfen hier nicht hinaus, weil die meisten privat sind.
export async function ladeProgrammiersprachen(): Promise<Programmiersprachen | null> {
  if (!token) return null;

  try {
    const repos = await ladeRepos();
    const proProjekt = (await Promise.all(repos.map(ladeSprachenVon))).filter((sprachen) => sprachen.length > 0);
    const gezaehlt = rollups(proProjekt.flat(), (gruppe) => gruppe.length, (sprache) => sprache);

    return {
      anzahlProjekte: proProjekt.length,
      sprachen: gezaehlt.sort((a, b) => descending(a[1], b[1])).slice(0, 5),
    };
  } catch (fehler) {
    console.warn("Programmiersprachen fehlen auf der Seite:", fehler);
    return null;
  }
}
