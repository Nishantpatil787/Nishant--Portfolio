import React from 'react';
import { X, Download, FileText, ExternalLink, Mail, MapPin, Award, CheckCircle2, GraduationCap } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#131B2E] border border-white/10 rounded-2xl max-w-3xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Top Header Actions */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-bold text-white">Professional Profile & Resume Summary</h3>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 text-white font-semibold text-xs hover:bg-purple-500 transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content Container */}
        <div className="space-y-6 text-slate-200 text-sm">
          
          {/* Personal Info Header */}
          <div className="space-y-2 border-b border-white/10 pb-4">
            <h1 className="text-2xl font-extrabold text-white">Nishant Rajesh Patil</h1>
            <p className="text-purple-400 font-mono text-xs font-semibold">
              AI/ML Student • Developer • Builder
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>Nandurbar, Maharashtra, India</span>
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-300 pt-1">
              <a href="https://github.com/Nishantpatil787" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> GitHub: Nishantpatil787
              </a>
              <a href="https://www.linkedin.com/in/nishant-patil-0590253a3" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> LinkedIn Profile
              </a>
              <a href="https://nishant-portfolio-flame.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> Portfolio
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">Education</h2>
            <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-white/10 space-y-1">
              <div className="flex justify-between font-bold text-white">
                <span>B.Tech CSE (AI/ML)</span>
                <span className="text-xs font-mono text-slate-400">Undergraduate</span>
              </div>
              <p className="text-xs text-slate-300">R. C. Patel Polytechnic, Shirpur</p>
              <p className="text-xs text-slate-400">Nandurbar, Maharashtra, India</p>
            </div>
          </div>

          {/* Key Roles */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">Leadership & Roles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#0B0F19] border border-white/10 space-y-1">
                <span className="text-xs font-bold text-emerald-400">Campus Mantri</span>
                <p className="text-xs font-semibold text-white">GeeksforGeeks</p>
                <p className="text-[11px] text-slate-400">Organizing technical events, developer community advocacy & coding culture promotion.</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0F19] border border-white/10 space-y-1">
                <span className="text-xs font-bold text-cyan-400">Campus Ambassador</span>
                <p className="text-xs font-semibold text-white">Techfest, IIT Bombay</p>
                <p className="text-[11px] text-slate-400">Representing Asia's largest tech festival, driving innovation and robotics competition participation.</p>
              </div>
            </div>
          </div>

          {/* Core Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">Core Technologies</h2>
            <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-white/10 text-xs font-mono space-y-2">
              <div><strong className="text-slate-300">Languages:</strong> Python, C, SQL</div>
              <div><strong className="text-slate-300">AI / Data:</strong> Machine Learning, Pandas, Matplotlib, Seaborn</div>
              <div><strong className="text-slate-300">Web Dev:</strong> HTML, CSS, Flask, Django</div>
              <div><strong className="text-slate-300">Tools & DB:</strong> Git, GitHub, VS Code, MongoDB</div>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">Featured Projects</h2>
            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-[#0B0F19] border border-white/10 space-y-1">
                <div className="flex justify-between font-bold text-white">
                  <span>SeatMatrix AI</span>
                  <span className="text-[11px] font-mono text-purple-300">Python • Flask • Automation</span>
                </div>
                <p className="text-xs text-slate-300">Automated exam seating arrangement system automating student allocation and hall matrix output.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#0B0F19] border border-white/10 space-y-1">
                <div className="flex justify-between font-bold text-white">
                  <span>IPL Score Analysis</span>
                  <span className="text-[11px] font-mono text-cyan-300">Python • Pandas • Matplotlib • Seaborn</span>
                </div>
                <p className="text-xs text-slate-300">IPL data exploration analyzing team performance, scoring trends, and match statistics.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#0B0F19] border border-white/10 space-y-1">
                <div className="flex justify-between font-bold text-white">
                  <span>Krishishayog</span>
                  <span className="text-[11px] font-mono text-emerald-300">AgriTech Digital Solution</span>
                </div>
                <p className="text-xs text-slate-300">Technology-focused project addressing practical agricultural challenges through digital solutions.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
