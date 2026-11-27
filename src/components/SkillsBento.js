import { skills } from "@/data/portfolio";

export default function SkillsBento() {
  return (
    <section id="skills" className="flex flex-col gap-4">
      <div className="px-1">
        <h2 className="text-xl font-semibold tracking-tight text-[#09090b]">Keahlian & Teknologi</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s) => (
          <div key={s.name} className="flex flex-col justify-between rounded-xl border border-[#27272a] bg-[#fafafa] p-5">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#18181b]">{s.name}</h3>
                <span className="rounded bg-[#e4e4e7] px-2 py-0.5 text-[10px] font-medium text-[#52525b]">
                  {s.level}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#52525b]">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
