import { profile } from "@/data/portfolio";

export default function Navbar() {
  return (
    <header className="flex flex-col gap-4 rounded-xl border border-[#27272a] bg-[#fafafa] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18181b] font-mono text-xs font-semibold text-[#fafafa]">
          MS
        </span>
        <div>
          <h1 className="text-sm font-semibold tracking-tight text-[#09090b]">{profile.name}</h1>
          <p className="text-xs text-[#52525b]">{profile.role}</p>
        </div>
      </div>

      <nav aria-label="Navigasi Utama">
        <ul className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#52525b]">
          <li>
            <a href="#about" className="transition-colors hover:text-[#18181b]">
              Tentang
            </a>
          </li>
          <li>
            <a href="#projects" className="transition-colors hover:text-[#18181b]">
              Proyek
            </a>
          </li>
          <li>
            <a href="#skills" className="transition-colors hover:text-[#18181b]">
              Keahlian
            </a>
          </li>
          <li>
            <a href="#contact" className="transition-colors hover:text-[#18181b]">
              Kontak
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
