import { profile, metrics } from "@/data/portfolio";

export default function HeroBento() {
  return (
    <section id="about" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* ── Main Hero Card (Span 8) ── */}
      <div className="flex flex-col justify-between rounded-xl border border-[#27272a] bg-[#18181b] p-6 text-[#fafafa] lg:col-span-8 lg:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#52525b] bg-[#27272a]/60 px-3 py-1 text-xs font-medium text-[#d4d4d8]">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            {profile.status}
          </div>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#fafafa] sm:text-4xl lg:text-5xl">
            Halo, saya {profile.shortName}.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d4d4d8]">
            {profile.intro}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-[#fafafa] px-5 py-2.5 text-xs font-semibold text-[#18181b] transition-opacity hover:opacity-90"
          >
            Lihat Proyek ↗
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-lg border border-[#52525b] px-5 py-2.5 text-xs font-semibold text-[#fafafa] transition-colors hover:bg-[#27272a]"
          >
            Kirim Email
          </a>
        </div>
      </div>

      {/* ── Supporting Metrics & Detail Cards (Span 4) ── */}
      <div className="flex flex-col gap-4 lg:col-span-4">
        <div className="rounded-xl border border-[#27272a] bg-[#e4e4e7] p-6">
          <h3 className="text-xs font-medium uppercase tracking-wider text-[#52525b]">Lokasi & Bio</h3>
          <p className="mt-2 text-sm font-semibold text-[#09090b]">{profile.location}</p>
          <p className="mt-1 text-xs text-[#52525b]">
            Mengembangkan solusi Python yang handal dan rapi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-[#27272a] bg-[#fafafa] p-5">
              <span className="text-xs font-medium text-[#52525b]">{m.label}</span>
              <p className="mt-1 text-lg font-semibold tracking-tight text-[#18181b]">{m.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
