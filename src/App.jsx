import { useState } from "react";
import { episodeList } from "./data";

function EpisodeDetails({ selectedEpisode }) {
  if (!selectedEpisode) return <section>Select an episode</section>;

  return (
    <section>
      <h2>Episode {selectedEpisode.id}</h2>
      <h3>{selectedEpisode.title}</h3>
      <p>{selectedEpisode.description}</p>
      <button>Watch now</button>
    </section>
  );
}

function EpisodeList({ episodes, onSelect, selectedId }) {
  return (
    <section className="episodes">
      <h2>Episodes</h2>
      <ul>
        {episodes.map((episode) => (
          <li
            key={episode.id}
            onClick={() => onSelect(episode)}
            className={selectedId === episode.id ? "selected" : ""}
          >
            {episode.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  return (
    <>
      <h1>Dark Echoes</h1>
      <main className="app-container">
        <EpisodeList
          episodes={episodeList}
          onSelect={setSelectedEpisode}
          selectedId={selectedEpisode?.id}
        />
        <EpisodeDetails selectedEpisode={selectedEpisode} />
      </main>
    </>
  );
}
