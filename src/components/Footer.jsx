export default function Footer({ author, year }) {
  return (
    <footer>
      <p>
        &copy; {author} {year}
      </p>
    </footer>
  );
}