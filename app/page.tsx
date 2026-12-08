import { Nav } from "@/app/components/nav";
import { Hero } from "@/app/components/hero";
import { About } from "@/app/components/about";
import { Skills } from "@/app/components/skills";
import { Projects } from "@/app/components/projects";
import { Experience } from "@/app/components/experience";
import { Github } from "@/app/components/github";
import { Blog } from "@/app/components/blog";
import { Contact } from "@/app/components/contact";
import { Footer } from "@/app/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Github />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
