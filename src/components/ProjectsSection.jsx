import { useMemo, useState } from "react";
import GameShowcase from "./GameShowcase";

const TECH_FILTERS = ["All", "Godot", "Unity", "PyGame"];

export default function ProjectsSection({
  games,
  isLoading,
  error,
  avatarSrc,
  avatarAlt,
  itchUrl,
}) {
  const [selectedTech, setSelectedTech] = useState("All");

  const filteredGames = useMemo(() => {
    if (selectedTech === "All") {
      return games;
    }
    return games.filter((game) =>
      game.technologies?.toLowerCase().includes(selectedTech.toLowerCase())
    );
  }, [games, selectedTech]);

  return (
    <section className="content-box">
      <section id="projects-image" className="avatar">
        <img src={avatarSrc} alt={avatarAlt} />
      </section>

      <section id="projects">
        <h2>Projects</h2>

        <div
          className="tech-filters"
          role="group"
          aria-label="Filter projects by technology"
        >
          {TECH_FILTERS.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`tech-filter-btn ${
                selectedTech === tech ? "active" : ""
              }`}
              onClick={() => setSelectedTech(tech)}
            >
              {tech}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="game-showcase">
            <p>Loading games...</p>
          </div>
        ) : error ? (
          <div className="game-showcase">
            <p>Games could not be loaded right now.</p>
          </div>
        ) : (
          <GameShowcase games={filteredGames} />
        )}

        <p>
          You can see all of my games <a href={itchUrl}>here</a>
        </p>
      </section>

      <div style={{ clear: "both" }}></div>
    </section>
  );
}