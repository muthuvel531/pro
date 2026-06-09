//  import React from 'react';
// import { ArrowUp, Github, Instagram   } from 'lucide-react';

import React from 'react';
import { ArrowUp, Github, Instagram } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 py-12 px-6 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand/Logo */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <a
            href="#"
            onClick={scrollToTop}
            className="text-white font-extrabold tracking-wider text-lg uppercase"
            style={{ fontFamily: "'Anton', sans-serif" }}
          >
            MUTHUVEL<span className="text-orange-500">.DEV</span>
          </a>
          <span className="text-xs text-neutral-500 font-mono mt-1">
            {/* // Crafted with React &amp; Tailwind CSS */}
          </span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/muthuvel531"
            className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/20 transition-all"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href="https://instagram.com/kd_muthuvel_77"
            className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/20 transition-all"
            aria-label="Instagram Profile"
          >
            <Instagram size={18} />
          </a>
          {/* <a
            href="https://wa.me/919384282397"
            className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/20 transition-all"
            aria-label="Whatsapp Profile"
          >
            <Whatsapp size={108} />
          </a>
         */}

         <a
  href="https://wa.me/919384282397"
  className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/20 transition-all"
  aria-label="WhatsApp Profile"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaWhatsapp size={18} />
</a>
        </div>

        {/* Up arrow link */}
        <div className="flex flex-col items-center md:items-end gap-1.5">
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-white hover:text-neutral-950 transition-colors shadow-lg shadow-orange-500/10 focus:outline-none"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
          <span className="text-[10px] text-neutral-600 font-mono uppercase tracking-widest">
            Back to Top
          </span>
        </div>
      </div>

      {/* <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-neutral-900/60 text-center text-xs text-neutral-600">
        <p>&copy; {new Date().getFullYear()} MUTHUVEL.DEV. All rights reserved.</p>
      </div> */}
    </footer>
  );
}
