import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070A12] border-t border-white/10 py-12 relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">
          
          {/* Brand Left with Original NP Logo */}
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-black border border-purple-500/40 p-1 shrink-0">
              <img
                src="/assets/logo.png"
                alt="NP Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Nishant Rajesh Patil</h3>
              <p className="text-xs font-mono text-purple-400">AI/ML Student • Developer • Builder</p>
            </div>
          </div>

          {/* Nav Mirror */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <a href="/#about" className="hover:text-purple-300 transition-colors">About</a>
            <a href="/#skills" className="hover:text-purple-300 transition-colors">Skills</a>
            <a href="/#projects" className="hover:text-purple-300 transition-colors">Projects</a>
            <a href="/#experience" className="hover:text-purple-300 transition-colors">Experience</a>
            <a href="/#contact" className="hover:text-purple-300 transition-colors">Contact</a>
            <a href="/assets/resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition-colors">Resume PDF</a>
          </div>

          {/* Social Icons & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Nishantpatil787"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-lg bg-[#131B2E] border border-white/10 text-slate-400 hover:text-white hover:border-purple-500/40 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/nishant-patil-0590253a3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-lg bg-[#131B2E] border border-white/10 text-slate-400 hover:text-white hover:border-cyan-500/40 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/Nishantpatil787/Nishant--Portfolio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio GitHub Repository"
              className="p-2.5 rounded-lg bg-[#131B2E] border border-white/10 text-slate-400 hover:text-white hover:border-emerald-500/40 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2.5 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-300 hover:bg-purple-600 hover:text-white transition-all ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <p>© 2026 Nishant Rajesh Patil. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Built with React, Vite & Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
