export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <p className="m-0 text-center">
        &copy; {currentYear} <strong>AT3 Project Management Application</strong>
        . Built with Next.js
      </p>
    </footer>
  );
}
