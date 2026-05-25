import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  id: string;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const navItems: NavItem[] = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy setup
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // observe sections as they enter viewport mid-screen
      threshold: 0,
    };

    const handleObserve = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleObserve, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      navItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1A1A1A]/95 backdrop-blur-md py-4 shadow-lg border-b border-[#C9A84C]/10'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        {/* Brand logo */}
        <div 
          id="navbar-logo"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-1 cursor-pointer select-none"
        >
          <span className="font-serif text-3xl font-bold text-[#C9A84C] tracking-wide">
            A1
          </span>
          <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full self-end mb-2"></span>
        </div>

        {/* Desktop Menu */}
        <div id="navbar-desktop-menu" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              id={`nav-link-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-sans font-medium text-sm tracking-widest uppercase transition-all duration-300 relative py-1 cursor-pointer ${
                activeTab === item.id
                  ? 'text-[#C9A84C]'
                  : 'text-[#F5F0E8] hover:text-[#C9A84C]'
              }`}
            >
              {item.label}
              <span
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#C9A84C] transition-all duration-300 ${
                  activeTab === item.id ? 'w-4' : 'w-0'
                }`}
              ></span>
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <div id="navbar-mobile-toggle" className="md:hidden">
          <button
            id="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#C9A84C] p-2 hover:bg-[#242424]/40 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div
          id="navbar-mobile-dropdown"
          className="absolute top-full left-0 w-full bg-[#1A1A1A]/95 backdrop-blur-md border-b border-[#C9A84C]/30 flex flex-col items-center py-6 gap-6 md:hidden animate-fade-in"
        >
          {navItems.map((item) => (
            <button
              id={`mob-nav-link-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-sans tracking-widest text-base uppercase py-2 w-full text-center transition-colors ${
                activeTab === item.id
                  ? 'text-[#C9A84C] font-semibold'
                  : 'text-[#F5F0E8] hover:text-[#C9A84C]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
