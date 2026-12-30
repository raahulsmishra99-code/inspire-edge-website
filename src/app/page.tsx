import AboutSection from '@/components/AboutSection';
import DiscussSection from '@/components/DiscussSection';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <DiscussSection
        id="contact"
        title={<>Get in <em>Touch</em></>}
        description="Tell us what you’re working on and which kind of support would help."
      />
    </>
  );
}
