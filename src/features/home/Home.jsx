import React from 'react';
import Hero from './sections/Hero';
import ServicesOverview from './sections/ServicesOverview';
import FeaturedCaseStudies from './sections/FeaturedCaseStudies';
import ClientStrip from './sections/ClientStrip';
import Stats from './sections/Stats';
import Testimonials from './sections/Testimonials';
import BlogTeaser from './sections/BlogTeaser';
import Subsidiaries from './sections/Subsidiaries';
import CTABand from './sections/CTABand';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ServicesOverview />
      <FeaturedCaseStudies />
      <ClientStrip />
      <Stats />
      <Testimonials />
      <BlogTeaser />
      <Subsidiaries />
      <CTABand />
    </div>
  );
};

export default Home;
