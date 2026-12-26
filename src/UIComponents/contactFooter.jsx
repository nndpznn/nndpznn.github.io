import "../css/masterStyle.css";
import "../css/navBar.css";

const LINKS = [
  { label: "linkedin", href: "https://www.linkedin.com/in/nolndn/" },
  { label: "github", href: "https://github.com/nndpznn" },
  { label: "youtube", href: "https://www.youtube.com/@nolndn" },
  { label: "instagram", href: "https://www.instagram.com/nolandnguyen/?hl=en" },
];

export default function ContactFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Elsewhere">
        <ul>
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <p>v4.5 powered by React, Vite, and HeroUI.</p>
      <p>Questions? Comments? Job offers? Email me at nolandelapaznguyen@gmail.com</p>
    </footer>
  );
}
