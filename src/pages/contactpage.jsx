export default function Contact() {
  return (
    <div className="px-6 md:px-10 pt-28 pb-16 min-h-screen flex flex-col items-center text-center">
      <h1 className="font-black uppercase text-4xl md:text-5xl tracking-tight mb-6 text-[var(--accent)]">
        Contact
      </h1>

      <p className="font-light text-sm leading-7 max-w-md mb-10 text-[var(--gray)]">
        If you'd like to get in touch with Escarleth Romo Pozo for
        collaborations, performances, workshops, or inquiries, feel free to
        reach out.
      </p>

      <div className="space-y-8 text-sm">
        <div>
          <p className="uppercase tracking-wide text-xs opacity-60 mb-1">
            Email
          </p>
          <a
            href="mailto:escarlethpozo@gmail.com"
            className="text-[var(--accent)] hover:opacity-70 transition font-medium"
          >
            escarlethpozo@gmail.com
          </a>
        </div>
        <div className="flex justify-center space-x-8">
          <a
            href="https://www.instagram.com/daniescarleth/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:opacity-70 transition uppercase tracking-wide text-xs"
          >
            Instagram
          </a>

          <a
            href="https://www.youtube.com/@escarlethpozo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:opacity-70 transition uppercase tracking-wide text-xs"
          >
            Youtube
          </a>
        </div>
      </div>
    </div>
  );
}
