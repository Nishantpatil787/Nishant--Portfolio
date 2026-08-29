import React from 'react';
import { GraduationCap, MapPin, Brain, Code, BarChart3, Bot, Sparkles, Building2 } from 'lucide-react';

export default function About() {
  const interests = [
    {
      title: 'Artificial Intelligence',
      desc: 'Developing intelligent algorithms and automated decision-making engines.',
      icon: Brain,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
    },
    {
      title: 'Machine Learning',
      desc: 'Building predictive ML models using tabular datasets and Scikit-learn.',
      icon: Bot,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
    },
    {
      title: 'Data Analytics',
      desc: 'Extracting key statistical insights, trend visualisations, and exploratory analysis.',
      icon: BarChart3,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
    },
    {
      title: 'Software Development',
      desc: 'Architecting clean Python backends with Flask & Django and interactive frontends.',
      icon: Code,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#0B0F19]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic & Technical Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="gradient-accent-text">Nishant Patil</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            An engineering perspective on building intelligent software systems and practical technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Biography & Education Card */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
                <span>Engineering Philosophy</span>
              </h3>

              <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                <p className="border-l-2 border-purple-500 pl-4 py-1 text-slate-200 font-medium italic bg-purple-500/5 rounded-r-lg">
                  "I build practical systems using code, data, and intelligent algorithms."
                </p>
                <p>
                  As an enthusiastic B.Tech student specializing in Artificial Intelligence and Machine Learning (AIML) at R.C. Patel College of Engineering and Polytechnic, Shirpur, I am passionate about transforming theoretical concepts into functional software applications.
                </p>
                <p>
                  My core focus spans data processing, predictive modeling, web backend architecture, and workflow automation. I strive to build real-world systems—ranging from automated seating algorithms to agricultural platforms and analytical sports dashboards.
                </p>
              </div>

              {/* Education Sub-card */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-start gap-4 p-4 sm:p-5 rounded-xl bg-[#131B2E] border border-white/10">
                  <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-purple-400 font-semibold uppercase">Degree & CGPA</span>
                      <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                        CGPA: 7.75
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-white">B.Tech CSE (AI/ML)</h4>
                    <p className="text-sm text-slate-300 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>R.C. Patel College of Engineering and Polytechnic, Shirpur</span>
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Nandurbar, Maharashtra, India</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: 4 Interest Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-white px-1 flex items-center justify-between">
              <span>Primary Technical Focus</span>
              <span className="text-xs font-mono text-slate-500">4 Pillars</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {interests.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="glass-card p-5 sm:p-6 rounded-xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${item.bg} ${item.border} ${item.color} group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
