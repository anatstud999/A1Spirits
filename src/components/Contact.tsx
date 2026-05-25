import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full bg-[#111111] py-32 px-8 overflow-hidden"
    >
      <motion.div
        id="contact-content-wrapper"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20%' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Header */}
        <div id="contact-header" className="text-center flex flex-col items-center mb-16">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <div className="w-8 h-px bg-[#C9A84C]"></div>
            <span className="font-sans font-semibold text-xs tracking-[0.3em] uppercase text-[#C9A84C]">
              GET IN TOUCH
            </span>
          </div>
          
          <h2 className="font-serif font-normal text-4xl md:text-5xl text-[#F5F0E8] leading-tight mb-4">
            Find Us <span className="text-[#C9A84C] italic">Here.</span>
          </h2>
          
          <p className="font-sans font-light text-base text-[#8A8A8A] max-w-lg leading-relaxed">
            Visit us or reach out — we're always ready to guide you to your perfect spirit.
          </p>
        </div>

        {/* Thin Gold Divider above the cards row */}
        <div className="w-full h-[1px] bg-[#C9A84C]/20 mb-16" />

        {/* Responsive Grid of Cards */}
        <div id="contact-cards-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 - Location */}
          <div
            id="contact-card-location" 
            className="group bg-[#1E1E1E] border border-[#C9A84C]/20 rounded-2xl p-8 hover:border-[#C9A84C]/60 transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,168,76,0.12)] cursor-default"
          >
            <div className="w-12 h-12 rounded-full bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] mb-6 group-hover:scale-110 transition-transform duration-300">
              <MapPin size={24} />
            </div>
            
            <h3 className="font-serif font-semibold text-xl text-[#F5F0E8] mb-3">
              Our Location
            </h3>
            
            <p className="font-sans font-light text-sm text-[#8A8A8A] leading-relaxed">
              Flat No 106, Vandemataram Apartment<br />
              Nehru Nagar, Bhilai, C.G.<br />
              Pincode: 490020
            </p>
          </div>

          {/* Card 2 - Phone */}
          <div
            id="contact-card-phone" 
            className="group bg-[#1E1E1E] border border-[#C9A84C]/20 rounded-2xl p-8 hover:border-[#C9A84C]/60 transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,168,76,0.12)]"
          >
            <div className="w-12 h-12 rounded-full bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] mb-6 group-hover:scale-110 transition-transform duration-300">
              <Phone size={24} />
            </div>
            
            <h3 className="font-serif font-semibold text-xl text-[#F5F0E8] mb-3">
              Call Us
            </h3>
            
            <a
              href="tel:9630411111"
              id="click-to-call"
              className="block font-sans font-medium text-lg text-[#F5F0E8] hover:text-[#C9A84C] transition-colors duration-200 mb-1"
            >
              9630411111
            </a>
            
            <p className="font-sans text-[11px] text-[#8A8A8A] uppercase tracking-wider">
              Available for enquiries
            </p>
          </div>

          {/* Card 3 - Email */}
          <div
            id="contact-card-email" 
            className="group bg-[#1E1E1E] border border-[#C9A84C]/20 rounded-2xl p-8 hover:border-[#C9A84C]/60 transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,168,76,0.12)]"
          >
            <div className="w-12 h-12 rounded-full bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] mb-6 group-hover:scale-110 transition-transform duration-300">
              <Mail size={24} />
            </div>
            
            <h3 className="font-serif font-semibold text-xl text-[#F5F0E8] mb-3">
              Write to Us
            </h3>
            
            <a
              href="mailto:a1spiritfirm@gmail.com"
              id="click-to-email"
              className="block font-sans font-medium text-sm md:text-base text-[#F5F0E8] hover:text-[#C9A84C] transition-colors duration-200 mb-1 break-all"
            >
              a1spiritfirm@gmail.com
            </a>
            
            <p className="font-sans text-[11px] text-[#8A8A8A] uppercase tracking-wider">
              Always here to assist
            </p>
          </div>

          {/* Card 4 - Opening Hours */}
          <div
            id="contact-card-hours" 
            className="group bg-[#1E1E1E] border border-[#C9A84C]/40 rounded-2xl p-8 hover:border-[#C9A84C]/60 transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,168,76,0.12)] cursor-default"
          >
            <div className="w-12 h-12 rounded-full bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] mb-6 group-hover:scale-110 transition-transform duration-300">
              <Clock size={24} />
            </div>
            
            <h3 className="font-serif font-semibold text-xl text-[#F5F0E8] mb-4">
              Opening Hours
            </h3>
            
            <div className="space-y-3 font-sans text-sm">
              <div>
                <p className="text-[#F5F0E8] font-medium leading-none">Monday - Saturday</p>
                <p className="text-[#C9A84C] font-semibold mt-1">10:00 AM - 10:00 PM</p>
              </div>
              
              <div>
                <p className="text-[#F5F0E8] font-medium leading-none">Sunday</p>
                <p className="text-[#C9A84C] font-semibold mt-1">11:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Embed Section Container */}
        <div 
          id="map-container"
          className="relative mt-16 rounded-2xl overflow-hidden border border-[#C9A84C]/20 h-80 md:h-96 shadow-2xl"
        >
          {/* Top dark gradient overlay so it fades into map */}
          <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#111111] to-transparent z-10 pointer-events-none" />
          
          <iframe
            id="google-maps-iframe"
            title="A1 Premium Spirits Nehru Nagar Bhilai Location Map"
            src="https://maps.google.com/maps?q=Vandemataram%20Apartment%20Nehru%20Nagar%20Bhilai%20Chhattisgarh%20Pincode%20490020&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(100%) contrast(1.1) invert(0.9) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Brand description bottom line */}
        <p className="text-center font-sans font-light text-[#8A8A8A] text-xs tracking-wider mt-8 select-none">
          Flat No 106, Vandemataram Apartment, Nehru Nagar, Bhilai, Chhattisgarh, 490020
        </p>
      </motion.div>
    </section>
  );
}
