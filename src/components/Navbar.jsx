import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import instaBlack from "../assets/instaBlack.png";

const items = [
  { type: "logo" },
  { type: "link", to: "/work", label: "Works" },
  { type: "link", to: "/about", label: "About" },
  { type: "link", to: "/contact", label: "Contact" },
  { type: "insta" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastScrollY.current && y > 80);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fadeClass = (id) =>
    `transition-opacity duration-200 ${
      hovered !== null && hovered !== id ? "opacity-40" : "opacity-100"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 bg-transparent text-[var(--accent)] transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav
        className="flex items-center justify-between px-6 py-6 md:px-10"
        onMouseLeave={() => setHovered(null)}
      >
        <Link
          to="/"
          onMouseEnter={() => setHovered("logo")}
          onClick={() => setMenuOpen(false)}
          className={`font-black uppercase tracking-tight text-xl md:text-2xl ${fadeClass(
            "logo"
          )}`}
        >
          Escarleth Romo Pozo
        </Link>

        <div className="hidden md:flex items-center space-x-10">
          <ul className="flex items-center space-x-10 text-sm uppercase tracking-wide font-semibold">
            {items
              .filter((i) => i.type === "link")
              .map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onMouseEnter={() => setHovered(link.to)}
                    className={fadeClass(link.to)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
          </ul>

          <a
            href="https://www.instagram.com/daniescarleth/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered("insta")}
            className={`inline-block w-5 h-5 ${fadeClass("insta")}`}
          >
            <span
              className="icon-accent"
              style={{ WebkitMaskImage: `url(${instaBlack})`, maskImage: `url(${instaBlack})` }}
            />
          </a>
        </div>

        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-current transition-transform ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-opacity ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-transform ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden flex flex-col px-6 pb-6 space-y-4 bg-white/90">
          <ul className="flex flex-col space-y-4 text-sm uppercase tracking-wide font-semibold">
            {items
              .filter((i) => i.type === "link")
              .map((link) => (
                <li key={link.to}>
                  <Link to={link.to} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
          </ul>
          <a
            href="https://www.instagram.com/daniescarleth/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-5 h-5"
          >
            <span
              className="icon-accent"
              style={{ WebkitMaskImage: `url(${instaBlack})`, maskImage: `url(${instaBlack})` }}
            />
          </a>
        </div>
      )}
    </header>
  );
}
