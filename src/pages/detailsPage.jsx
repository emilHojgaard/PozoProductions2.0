import { useNavigate, useParams } from "react-router-dom";
import Carousel from "../components/Carousel";
import pdfIcon from "../assets/pdfRed.png";
import boraBora from "../assets/BoraBora.jpg";
import { works } from "./works";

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
        <div className="max-w-2xl">
          <div className="flex items-center justify-center gap-4 mb-6">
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
