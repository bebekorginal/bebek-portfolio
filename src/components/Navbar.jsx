import { useEffect, useRef, useState } from "react";

export default function Navbar({ brand, links }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isStuck, setIsStuck] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const updateMenuState = () => {
      if (navRef.current) {
        setIsStuck(navRef.current.getBoundingClientRect().top <= 0);
      }
    };

    updateMenuState();
    window.addEventListener("scroll", updateMenuState, { passive: true });
    return () => window.removeEventListener("scroll", updateMenuState);
  }, []);

  const menuClassName = [
    "menu",
    isStuck ? "menu-stuck" : "",
    isMenuOpen ? "menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav ref={navRef} className={menuClassName}>
      <span className="brand">{brand}</span>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="menu-links"
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        Menu
      </button>
      <ul id="menu-links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}