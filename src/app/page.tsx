import { Footer } from "@/components/Footer";
import { Intro } from "@/components/intro/Intro";
import { Masthead } from "@/components/Masthead";
import { SiteNav } from "@/components/SiteNav";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { FrontPage } from "@/components/sections/FrontPage";
import { Organizations } from "@/components/sections/Organizations";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Ornament } from "@/components/ui/Ornament";

export default function HomePage() {
  return (
    <>
      <Intro />
      <div id="site">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Masthead />
        <SiteNav />
        <main id="main" tabIndex={-1}>
          <FrontPage />
          <Ornament />
          <About />
          <Education />
          <Skills />
          <Ornament />
          <Experience />
          <Ornament />
          <Organizations />
          <Ornament />
          <Projects />
          <Ornament />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
