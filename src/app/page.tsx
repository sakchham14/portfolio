import { FloatingNav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-neutral-100 selection:bg-[#b8f26d] selection:text-black">
      <FloatingNav />
      <Hero />
      <Skills />
      <Projects />
      <About />
      <Footer />
    </main>
  );
}
