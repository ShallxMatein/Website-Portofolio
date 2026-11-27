import "./globals.css";
import { profile } from "@/data/portfolio";

export const metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#fafafa] text-[#09090b]">
        {children}
      </body>
    </html>
  );
}
