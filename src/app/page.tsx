import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Courses } from "@/components/sections/courses";
import { DataScience } from "@/components/sections/data-science";
import { Diplomas } from "@/components/sections/diplomas";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { GithubHighlights } from "@/components/sections/github-highlights";
import { Hero } from "@/components/sections/hero";
import { NativeApps } from "@/components/sections/native-apps";
import { Skills } from "@/components/sections/skills";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <FeaturedProjects />
        <NativeApps />
        <GithubHighlights />
        <DataScience />
        <Skills />
        <Certifications />
        <Diplomas />
        <Courses />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
