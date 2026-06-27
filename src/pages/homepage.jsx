import { useState } from "react";
import { Link } from "react-router-dom";
import boraBora from "../assets/BoraBora.jpg";

const navItems = [
  { id: "logo", type: "logo" },
  { id: "/work", type: "link", to: "/work", label: "Works" },
  { id: "/about", type: "link", to: "/about", label: "About" },
  { id: "/contact", type: "link", to: "/contact", label: "Contact" },
];

export default function Homepage() {
  const [hovered, setHovered] = useState(null);

  const fadeClass = (id) =>
    `transition-opacity duration-200 ${
      hovered !== null && hovered !== id ? "opacity-40" : "opacity-100"
    }`;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={boraBora}
          alt=""
          aria-hidden="true"
          className="h-full w-auto max-w-full object-contain saturate-200"
          style={{ filter: "blur(160px)", transform: "scale(2.6)" }}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={boraBora}
          alt=""
          aria-hidden="true"
          className="h-full w-auto max-w-full object-contain saturate-150"
          style={{ filter: "blur(70px)", transform: "scale(1.8)" }}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={boraBora}
          alt=""
          aria-hidden="true"
          className="h-full w-auto max-w-full object-contain saturate-150"
          style={{ filter: "blur(42px)", transform: "scale(1.3)" }}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={boraBora}
          alt=""
          aria-hidden="true"
          className="h-full w-auto max-w-full object-contain saturate-125"
          style={{ filter: "blur(18px)", transform: "scale(1.12)" }}
        />
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          maskImage: "linear-gradient(to left, black 0%, transparent 55%)",
          WebkitMaskImage:
            "linear-gradient(to left, black 0%, transparent 55%)",
        }}
      >
        <img
          src={boraBora}
          alt=""
          aria-hidden="true"
          className="h-full w-auto max-w-full object-contain saturate-110"
          style={{ filter: "blur(8px)", transform: "scale(1.04)" }}
        />
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          maskImage:
            "radial-gradient(ellipse 45% 50% at 85% 15%, black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 45% 50% at 85% 15%, black 0%, transparent 75%)",
        }}
      >
        <img
          src={boraBora}
          alt=""
          aria-hidden="true"
          className="h-full w-auto max-w-full object-contain saturate-110"
          style={{ filter: "blur(14px)", transform: "scale(1.06)" }}
        />
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          maskImage:
            "radial-gradient(ellipse 48% 50% at 96% 50%, black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 48% 50% at 96% 50%, black 0%, transparent 75%)",
        }}
      >
        <img
          src={boraBora}
          alt=""
          aria-hidden="true"
          className="h-full w-auto max-w-full object-contain saturate-110"
          style={{ filter: "blur(20px)", transform: "scale(1.09)" }}
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 70% 75% at center, transparent 60%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 75% at center, transparent 60%, black 100%)",
        }}
      >
        <div
          className="absolute -top-[15%] -left-[15%] w-[55%] h-[55%] rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, rgba(200,35,55,0.1) 0%, rgba(200,35,55,0) 75%)",
            filter: "blur(90px)",
          }}
        />

        <div
          className="absolute top-[55%] left-[2%] w-[36%] h-[36%] rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, rgba(200,35,55,0.6) 0%, rgba(200,35,55,0) 75%)",
            filter: "blur(60px)",
          }}
        />

        <div
          className="absolute -bottom-[25%] -right-[25%] w-[75%] h-[75%] rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, rgba(200,35,55,0.65) 0%, rgba(200,35,55,0) 80%)",
            filter: "blur(100px)",
          }}
        />

        <div
          className="absolute -bottom-[25%] -left-[25%] w-[75%] h-[75%] rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, rgba(200,35,55,0.55) 0%, rgba(200,35,55,0) 80%)",
            filter: "blur(100px)",
          }}
        />

        <div
          className="absolute -bottom-[10%] left-0 w-full h-[40%] mix-blend-screen"
          style={{
            background:
              "linear-gradient(to top, rgba(200,35,55,0.25) 0%, rgba(200,35,55,0) 100%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={boraBora}
          alt="Escarleth Romo Pozo — performance"
          className="h-full w-auto max-w-full object-contain"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 85% at center, black 22%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 85% at center, black 22%, transparent 100%)",
          }}
        />
      </div>


      <div className="absolute inset-0 bg-black/10" />

      <div
        className="absolute pointer-events-none"
        style={{
          top: "0%",
          right: "0%",
          width: "58%",
          height: "100%",
          background:
            "radial-gradient(ellipse 75% 65% at 78% 35%, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0) 100%)",
        }}
      />

      <div className="relative h-full flex flex-col md:flex-row">
        <div
          className="flex flex-col px-6 md:pl-10 py-6 md:py-12"
          onMouseLeave={() => setHovered(null)}
        >
          <Link
            to="/"
            onMouseEnter={() => setHovered("logo")}
            className={`font-black uppercase tracking-tight leading-[0.95] text-4xl md:text-7xl text-[var(--accent)] max-w-xs md:max-w-sm ${fadeClass(
              "logo"
            )}`}
          >
            Escarleth Romo Pozo
          </Link>

          <Link
            to="/about"
            onMouseEnter={() => setHovered("bio")}
            className={`inline-block mt-6 text-[var(--accent)] uppercase text-sm tracking-wide underline font-black ${fadeClass(
              "bio"
            )}`}
          >
            BIO
          </Link>
        </div>

        <div
          className="flex-1 flex flex-col items-center md:items-end justify-start md:justify-center px-6 md:pr-16 py-6 md:py-12"
          onMouseLeave={() => setHovered(null)}
        >
          <p className="mb-16 text-sm md:text-base font-bold max-w-md text-right self-end mr-0 md:mr-[-2rem]">
            <span
              className="text-black"
              style={{
                backgroundColor: "var(--accent)",
                boxDecorationBreak: "clone",
                WebkitBoxDecorationBreak: "clone",
                padding: "0.05em 0.3em",
              }}
            >
              Performance and choreography by Escarleth Romo Pozo - The body
              as a site of transformation
            </span>
          </p>

          <ul className="hidden md:flex flex-col gap-6 text-4xl md:text-5xl uppercase tracking-tight text-right font-black">
            {navItems
              .filter((i) => i.type === "link")
              .map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.to}
                    onMouseEnter={() => setHovered(link.id)}
                    className={`text-[var(--accent)] ${fadeClass(link.id)}`}
                  >
                    - {link.label}
                  </Link>
                </li>
              ))}
          </ul>

          <div className="flex md:hidden gap-4 text-base uppercase tracking-wide">
            {navItems
              .filter((i) => i.type === "link")
              .map((link) => (
                <Link
                  key={link.id}
                  to={link.to}
                  onMouseEnter={() => setHovered(link.id)}
                  className={`text-[var(--accent)] ${fadeClass(link.id)}`}
                >
                  {link.label}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
