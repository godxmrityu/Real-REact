import React, { useEffect } from 'react';
import './clubpilot.css';

import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Hero from './Hero';
import Features from './Features';
import Steps from './Steps';
import About from './About';
import FAQ from './FAQ';
import BottomCTA from './BottomCTA';
import Footer from './Footer';

function LandingPage({ setCurrentPage }) {
  useEffect(() => {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', function(e) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }, []);

  return (
    <div className="main-layout">
      <Sidebar setCurrentPage={setCurrentPage} />
      <main className="content-area" id="mainContentScroll">
        <Topbar />
        <Hero />
        <Features />
        <Steps />
        <About />
        <FAQ />
        <BottomCTA />
        <Footer />
      </main>
    </div>
  );
}

export default LandingPage;