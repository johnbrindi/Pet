import Hero from '@/components/sections/Hero';
import Carousel from '@/components/sections/Carousel';
import AboutPreview from '@/components/sections/AboutPreview';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import PuppiesSection from '@/components/sections/PuppiesSection';
import AdoptionProcess from '@/components/sections/AdoptionProcess';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Carousel />
      <AboutPreview />
      <WhyChooseUs />
      <PuppiesSection />
      <AdoptionProcess />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
