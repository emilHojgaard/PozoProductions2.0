import { Link } from "react-router-dom";
import { works } from "./works";

export default function Work() {
  return (
    <div className="min-h-screen pt-48 pb-10 px-4 md:px-6">
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {works.map((work) => (
          <li key={work.slug} className="group p-2">
            <Link to={`/work/${work.slug}`}>
              <p className="font-black uppercase tracking-tight text-center mb-3 text-[var(--accent)] group-hover:opacity-70 transition">
                {work.title}
              </p>
              <img
                src={work.coverImg}
                alt={work.title}
                loading="lazy"
                className="w-full h-64 object-contain"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
