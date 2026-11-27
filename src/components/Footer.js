import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-8 flex flex-col gap-2 border-t border-[#e4e4e7] py-6 text-center text-xs text-[#52525b] sm:flex-row sm:justify-between sm:text-left">
      <p>© {new Date().getFullYear()} {profile.name}. Hak Cipta Dilindungi.</p>
      <p className="font-mono text-[11px]">Didesain dengan Aturan Bento (`DESIGN.md`)</p>
    </footer>
  );
}
