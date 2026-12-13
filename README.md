# BebekOrginal Portfolio (React + Vite)

Osobista strona portfolio prezentująca profil twórcy gier (Godot, Unity, PyGame) oraz interaktywną galerię projektów. Projekt stanowi migrację statycznej strony HTML/CSS/JS do architektury komponentowej w React z automatycznym budowaniem i wdrażaniem na GitHub Pages za pomocą GitHub Actions.

## Wykorzystane technologie

- **React 19 i JSX** – architektura oparta na komponentach, `props`, `useState` oraz `useEffect`
- **JavaScript (ES6+)** – obsługa logiki aplikacji, filtrowania oraz pobierania danych z pliku JSON
- **HTML5 i CSS3** – semantyczna struktura oraz responsywny układ (RWD dla ekranów desktopowych i mobilnych)
- **Vite** – środowisko deweloperskie i narzędzie do budowania paczki produkcyjnej
- **Node.js i npm** – zarządzanie zależnościami i skryptami projektu

## Funkcjonalności

- **Responsywna nawigacja** – rozwijane menu mobilne oraz automatyczne dopasowanie paska nawigacyjnego przy przewijaniu strony.
- **Interaktywna karuzela projektów** – automatyczna zmiana slajdów co 5 sekund, wstrzymywanie po najechaniu kursorem lub aktywacji klawiaturą oraz ręczne przełączanie przyciskami.
- **Filtrowanie projektów po technologii** – dynamiczne filtrowanie gier według użytego silnika (`All`, `Godot`, `Unity`, `PyGame`) z wykorzystaniem hooka `useState`.

## Uruchomienie projektu lokalnie

1. Sklonuj repozytorium:
   ```bash
   git clone [https://github.com/bebekorginal/bebek-portfolio.git](https://github.com/bebekorginal/bebek-portfolio.git)
   cd bebek-portfolio
   ```
2. Zainstaluj zależności:
   ```bash
   npm install
   ```
3. Uruchom serwer deweloperski:
   ```bash
   npm run dev
   ```
4. Zbuduj wersję produkcyjną (opcjonalnie):
   ```bash
   npm run build
   ```

## Linki

- **Repozytorium GitHub:** https://github.com/bebekorginal/bebek-portfolio
- **Opublikowana strona (GitHub Pages):** https://bebekorginal.github.io/bebek-portfolio/