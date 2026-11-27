import { projects } from "@/data/portfolio";

export default function ProjectsBento() {
  return (
    <section id="projects" className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xl font-semibold tracking-tight text-[#09090b]">Proyek Pilihan</h2>
        <span className="text-xs font-mono text-[#52525b]">Bento Grid (12-Col)</span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {projects.map((p, index) => {
          // Span 8 for the first project (Main feature), Span 4 for others
          const spanClass = index === 0 ? "lg:col-span-8" : "lg:col-span-4";
          return (
            <div
              key={p.title}
              className={`flex flex-col justify-between rounded-xl border border-[#27272a] bg-[#fafafa] p-6 transition-colors hover:border-[#18181b] ${spanClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#e4e4e7] px-2.5 py-1 text-[11px] font-semibold text-[#52525b]">
                    {p.category}
                  </span>
                  <span className="font-mono text-xs text-[#52525b]">{p.year}</span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#18181b]">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525b]">
                  {p.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#e4e4e7] pt-4">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono font-medium text-[#52525b]">
                      #{t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#18181b] hover:underline"
                >
                  Detail Repo ↗
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
