import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import heroVideo from '../assets/videos/hero.mp4';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Force play the video to guarantee autoplay behavior inside sandboxed iframes
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.warn("Autoplay was prevented by browser restrictions, or video is still streaming:", err);
      });
    }
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Stagger configurations for entrance animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center overflow-hidden bg-[#1A1A1A]"
    >
      {/* Background Video Container - Covers the entire screen */}
      <div 
        id="hero-video-container"
        className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none transition-all duration-500"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://res.cloudinary.com/dxbfp4mow/video/upload/v1779695721/your-video_t1jnbe.mp4" type="video/mp4" />
          <source src={heroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Horizontal gradient overlay - Blends the right-leaning video beautifully with a deep dark left-pane to ensure text clarity */}
        <div 
          id="hero-video-gradient-x"
          className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/85 md:from-[#1A1A1A] md:via-[#1A1A1A]/70 to-[#1A1A1A]/20"
        />

        {/* Global color filter for ideal contrast */}
        <div 
          id="hero-video-overlay-tint"
          className="absolute inset-0 bg-black/45 md:bg-black/15"
        />

        {/* Bottom vertical gradient blending with Section 3 seamlessly */}
        <div 
          id="hero-video-gradient-y"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#1A1A1A] to-transparent"
        />
      </div>

      {/* Main Wrapper - Elegant Typography Content */}
      <div 
        id="hero-wrapper"
        className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-12 flex items-center"
      >
        <div id="hero-text-block" className="w-full md:max-w-xl lg:max-w-2xl text-center md:text-left">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center md:items-start"
          >
            {/* Decorative Divider Line */}
            <motion.div
              variants={itemVariants}
              className="w-12 h-px bg-[#C9A84C] mb-5 md:mr-auto"
            />

            {/* Category Descriptor label */}
            <motion.label
              variants={itemVariants}
              className="font-sans font-semibold text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-4 select-none"
            >
              EST. PREMIUM SPIRITS
            </motion.label>

            {/* Core Display Headings */}
            <motion.h1
              variants={itemVariants}
              className="font-serif font-normal text-6xl sm:text-7xl lg:text-8xl xl:text-9xl text-[#F5F0E8] leading-none select-none tracking-tight"
            >
              A1
            </motion.h1>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-6xl sm:text-7xl lg:text-8xl xl:text-9xl text-[#C9A84C] italic select-none mt-1 md:mt-[-8px] font-normal tracking-tight"
            >
              Spirits for the Bold.
            </motion.h1>

            {/* Descriptive Content */}
            <motion.p
              variants={itemVariants}
              className="font-sans font-light text-base md:text-lg lg:text-xl text-[#8A8A8A] mt-6 max-w-lg leading-relaxed text-center md:text-left"
            >
              Where every bottle tells a story of tradition, passion, and uncompromising quality.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-10"
            >
              <button
                id="hero-cta-explore"
                onClick={() => scrollToSection('about')}
                className="px-8 py-3 rounded-full border border-[#C9A84C]/80 text-[#C9A84C] font-sans font-medium text-sm tracking-wider hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(201,168,76,0.05)] hover:shadow-[0_0_25px_rgba(201,168,76,0.2)]"
              >
                Explore
              </button>
              
              <button
                id="hero-cta-story"
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 rounded-full bg-[#C9A84C] text-[#1A1A1A] font-sans font-semibold text-sm tracking-wider hover:bg-[#b8973d] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[#C9A84C]/20"
              >
                Our Story
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div 
        id="hero-scroll-indicator"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center select-none cursor-pointer z-10"
        onClick={() => scrollToSection('about')}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-[#C9A84C]"
        >
          <ChevronDown size={24} />
        </motion.div>
        <span className="font-sans text-[10px] tracking-widest text-[#8A8A8A] uppercase mt-1">
          Scroll
        </span>
      </div>
    </section>
  );
}
