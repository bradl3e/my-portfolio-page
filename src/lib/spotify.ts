type SpotifyPlayer = {
  addListener(ereignis: "playback_update", reaktion: (e: { data: { isPaused: boolean } }) => void): void;
};

type SpotifyApi = {
  createController(
    element: HTMLElement,
    optionen: { url: string; width: string; height: number },
    fertig: (player: SpotifyPlayer) => void,
  ): void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
  }
}

let api: Promise<SpotifyApi> | undefined;

// Lädt das Script von Spotify. Es meldet sich nur einmal, darum wird das Ergebnis für später behalten
export function ladeSpotify() {
  api ??= new Promise((fertig, fehler) => {
    window.onSpotifyIframeApiReady = fertig;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.onerror = fehler;
    document.body.append(script);
  });
  return api;
}
