import React from 'react';
import { Briefcase, Award, CheckCircle2, Star } from 'lucide-react';

export default function Experience() {
  const roles = [
    {
      title: 'Campus Mantri',
      organization: 'GeeksforGeeks (GFG)',
      type: 'Campus Leadership',
      color: 'text-emerald-400',
      badgeBg: 'bg-emerald-500/10 border-emerald-500/30',
      details: [
        'Served as Campus Mantri (student representative) for GeeksforGeeks at the college campus.',
        'Engaged with the student community to encourage participation in technical learning activities.',
        'Helped promote coding practice, learning resources, and skill-development opportunities among peers.',
      ],
      tags: ['GeeksforGeeks', 'Campus Leadership', 'Community Advocacy', 'Coding Resources'],
    },
    {
      title: 'Campus Ambassador',
      organization: 'Techfest, IIT Bombay',
      type: 'Institutional Representative',
      color: 'text-cyan-400',
      badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
      details: [
        'Represented Techfest, IIT Bombay on campus as a Campus Ambassador.',
        'Promoted Techfest activities, competitions, and opportunities among students.',
        'Acted as a point of contact between the college and the Techfest organizing team.',
      ],
      tags: ['Techfest', 'IIT Bombay', 'Public Relations', 'Tech Festival Advocacy'],
    },
    {
      title: 'Core Member',
      organization: 'CODASTRA Programming Club',
      institution: 'R. C. Patel College of Engineering and Polytechnic',
      type: 'Technical Club Leadership',
      color: 'text-indigo-400',
      badgeBg: 'bg-indigo-500/10 border-indigo-500/30',
      details: [
        'Active core member of the college\'s CODASTRA Programming Club.',
        'Collaborated with fellow members on programming and technical community initiatives.',
        'Supported coding-related activities and contributed to a collaborative learning environment.',
      ],
      tags: ['CODASTRA', 'Programming Club', 'Peer Collaboration', 'Technical Initiatives'],
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-[#0B0F19]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>Campus Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Roles & <span className="gradient-accent-text">Positions of Responsibility</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Leadership and ambassadorial roles driving technical advocacy and developer community growth.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roles.map((role, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col justify-between group hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className={`inline-block text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border ${role.badgeBg} ${role.color} mb-2`}>
                      {role.type}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                      {role.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-300 flex items-center gap-2 mt-1">
                      <Briefcase className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>{role.organization}</span>
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                    <Star className={`w-5 h-5 ${role.color}`} />
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  {role.details.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap gap-1.5">
                {role.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-mono text-slate-400 bg-[#131B2E] border border-white/10 px-2 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
