import { ArrowUpRight } from "lucide-react";
import { dataPortofolio } from "@/data/portfolio";

export default function Footer() {
  const { profil, mediaSosial } = dataPortofolio;

  return (
    <footer className="border-t border-garis">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p className="text-base font-bold tracking-[-0.03em] text-teks">{profil.nama}</p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a
              href={mediaSosial.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-teks-sekunder transition-colors duration-200 hover:text-teks"
            >
              GitHub
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </li>
          <li>
            <a
              href={mediaSosial.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-teks-sekunder transition-colors duration-200 hover:text-teks"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profil.emailKontak}`}
              className="font-medium text-teks-sekunder transition-colors duration-200 hover:text-teks"
            >
              {profil.emailKontak}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
