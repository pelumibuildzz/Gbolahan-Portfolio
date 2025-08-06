import DesignProcess from "@/components/home-screens/design-prcess";
import DesignProjects from "@/components/home-screens/design-projects";
import HeroScreen from "@/components/home-screens/hero-screen";
import ProjectShots from "@/components/home-screens/project-shots";
import Contacts from "@/components/home-screens/contacts";
import TestimonialScreen from "@/components/home-screens/testimonial-screen";
export default function Home() {
  return (
    <main className="font-family-satoshi overflow-x-clip">
      <HeroScreen />
      <ProjectShots />
      <DesignProcess />
      <DesignProjects />
      <Contacts />
      <TestimonialScreen />
    </main>
  );
}
