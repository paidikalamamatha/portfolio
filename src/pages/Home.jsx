import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Education from '../sections/Education';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Services from '../sections/Services';
import Stats from '../sections/Stats';
import Certifications from '../sections/Certifications';
import Achievements from '../sections/Achievements';
import Contact from '../sections/Contact';
import FAQ from '../sections/FAQ';
import Testimonials from '../sections/Testimonials';
import Blog from '../sections/Blog';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';

export default function Home() {
  // Initialize Lenis Smooth Scroll on mount
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    // Sync scroll event for any custom scroll-reveals
    lenis.on('scroll', () => {
      // Trigger scroll-bound animations if needed
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Scroll indicator overlay */}
      <ScrollProgress />

      {/* Navigation Header */}
      <Navbar />

      {/* Hero & Intro Section */}
      <Hero />

      {/* About & Values Section */}
      <About />

      {/* Stats Counter Section */}
      <Stats />

      {/* Education Timeline Section */}
      <Education />

      {/* Skills Tab & Radar Section */}
      <Skills />

      {/* Projects Filters & Search Section */}
      <Projects />

      {/* Services Grid Section */}
      <Services />

      {/* Certifications Credentials Section */}
      <Certifications />

      {/* Achievements Award Section */}
      <Achievements />

      {/* Testimonials Recommendation Section */}
      <Testimonials />

      {/* Blog Articles Section */}
      <Blog />

      {/* Accordion FAQ Section */}
      <FAQ />

      {/* Contact Form Section */}
      <Contact />

      {/* Footer Branding Section */}
      <Footer />
    </div>
  );
}
