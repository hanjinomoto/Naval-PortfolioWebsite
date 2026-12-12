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
import { FrontSpread } from "@/components/zoom/FrontSpread";
import { ZoomReader } from "@/components/zoom/ZoomReader";

export default function HomePage() {
  return (
    <>
      <Intro />
      <div id="site">
        <ZoomReader
          front={
            // On wide screens the front page is an open newspaper: masthead and
            // lead story on the left page, the issue's panels on the right.
            <main id="main" tabIndex={-1} className="zoom-desk">
              <a href="#front-page" className="skip-link">
                Skip to the lead story
              </a>
              <FrontSpread
                left={
                  <>
                    <Masthead />
                    <SiteNav />
                    <FrontPage />
                  </>
                }
                right={
                  <>
                    <FrontIndex />
                    <Footer />
                  </>
                }
              />
            </main>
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
          footer={null}
        />
      </div>
    </>
  );
}
