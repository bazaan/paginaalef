import React from 'react';
import LandingHeader from '../components/LandingHeader';
import LandingNavbar from '../components/LandingNavbar';
import LandingHero from '../components/LandingHero';
import LandingFeatures from '../components/LandingFeatures';
import LandingAbout from '../components/LandingAbout';
import LandingGallery from '../components/LandingGallery';
import LandingAdvantages from '../components/LandingAdvantages';
import LandingSkills from '../components/LandingSkills';

const Landing: React.FC = () => (
  <>
    <LandingHeader />
    <LandingNavbar />
    <LandingHero />
    <LandingFeatures />
    <LandingAbout />
    <LandingGallery />
    <LandingAdvantages />
    <LandingSkills />
  </>
);

export default Landing; 