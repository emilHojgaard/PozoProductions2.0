import { useNavigate, useParams } from "react-router-dom";
import Carousel from "../components/Carousel";
import pdfIcon from "../assets/pdfRed.png";
import boraBora from "../assets/BoraBora.jpg";
import { works } from "./works";

const yieldingShows = [
  { date: "21/22.01.25", venue: "Dansstationen, Malmö" },
  { date: "24/25.01.25", venue: "Atalante, Göteborg" },
  { date: "21/22.03.25", venue: "MDT, Stockholm" },
  { date: "12-14.06.25", venue: "Dansehallerne, Copenhagen" },
  { date: "04.06.2026", venue: "Lustholmen Festival, MDT, SE" },
];

const yieldingUpcomingShows = [
  { date: "28.01.2027", venue: "Den Frie Felts Festival, Aarhus DK" },
  {
    date: "17.02.2027",
    venue: "Norrlandsoperan, SE",
    href: "https://norrlandsoperan.se/forestallningar/yielding-escarleth-romo-pozo/",
  },
];

const laMalaShows = [
  {
    label: "Premiere",
    date: "24th, 25th and 27th September 2026",
    venue: "MDT, Stockholm",
    href: "https://mdtsthlm.se/la-mala",
  },
  {
    label: "Following shows",
    date: "Date TBC",
    venue: "Dansehallerne, Copenhagen",
  },
];

const sidePanelSlugs = ["yielding", "la-mala"];

export default function WorkDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const work = works.find((w) => w.slug === slug);
  const backgroundImage =
    slug === "la-mala"
      ? boraBora
      : slug === "tender-points"
      ? work?.photoAlbum[1]
      : work?.photoAlbum[0];

  if (!work) {
    return (
      <div className="text-center mt-10">
        Work data not available.
        <br />
        <button
          onClick={() => navigate("/work")}
          className="mt-4 underline hover-accent"
        >
          Go back to work list
        </button>
      </div>
    );
  }

  return (
    <div
      className="on-photo relative min-h-screen bg-cover bg-fixed"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: slug === "la-mala" ? "center top" : "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative px-6 md:px-10 pt-28 pb-16 flex flex-col items-center text-center">
        <div
          className={`flex flex-col md:flex-row items-center md:items-start w-full ${
            sidePanelSlugs.includes(slug)
              ? "justify-center md:justify-between"
              : "justify-center max-w-2xl"
          }`}
        >
          <div className="max-w-2xl">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
              <h1 className="font-black uppercase text-4xl md:text-6xl tracking-tight leading-none text-[var(--accent)]">
                {work.title}
              </h1>
              <div className="flex space-x-2">
                {work.pdf !== null &&
                  work.pdf.map((pdf) => (
                    <a
                      key={pdf}
                      href={pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-60"
                    >
                      <img src={pdfIcon} alt="Open PDF" className="w-5 h-5" />
                    </a>
                  ))}
              </div>
            </div>

            <div
              className="work-description text-sm leading-7 text-left"
              dangerouslySetInnerHTML={{ __html: work.description }}
            />
          </div>

          {slug === "yielding" && (
            <div className="w-full max-w-xs text-sm text-left flex-shrink-0 mt-8 md:mt-[84px]">
              <h2 className="font-black uppercase text-2xl tracking-tight text-[var(--accent)] mb-4">
                Shows
              </h2>
              <ul className="space-y-1 text-white/90">
                {yieldingShows.map((show) => (
                  <li
                    key={show.date}
                    className="flex justify-between gap-4"
                  >
                    <span>{show.date}</span>
                    <span>{show.venue}</span>
                  </li>
                ))}
              </ul>

              <h2 className="font-black uppercase text-2xl tracking-tight text-[var(--accent)] mt-8 mb-4">
                Upcoming Shows
              </h2>
              <ul className="space-y-1 text-white/90">
                {yieldingUpcomingShows.map((show) => (
                  <li
                    key={show.date}
                    className="flex justify-between gap-4"
                  >
                    <span>{show.date}</span>
                    {show.href ? (
                      <a
                        href={show.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-70"
                      >
                        {show.venue}
                      </a>
                    ) : (
                      <span>{show.venue}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {slug === "la-mala" && (
            <div className="w-full max-w-xs text-sm text-left flex-shrink-0 mt-8 md:mt-[84px]">
              <h2 className="font-black uppercase text-2xl tracking-tight text-[var(--accent)] mb-4">
                Shows
              </h2>
              <ul className="space-y-4 text-white/90">
                {laMalaShows.map((show) => (
                  <li key={show.label}>
                    <p className="font-bold">{show.label}</p>
                    <p>
                      {show.date},{" "}
                      {show.href ? (
                        <a
                          href={show.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:opacity-70"
                        >
                          {show.venue}
                        </a>
                      ) : (
                        show.venue
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="w-full flex flex-col items-center space-y-6 mt-12">
          <figure className="w-full max-w-2xl">
            <Carousel work={work} />
            {work.photographer !== null && (
              <figcaption className="text-[10px] uppercase tracking-wide text-white/70 mt-2 text-center">
                Photographer: {work.photographer || "Unknown"}
              </figcaption>
            )}
          </figure>

          {work.videoAlbum.map((videoUrl, index) => (
            <div className="w-full md:w-2/3 aspect-video mt-4" key={videoUrl}>
              <iframe
                className="w-full h-full"
                src={videoUrl}
                title={`YouTube video ${index + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
