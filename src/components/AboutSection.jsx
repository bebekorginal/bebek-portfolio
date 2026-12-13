export default function AboutSection({ avatarSrc, avatarAlt, youtubeUrl }) {
  return (
    <section className="content-box">
      <section id="about-me">
        <h2>About Me</h2>
        <p>
          I am BebekOrginal, Computer Science student and hobbyist game
          developer
        </p>
        <br />
        <p>
          My go to game engine is Godot, but I also have some experience with
          Unity Engine and PyGame library
        </p>
        <br />
        <p>
          You can see some of my devlogs on{" "}
          <a href={youtubeUrl}>my YouTube channel</a>
        </p>
      </section>

      <section id="about-me-image" className="avatar">
        <img src={avatarSrc} alt={avatarAlt} />
      </section>

      <div style={{ clear: "both" }}></div>
    </section>
  );
}