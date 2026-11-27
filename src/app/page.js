import Navbar from "@/components/Navbar";
import HeroBento from "@/components/HeroBento";
import ProjectsBento from "@/components/ProjectsBento";
import SkillsBento from "@/components/SkillsBento";
import ContactBento from "@/components/ContactBento";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Navbar />
      <main className="mt-8 flex flex-col gap-6">
        <HeroBento />
        <ProjectsBento />
        <SkillsBento />
        <ContactBento />
      </main>
      <Footer />
    </div>
  );
}
