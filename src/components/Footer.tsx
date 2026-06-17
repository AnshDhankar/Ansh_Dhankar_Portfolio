import { useState, useEffect } from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-gray-950 border-t border-white/5 py-12 relative">
      
      {/* Scroll to Top Trigger */}
      {showScrollTop && (
        <button
          id="scroll-to-top-btn"
          onClick={handleScrollTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-lg border border-white/10 hover:scale-105 transition-all duration-300 pointer-events-auto cursor-pointer flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500 font-sans">
        
        {/* Author signoff */}
        <div className="text-center md:text-left">
          <p className="font-semibold text-gray-400">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 mt-1 font-light">
            B.Tech Computer Science & Engineering (AI & ML)
          </p>
        </div>

        {/* Dynamic center message */}
        <div className="flex items-center space-x-1 justify-center">
          <span>Engineered with passion and</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          <span>in India</span>
        </div>

        {/* Quick footer shortcuts */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs">
          <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
        </div>

      </div>
    </footer>
  );
}
