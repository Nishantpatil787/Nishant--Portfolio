import React, { useState } from 'react';
import { Code2, Brain, Globe, Database, Wrench, Layers } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const skillCategories = [
    {
      id: 'programming',
      title: 'Programming',
      icon: Code2,
      color: 'text-purple-400',
      badgeBg: 'bg-purple-500/10 border-purple-500/30',
      skills: [
        { name: 'Python', desc: 'Core language for AI/ML algorithms, data pipelines & web backends', level: 'Advanced' },
        { name: 'C', desc: 'Basics of C, procedural logic & programming fundamentals', level: 'Core' },
        { name: 'SQL', desc: 'Relational database queries, data manipulation & schema design', level: 'Proficient' },
      ],
    },
    {
      id: 'aiml',
      title: 'AI / ML & Data',
      icon: Brain,
      color: 'text-cyan-400',
      badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
      skills: [
        { name: 'Machine Learning', desc: 'Predictive modeling, Random Forest algorithms & model evaluation', level: 'Specialization' },
        { name: 'Pandas', desc: 'DataFrame wrangling, dataset cleaning & statistical grouping', level: 'Advanced' },
        { name: 'Matplotlib', desc: 'Exploratory data visual plots & statistical chart generation', level: 'Proficient' },
        { name: 'Seaborn', desc: 'Statistical distribution graphics & correlation heatmaps', level: 'Proficient' },
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      icon: Globe,
      color: 'text-indigo-400',
      badgeBg: 'bg-indigo-500/10 border-indigo-500/30',
      skills: [
        { name: 'HTML', desc: 'Semantic layout structure, accessibility & web standards', level: 'Proficient' },
        { name: 'CSS', desc: 'Responsive styling, flexbox/grid layouts & glassmorphism', level: 'Proficient' },
        { name: 'Flask', desc: 'Micro web framework for seating automation & backend APIs', level: 'Advanced' },
        { name: 'Django', desc: 'Full-stack web application framework, ORM & OTP authentication', level: 'Proficient' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      icon: Database,
      color: 'text-amber-400',
      badgeBg: 'bg-amber-500/10 border-amber-500/30',
      skills: [
        { name: 'MongoDB', desc: 'NoSQL document database, JSON collections & flexible schema storage', level: 'Proficient' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      icon: Wrench,
      color: 'text-emerald-400',
      badgeBg: 'bg-emerald-500/10 border-emerald-500/30',
      skills: [
        { name: 'Git', desc: 'Distributed version control & commit management', level: 'Proficient' },
        { name: 'GitHub', desc: 'Code repository hosting, project collaboration & open-source', level: 'Proficient' },
        { name: 'VS Code', desc: 'Primary IDE for Python, Django, Flask & web development', level: 'Primary IDE' },
      ],
    },
  ];

  const filteredCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative bg-grid-pattern">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Core <span className="gradient-accent-text">Skills & Technologies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Organized into professional categories spanning programming languages, AI/ML tools, web frameworks, and databases.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-200 ${
              activeCategory === 'all'
                ? 'bg-purple-600 text-white border-purple-400 shadow-md shadow-purple-600/20'
                : 'bg-[#131B2E]/70 text-slate-400 border-white/10 hover:text-slate-200 hover:border-white/20'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-purple-600 text-white border-purple-400 shadow-md shadow-purple-600/20'
                    : 'bg-[#131B2E]/70 text-slate-400 border-white/10 hover:text-slate-200 hover:border-white/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCategories.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <div
                key={category.id}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 relative overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${category.badgeBg} ${category.color}`}>
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-slate-400 px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                    {category.skills.length} Items
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-xl bg-[#131B2E]/80 border border-white/10 hover:border-purple-500/40 hover:bg-[#1A243D] transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-white text-sm group-hover:text-purple-300 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-light">
                        {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
