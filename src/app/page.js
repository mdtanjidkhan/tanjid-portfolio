import About from "@/components/about-section/About";
import Contacts from "@/components/contact/Contacts";
import HeroSection from "@/components/heroSection/HeroSection";
import Skills from "@/components/skillsSection/Skills";
import Projects from "./projects/page";
import HeroAnimation from "@/components/heroSection/HeroAnimation";



export default function Home() {
  return (
    <>
      {/* <section id="home" className="bg-base-100  flex items-center py-12 md:py-20 mt-7">
        <HeroSection></HeroSection>
      </section> */}

      <section id="home" className="relative  flex items-center py-12 md:py-20 mt-7 overflow-hidden">
        {/* ব্যাকগ্রাউন্ডে ৩ডি সোলার সিস্টেম ও স্টার অ্যানিমেশন */}
        
        <HeroAnimation></HeroAnimation>

        {/* আপনার অপরিবর্তিত মূল HeroSection কম্পোনেন্ট */}
        <div className="relative z-10 w-full">
          <HeroSection />
        </div>
      </section>
      <section id="about" className="bg-base-100">
          <About></About>
      </section>
      {/*  */}
      <section id="skills" className="bg-base-100 md:py-20 mt-10">
         <Skills></Skills>
      </section>
      <section id="projects" className="bg-base-100">
         <Projects></Projects>
      </section>
      <section id="contact" className="bg-base-100">
         <Contacts></Contacts>
      </section>

    </>

  );
}
