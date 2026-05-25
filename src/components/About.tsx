import { motion } from 'motion/react';
import spiritLogo from '../assets/images/spirit_logo_1779694855359.png';

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#1A1A1A] py-32 px-8 overflow-hidden"
    >
      <motion.div
        id="about-content-wrapper"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20%' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Label */}
        <div id="about-section-header" className="flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-[#C9A84C]"></div>
          <span className="font-sans font-semibold text-xs tracking-[0.3em] uppercase text-[#C9A84C]">
            OUR STORY
          </span>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Text Content */}
          <div id="about-text-column" className="flex flex-col">
            <h2 className="font-serif font-normal text-5xl md:text-6xl text-[#F5F0E8] leading-[1.1] mb-6">
              A Legacy Of <br />
              Exceptional <br />
              <span className="text-[#C9A84C] italic">Taste.</span>
            </h2>

            <div className="space-y-6 text-[#8A8A8A] font-sans font-light text-base leading-relaxed max-w-lg">
              <p>
                A1 was born from a singular passion — to bring the finest spirits to those who appreciate 
                quality without compromise. Located in the heart of Bhilai, we curate an exceptional 
                collection that spans the world's most celebrated distilleries and vineyards.
              </p>
              <p>
                Every bottle in our collection is a testament to craftsmanship and heritage. 
                We believe that great spirits are not just beverages — they are experiences, 
                memories, and moments waiting to be created.
              </p>
            </div>

            {/* Decorative gold rule */}
            <div className="w-16 h-px bg-[#C9A84C] mt-8 mb-12"></div>

            {/* Stats Cards Row */}
            <div id="about-stats-grid" className="grid grid-cols-2 gap-4">
              {/* Stat 2 */}
              <div className="bg-[#242424] border border-[#C9A84C]/20 rounded-lg p-5 text-center transition-all duration-300 hover:border-[#C9A84C]/40 hover:shadow-[0_0_15px_rgba(201,168,76,0.05)] cursor-default">
                <span className="block text-[#C9A84C] text-2xl md:text-3xl font-bold font-serif mb-1">
                  10+
                </span>
                <span className="block text-[#8A8A8A] text-[10px] md:text-xs tracking-wider uppercase">
                  Years of Trust
                </span>
              </div>

              {/* Stat 3 */}
              <div className="bg-[#242424] border border-[#C9A84C]/20 rounded-lg p-5 text-center transition-all duration-300 hover:border-[#C9A84C]/40 hover:shadow-[0_0_15px_rgba(201,168,76,0.05)] cursor-default">
                <span className="block text-[#C9A84C] text-2xl md:text-3xl font-bold font-serif mb-1">
                  24/7
                </span>
                <span className="block text-[#8A8A8A] text-[10px] md:text-xs tracking-wider uppercase">
                  Service
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Spirit Logo Card */}
          <div id="about-branding-column" className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] aspect-square rounded-2xl overflow-hidden border border-[#C9A84C]/30 shadow-[0_15px_45px_rgba(0,0,0,0.7)] group">
              {/* Luxury Frame Overlay */}
              <div className="absolute inset-0 border-[8px] border-[#1A1A1A] rounded-2xl pointer-events-none z-10" />
              <div className="absolute inset-[8px] border border-[#C9A84C]/25 rounded-xl pointer-events-none z-10" />
              
              {/* Corner Accents inside frame */}
              <div className="absolute top-[14px] left-[14px] w-2.5 h-2.5 border-t border-l border-[#C9A84C]/60 z-10"></div>
              <div className="absolute top-[14px] right-[14px] w-2.5 h-2.5 border-t border-r border-[#C9A84C]/60 z-10"></div>
              <div className="absolute bottom-[14px] left-[14px] w-2.5 h-2.5 border-b border-l border-[#C9A84C]/60 z-10"></div>
              <div className="absolute bottom-[14px] right-[14px] w-2.5 h-2.5 border-b border-r border-[#C9A84C]/60 z-10"></div>

              {/* Logo Image */}
              <img
                src={spiritLogo}
                alt="A1 Premium Spirit Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
