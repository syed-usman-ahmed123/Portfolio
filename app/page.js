
import Hero from "@/components/hero";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import ProjectGrid from "@/components/project-grid";
import Certificates from "@/components/certificates";
import Contact from "@/components/contact";
import Footer from "@/components/footer";





export default function Home() {
  return (
    <>
    <main>
      <Hero/>
      <Experience/>
      <Skills/>
      <ProjectGrid/>
      <Certificates/>
      <Contact/>
      <Footer/>
      
    </main>
    </>
  );
}
