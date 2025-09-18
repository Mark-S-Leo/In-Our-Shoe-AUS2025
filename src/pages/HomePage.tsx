import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import TeamSection from '../components/sections/TeamSection';
import EventsSection from '../components/sections/EventsSection';
import ContactSection from '../components/sections/ContactSection';

const HomePage = () => (
  <div className="min-h-screen scroll-smooth snap-y snap-mandatory overflow-y-auto">
    <HeroSection />
    <AboutSection />
    <TeamSection />
    <EventsSection />
    <ContactSection />
    {/* Call to Action section can also be modularized if needed */}
  </div>
);

export default HomePage;