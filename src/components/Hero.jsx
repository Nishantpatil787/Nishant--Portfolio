import React from 'react';
import { ArrowRight, Cpu, Terminal, MapPin, Award, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import HeroCanvas from './HeroCanvas';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-grid-pattern">
      {/* Interactive Background Particle Canvas & Ambient Glows */}
      <HeroCanvas />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Headline & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for AI/ML Projects & Software Roles</span>
            </div>

            {/* Name & Identity */}
            <div className="space-y-2">
              <p className="text-purple-400 font-mono text-sm sm:text-base tracking-wider uppercase font-semibold">
                Hi, my name is
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-none">
                Nishant Rajesh Patil
              </h1>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 pt-1">
                AI/ML Student • Developer • Builder
              </h2>
            </div>

            {/* Introduction Pitch */}
            <p className="text-slate-300 text-base sm:text-xl leading-relaxed max-w-3xl font-light">
              I build practical systems using code, data, and intelligent algorithms. Specializing in Artificial Intelligence, Machine Learning, Data Analytics, and web technologies at R.C. Patel College of Engineering and Polytechnic.
            </p>

            {/* Campus Context Badges */}
            <div className="flex flex-wrap gap-2.5 pt-1 text-xs sm:text-sm text-slate-300 font-medium">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#131B2E] border border-white/10">
                <Award className="w-4 h-4 text-purple-400" />
                <span>Campus Mantri @ GeeksforGeeks</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#131B2E] border border-white/10">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Campus Ambassador @ Techfest, IIT Bombay</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#131B2E] border border-white/10">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>Nandurbar, Maharashtra, India</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-purple-600/30 border border-purple-400/30 hover:from-purple-500 hover:to-indigo-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#131B2E] text-slate-200 hover:text-white font-semibold text-sm sm:text-base border border-white/10 hover:border-purple-500/40 hover:bg-[#1A243D] transition-all duration-200"
              >
                <span>Contact Me</span>
              </a>

              {/* Exact Resume PDF Button */}
              <a
                href="/assets/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-purple-950/60 text-purple-200 hover:text-white font-semibold text-sm sm:text-base border border-purple-500/30 hover:border-purple-400 hover:bg-purple-900/50 transition-all duration-200"
              >
                <FileText className="w-5 h-5 text-purple-400" />
                <span>Resume PDF</span>
              </a>

              {/* Social Profile Links */}
              <div className="flex items-center gap-2.5 pl-2">
                <a
                  href="https://github.com/Nishantpatil787"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository Profile"
                  className="p-3.5 rounded-xl bg-[#131B2E] border border-white/10 text-slate-300 hover:text-purple-400 hover:border-purple-500/40 transition-all duration-200"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nishant-patil-0590253a3"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3.5 rounded-xl bg-[#131B2E] border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Code Terminal Profile */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-[#131B2E]/85 border border-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-purple-950/30 overflow-hidden group">
              
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  <span>nishant-patil.py</span>
                </div>
              </div>

              <div className="font-mono text-xs sm:text-sm leading-relaxed space-y-3">
                <div className="text-slate-500"># System & Academic Profile</div>
                
                <div>
                  <span className="text-purple-400">class</span>{' '}
                  <span className="text-amber-300">DeveloperProfile</span>:
                </div>
                
                <div className="pl-4 space-y-1.5">
                  <div>
                    <span className="text-cyan-300">name</span> ={' '}
                    <span className="text-emerald-300">"Nishant Rajesh Patil"</span>
                  </div>
                  <div>
                    <span className="text-cyan-300">degree</span> ={' '}
                    <span className="text-emerald-300">"B.Tech CSE (AI/ML)"</span>
                  </div>
                  <div>
                    <span className="text-cyan-300">cgpa</span> ={' '}
                    <span className="text-amber-300">7.75</span>
                  </div>
                  <div>
                    <span className="text-cyan-300">college</span> ={' '}
                    <span className="text-emerald-300">"R.C. Patel College of Engg."</span>
                  </div>
                  <div>
                    <span className="text-cyan-300">tech_stack</span> = [
                    <span className="text-amber-200">"Python"</span>,{' '}
                    <span className="text-amber-200">"ML"</span>,{' '}
                    <span className="text-amber-200">"Pandas"</span>,{' '}
                    <span className="text-amber-200">"Flask"</span>
                    ]
                  </div>
                </div>

                <div className="pt-2 text-slate-400 flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">&gt;</span>
                  <span className="animate-pulse text-purple-300">Building real-world AI systems...</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-purple-300 font-mono">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>AI/ML Specialization</span>
                </span>
                <span className="text-[11px] font-mono text-slate-500">Python • Data • Web</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
