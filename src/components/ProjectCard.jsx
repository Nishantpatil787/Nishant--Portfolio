import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, BookOpen, ArrowUpRight, Activity } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectCard({ project }) {
  return (
    <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-950/30 transition-all duration-300">
      
      {/* Visual Screenshot Banner */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-black/60 group">
        <img
          src={project.image}
          alt={`${project.title} Screenshot`}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131B2E] via-transparent to-black/50 pointer-events-none" />

        {/* Category Pill & Status Badge */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/70 text-purple-300 border border-purple-500/30 backdrop-blur-md">
            {project.category}
          </span>

          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-md border ${project.statusBg} flex items-center gap-1`}>
            <Activity className="w-3 h-3" />
            <span>{project.status}</span>
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between bg-[#131B2E]/70">
        
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <Link
              to={`/projects/${project.id}`}
              className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label={`View case study for ${project.title}`}
            >
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack Badges */}
        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-purple-950/50 text-purple-300 border border-purple-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Dual Action Buttons: [View GitHub] and [Case Study] */}
        <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-2.5">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 text-xs font-semibold transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>View GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/5 text-slate-500 border border-white/10 text-[11px] font-mono">
              GitHub Unavailable
            </span>
          )}

          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-purple-600/20 border border-purple-400/30 transition-all duration-200"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Case Study</span>
          </Link>
        </div>

      </div>

    </div>
  );
}
