/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';

export default function App() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="app-root-container" className="relative text-white selection:bg-[#C9A84C] selection:text-[#1A1A1A]">
      {/* Dynamic Header Navbar Section */}
      <Navbar />

      {/* Core Portfolio Content Sections */}
      <main id="app-main-content">
        {/* Hero Landing Experience */}
        <Hero />

        {/* Brand Legacy / Story Section */}
        <About />

        {/* Location & Connecting Points Section */}
        <Contact />
      </main>

      {/* Premium footer */}
      <footer
        id="app-footer"
        className="bg-[#0D0D0D] py-12 px-8 border-t border-[#C9A84C]/20"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Block */}
          <div 
            id="footer-brand-column"
            className="flex flex-col items-center md:items-start cursor-pointer select-none"
            onClick={handleScrollToTop}
          >
            <span className="font-serif text-2xl font-bold text-[#C9A84C]">
              A1
            </span>
            <span className="text-[#8A8A8A] text-[10px] uppercase tracking-[0.3em] font-sans font-medium mt-1">
              Premium Spirits
            </span>
          </div>

          {/* Center Block */}
          <div id="footer-copyright-column" className="text-center">
            <p className="font-sans text-xs text-[#8A8A8A] font-light select-none">
              © 2025 A1 Premium Spirits. All rights reserved.
            </p>
          </div>

          {/* Right Block */}
          <div id="footer-address-column" className="text-center md:text-right flex flex-col gap-1 items-center md:items-end">
            <p className="font-sans text-xs text-[#8A8A8A] font-light">
              Nehru Nagar, Bhilai, Chattisgarh
            </p>
            <a 
              href="mailto:a1spiritfirm@gmail.com" 
              className="font-sans text-xs text-[#C9A84C] hover:underline font-light"
            >
              a1spiritfirm@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
