"use client";

import { useRef, useState } from "react";
import Button from "@/components/Button";
import Schallplatte from "@/components/Schallplatte";
import { ladeSpotify } from "@/lib/spotify";

const playlist = "https://open.spotify.com/playlist/2Cu4KhwzbHzTPqGpN43oHV";

// Spotify wird erst nach einem Klick geladen. Vorher gehen keine Daten der Besucher dorthin
export default function Plattenspieler() {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"aus" | "geladen" | "fehler">("aus");
  const [spielt, setSpielt] = useState(false);

  async function ladePlayer() {
    setStatus("geladen");
    try {
      const spotify = await ladeSpotify();
      if (!ref.current) return; // Seite wurde inzwischen gewechselt

      // Spotify ersetzt dieses Element durch den Player. React kennt es nicht und kommt sich so nicht in die Quere
      const platz = document.createElement("div");
      ref.current.append(platz);
      spotify.createController(platz, { url: playlist, width: "100%", height: 352 }, (player) =>
        player.addListener("playback_update", ({ data }) => setSpielt(!data.isPaused)),
      );
    } catch {
      setStatus("fehler");
    }
  }

  return (
    <section className="textflaeche grid gap-6 landscape:grid-cols-[1fr_2fr] landscape:gap-10">
      <div className="space-y-2">
        <h2 className="text-title">Was ich beim Arbeiten höre</h2>
        <p className="pb-4">Läuft die Musik, dreht sich die Platte.</p>
        <Schallplatte dreht={spielt} />
      </div>

      <div ref={ref} className="min-h-[352px]">
        {status !== "geladen" && (
          <div className="flex h-[352px] flex-col items-center justify-center gap-4 rounded-xl bg-raised p-6 text-center">
            {status === "aus" ? (
              <>
                <Button onClick={ladePlayer}>Player laden</Button>
                <p className="text-small text-secondary">Dabei werden Daten an Spotify übertragen.</p>
              </>
            ) : (
              <>
                <p>Der Player lässt sich gerade nicht laden.</p>
                <Button href={playlist}>Auf Spotify öffnen</Button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
