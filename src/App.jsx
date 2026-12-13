import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const NAV_LINKS = [
  { href: "#about-me", label: "About Me" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function App() {
  const [games, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const gamesUrl = `${import.meta.env.BASE_URL}assets/json/games.json`;

    fetch(gamesUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load games (${response.status})`);
        }
        return response.json();
      })
      .then((loadedGames) => {
        if (!Array.isArray(loadedGames) || loadedGames.length === 0) {
          throw new Error("The games list is empty");
        }
        setGames(loadedGames);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className="site-shell">
      <Navbar brand="BebekOrginal" links={NAV_LINKS} />

      <main>
        <AboutSection
          avatarSrc={`${baseUrl}assets/images/Bebek1.png`}
          avatarAlt="my avatar standing with crossed arms"
          youtubeUrl="https://www.youtube.com/@bebekorginal"
        />

        <hr />

        <ProjectsSection
          games={games}
          isLoading={isLoading}
          error={error}
          avatarSrc={`${baseUrl}assets/images/Bebek2.png`}
          avatarAlt="my avatar pointing in a direction"
          itchUrl="https://bebekxxx.itch.io/"
        />

        <hr />

        <ContactSection email="bebekorginal@notrealmail.com" />
      </main>

      <Footer author="BebekOrginal" year={2026} />
    </div>
  );
}