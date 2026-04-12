import React, { useEffect, useState, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CursorFollower } from './components/layout/CursorFollower';
import { AICampusAssistant } from './components/integrations/AICampusAssistant';
import { FloatingWhatsApp } from './components/integrations/FloatingWhatsApp';
import { BackgroundPatterns } from './components/layout/BackgroundPatterns';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Programs } from './pages/Programs';
import { BSComputerScience } from './pages/BSComputerScience';
import { BBA } from './pages/BBA';
import { IslamicBanking } from './pages/IslamicBanking';
import { Admissions } from './pages/Admissions';
import { FeeStructure } from './pages/FeeStructure';
import { OurFaculty } from './pages/OurFaculty';
import { FacultyProfile } from './pages/FacultyProfile';
import { FacultyPublications } from './pages/FacultyPublications';
import { InnovationCenter } from './pages/InnovationCenter';
import { DataScienceAI } from './pages/DataScienceAI';
import { DesignThinking } from './pages/DesignThinking';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { Login } from './pages/Login';
import { Contact } from './pages/Contact';
import { Careers } from './pages/Careers';
import { AdminDashboard } from './pages/AdminDashboard';
import { Projects } from './pages/Projects';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Scroll to top on route change
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  return null;
}

// Wrapper to hide Navbar/Footer for Admin routes
function MainLayout({ children }) {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
      }, 1500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
        window.removeEventListener('scroll', handleScroll);
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <Navbar />
      <main className={`flex-grow relative ${location.pathname !== '/' ? 'pt-20' : ''}`}>
        <BackgroundPatterns />
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp isVisible={isScrolling} />
      <AICampusAssistant isVisible={isScrolling} />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen flex flex-col font-inter bg-brand-light">
      <CursorFollower />
      <ScrollToTop />

      <MainLayout>
        <Routes>
          {/* Core */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<NewsDetail />} />
          <Route path="/faculty" element={<OurFaculty />} />
          <Route path="/faculty/:slug" element={<FacultyProfile />} />
          <Route path="/faculty/:slug/publications" element={<FacultyPublications />} />
          <Route path="/research" element={<InnovationCenter />} />
          <Route path="/design-thinking" element={<DesignThinking />} />
          <Route path="/projects" element={<Projects />} />

          {/* Programs */}
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/cs" element={<BSComputerScience />} />
          <Route path="/programs/bba" element={<BBA />} />
          <Route path="/programs/islamic-finance" element={<IslamicBanking />} />
          <Route path="/programs/data-science-ai" element={<DataScienceAI />} />

          {/* Admissions */}
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/fee-structure" element={<FeeStructure />} />

          {/* Legal */}
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />

          {/* Admin */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/careers" element={<Careers />} />

          {/* 404 */}
          <Route path="*" element={
            <div className="min-h-screen flex flex-col items-center justify-center bg-brand-light text-center px-6 pt-20">
              <div className="text-9xl font-outfit font-black text-brand-gold/20 mb-4">404</div>
              <h1 className="text-3xl font-outfit font-bold text-brand-navy mb-3">Page Not Found</h1>
              <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
              <a href="/" className="inline-flex items-center gap-2 bg-brand-gold text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#7a1518] transition-colors">
                ← Back to Home
              </a>
            </div>
          } />
        </Routes>
      </MainLayout>
    </div>
  );
}

export default App;
