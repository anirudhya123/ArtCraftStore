import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, MessageCircle, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2E2E2E] text-gray-300 font-sans border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#FAF6F0]">
                ArtCraft<span className="text-[#D9A066] font-sans font-light">Store</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed font-normal">
              Every home deserves a story. We connect passionate, independent artists with lovers of unique, hand-crafted paintings, customized gifts, resin art, and wall decor.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D9A066] transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D9A066] transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-[#D9A066] transition-colors" aria-label="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#FAF6F0] mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/shop" className="hover:text-[#D9A066] transition-colors">Explore Gallery</Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#D9A066] transition-colors">Browse Categories</Link>
              </li>
              <li>
                <Link to="/custom-order" className="hover:text-[#D9A066] transition-colors">Request Custom Art</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D9A066] transition-colors">Our Story</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D9A066] transition-colors">Contact Artist</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service & Policies */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#FAF6F0] mb-4">Support & Policies</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/faq" className="hover:text-[#D9A066] transition-colors">Frequently Asked Questions (FAQ)</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#D9A066] transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#D9A066] transition-colors">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-[#D9A066] transition-colors">Return & Refund Policy</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#FAF6F0] mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-[#D9A066] mt-0.5" />
                <span>123 Fine Arts Lane, Creative Colony, New Delhi, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0 text-[#D9A066]" />
                <a href="tel:+919876543210" className="hover:text-[#D9A066] transition-colors">+91 9876543210</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0 text-[#D9A066]" />
                <a href="mailto:support@artcraftstore.com" className="hover:text-[#D9A066] transition-colors">support@artcraftstore.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-normal">
          <p>© {new Date().getFullYear()} ArtCraft Store. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Handmade with</span>
            <Heart className="w-3.5 h-3.5 text-[#D9A066] fill-[#D9A066]" />
            <span>in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
