import "../css/masterStyle.css";
import "../css/navBar.css";
import { Link, useMatch, useResolvedPath } from "react-router-dom";
import SiteName from "./siteName";

export default function NavBar() {
  // The home page shows the name itself, so the header copy is hidden there.
  const isHome = useMatch({ path: "/", end: true });

  return (
    <header className="site-header">
      <Link to="/" className={`site-name ${isHome ? "is-hidden" : ""}`}>
        <SiteName />
      </Link>
      <nav aria-label="Main">
        <ul>
          <CustomLink to="/">home</CustomLink>
          <CustomLink to="/projects">work</CustomLink>
          <CustomLink to="/skills">skills</CustomLink>
          <CustomLink to="/aboutme">about</CustomLink>
          <CustomLink to="/resume">resume</CustomLink>
        </ul>
      </nav>
    </header>
  );
}

function CustomLink({ to, children, ...props }) {
  const resolvedPath = useResolvedPath(to);
  const isActive = useMatch({ path: resolvedPath.pathname, end: true });

  return (
    <li className={isActive ? "active" : ""}>
      <Link to={to} {...props}>
        {children}
      </Link>
    </li>
  );
}
