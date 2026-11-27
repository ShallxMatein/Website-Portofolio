import { profile } from "@/data/portfolio";

export default function ContactBento() {
  return (
    <section id="contact" className="rounded-xl border border-[#27272a] bg-[#18181b] p-6 text-[#fafafa] sm:p-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Mari Bekerja Sama</h2>
        <p className="mt-3 text-xs text-[#d4d4d8] sm:text-sm">
          Apakah Anda membutuhkan skrip otomasi Python, perbaikan proyek, atau kolaborasi web?
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-block rounded-lg bg-[#fafafa] px-6 py-3 text-xs font-semibold text-[#18181b] transition-opacity hover:opacity-90"
        >
          {profile.email}
        </a>

        <div className="mt-8 flex flex-wrap justify-center gap-6 border-t border-[#27272a] pt-6 text-xs text-[#d4d4d8]">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#fafafa] hover:underline"
          >
            GitHub (@{profile.githubHandle})
          </a>
          <span>·</span>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#fafafa] hover:underline"
          >
            Instagram (@{profile.instagramHandle})
          </a>
        </div>
      </div>
    </section>
  );
}
