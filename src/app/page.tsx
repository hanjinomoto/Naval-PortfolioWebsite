import { Footer } from "@/components/Footer";
import { Masthead } from "@/components/Masthead";
import { SiteNav } from "@/components/SiteNav";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Intro } from "@/components/intro/Intro";
import { FrontPage } from "@/components/sections/FrontPage";
import { Organizations } from "@/components/sections/Organizations";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { FrontIndex } from "@/components/zoom/FrontIndex";
import { ZoomReader } from "@/components/zoom/ZoomReader";

export default function HomePage() {
  return (
    <>
      <Intro />
      <div id="site">
        <ZoomReader
          front={
            <>
              <a href="#main" className="skip-link">
                Skip to main content
              </a>
              <Masthead />
              <SiteNav />
              <main id="main" tabIndex={-1}>
                <FrontPage />
                <FrontIndex />
              </main>
            </>
          }
          sections={{
            about: <About />,
            education: <Education />,
            skills: <Skills />,
            experience: <Experience />,
            organizations: <Organizations />,
            projects: <Projects />,
            achievements: <Achievements />,
            contact: <Contact />,
          }}
          footer={<Footer />}
        />
      </div>
    </>
  );
}
