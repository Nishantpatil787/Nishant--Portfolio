import React from 'react';
import { Cpu, Database, Binary, Cog, Zap } from 'lucide-react';

export default function Capabilities() {
  const capabilities = [
    {
      title: 'Automated System Engineering',
      desc: 'Building rule-based and algorithmic software engines that eliminate manual workflows (e.g. SeatMatrix AI exam hall allocation).',
      icon: Cog,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
      tag: 'Automation',
    },
    {
      title: 'Data Science & Visual Analytics',
      desc: 'Cleaning, processing, and analyzing structured datasets with Python, Pandas, Matplotlib, and Seaborn to extract domain insights.',
      icon: Database,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      tag: 'Analytics',
    },
    {
      title: 'Machine Learning Workflow',
      desc: 'Developing predictive models and tabular machine learning scripts for pattern recognition and practical decision support.',
      icon: Binary,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
      tag: 'AI / ML',
    },
    {
      title: 'Web Application Backends',
      desc: 'Architecting clean Python backends with Flask and Django to serve computational logic via REST APIs and web interfaces.',
      icon: Cpu,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      tag: 'Backend',
    },
  ];

  return (
    <section id="capabilities" className="py-24 relative bg-[#0B0F19]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono">
            <Zap className="w-3.5 h-3.5" />
            <span>Engineering Scope</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            System <span className="gradient-accent-text">Capabilities Matrix</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Core functional competencies applied across intelligent systems, web backends, and data science projects.
          </p>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group flex items-start gap-5"
              >
                <div className={`p-3.5 rounded-xl ${cap.bg} ${cap.border} ${cap.color} shrink-0 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                      {cap.title}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      {cap.tag}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    {cap.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
