import { useEffect, useState } from "react";

export default function GameShowcase({ games }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animationTick, setAnimationTick] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [games]);

  useEffect(() => {
    if (games.length <= 1 || isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % games.length);
      setAnimationTick((prev) => prev + 1);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [games, isPaused, currentIndex]);

  if (games.length === 0) {
    return (
      <div className="game-showcase" aria-label="Featured game projects">
        <p>No games found for the selected technology.</p>
      </div>
    );
  }

  const safeIndex = currentIndex >= games.length ? 0 : currentIndex;
  const game = games[safeIndex];

  const resolveImageUrl = (imgLink) => {
    if (!imgLink) return "";
    if (/^https?:\/\//.test(imgLink)) return imgLink;
    return `${import.meta.env.BASE_URL}${imgLink.replace(/^\//, "")}`;
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + games.length) % games.length);
    setAnimationTick((prev) => prev + 1);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % games.length);
    setAnimationTick((prev) => prev + 1);
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false);
    }
  };

  return (
    <div
      className={`game-showcase ${animationTick > 0 ? "is-changing" : ""}`}
      aria-label="Featured game projects"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={handleBlur}
    >
      <div key={`media-${animationTick}`} className="game-showcase-media">
        <img
          src={resolveImageUrl(game["img-link"])}
          alt={`${game.name} screenshot`}
          width="315"
          height="250"
        />
      </div>

      <div key={`details-${animationTick}`} className="game-showcase-details">
        <p className="game-showcase-count" aria-live="polite">
          {safeIndex + 1} / {games.length}
        </p>
        <h3>{game.name}</h3>
        <p>{game["short description"]}</p>
        <p className="game-showcase-technologies">
          <strong>Made with:</strong> <span>{game.technologies}</span>
        </p>
        <a
          className="game-showcase-link"
          href={game["page-link"]}
          target="_blank"
          rel="noopener noreferrer"
        >
          View game
        </a>
      </div>

      {games.length > 1 && (
        <div className="game-showcase-controls">
          <button
            type="button"
            aria-label="Show previous game"
            onClick={handlePrevious}
          >
            &larr;
          </button>
          <button
            type="button"
            aria-label="Show next game"
            onClick={handleNext}
          >
            &rarr;
          </button>
        </div>
      )}
    </div>
  );
}