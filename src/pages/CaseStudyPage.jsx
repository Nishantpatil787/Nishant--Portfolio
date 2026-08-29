import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, ExternalLink, CheckCircle2, AlertTriangle, Lightbulb, 
  Sparkles, Layers, Cpu, Maximize2, X, ChevronRight, Workflow, ArrowDown, Activity
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import { GithubIcon } from '../components/SocialIcons';

export default function CaseStudyPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const project = projectsData.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0B0F19] text-white flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-rose-400">Case Study Not Found</h2>
          <p className="text-slate-400 text-sm">The project case study you requested does not exist.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  const { caseStudy } = project;

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 pt-28 pb-24 relative bg-grid-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Top Back Navigation Bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#131B2E] border border-white/10 text-slate-300 hover:text-white hover:border-purple-500/40 text-xs font-semibold transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-500 shadow-md shadow-purple-600/20 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View GitHub Repo</span>
              </a>
            )}
          </div>
        </div>

        {/* PROMINENT PROJECT STATUS ALERT BANNER */}
        <div className={`p-4 rounded-xl border ${project.statusBg} flex items-center justify-between gap-4 backdrop-blur-md`}>
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 shrink-0" />
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider block leading-tight">
                Project Status Indicator
              </span>
              <h3 className="text-base font-extrabold tracking-wide pt-0.5">
                Project Status: {project.status}
              </h3>
            </div>
          </div>

          <span className="text-[11px] font-mono opacity-80 hidden sm:inline-block">
            Official System Registry
          </span>
        </div>

        {/* 1. Title & Header Intro */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <span>Case Study</span>
            <span>•</span>
            <span>{project.category}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="text-xl text-purple-300 font-light max-w-3xl">
            {project.tagline}
          </p>

          <p className="text-slate-300 text-base leading-relaxed font-light">
            {project.shortDescription}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech, i) => (
              <span key={i} className="text-xs font-mono px-3 py-1 rounded-md bg-[#131B2E] border border-white/10 text-purple-300">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 2. Original Project Screenshot Banner */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/60 shadow-2xl group">
          <img
            src={project.image}
            alt={`${project.title} Architecture Screenshot`}
            className="w-full h-auto max-h-[550px] object-cover object-top"
          />
          <button
            onClick={() => setLightboxOpen(true)}
            className="absolute bottom-4 right-4 p-3 rounded-xl bg-black/70 border border-white/20 text-white hover:bg-purple-600 transition-all backdrop-blur-md flex items-center gap-2 text-xs font-semibold"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Expand Screenshot</span>
          </button>
        </div>

        {/* 3. Problem Statement & Objective Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-rose-400 font-bold text-base">
              <AlertTriangle className="w-5 h-5" />
              <span>Problem Statement</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              {caseStudy.problemStatement}
            </p>
          </div>

          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-base">
              <Lightbulb className="w-5 h-5" />
              <span>Objective</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              {caseStudy.objective}
            </p>
          </div>
        </div>

        {/* 4. Proposed Solution */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <span>Proposed Solution</span>
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            {caseStudy.proposedSolution}
          </p>
        </div>

        {/* 5. Technologies Used Breakdown */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-400" />
            <span>Technologies Used</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {caseStudy.technologiesUsed.map((tech, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#131B2E] border border-white/10 space-y-1">
                <span className="font-bold text-purple-300 text-sm font-mono block">{tech.name}</span>
                <p className="text-xs text-slate-400 font-light">{tech.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. System Architecture */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            <span>System Architecture</span>
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed font-light">
            {caseStudy.systemArchitecture}
          </p>
        </div>

        {/* 7. VISUAL WORKFLOW DIAGRAM */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <Workflow className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold text-white">Visual Project Workflow</h3>
            </div>
            <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
              5-Stage Execution Flow
            </span>
          </div>

          {/* Connected Flow Diagram Cards */}
          <div className="space-y-4">
            {caseStudy.workflow.map((item, idx) => (
              <React.Fragment key={idx}>
                <div className="p-5 rounded-xl bg-[#131B2E] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:border-purple-500/30 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-300 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                    0{item.step}
                  </div>
                  <div className="space-y-1 flex-1">
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>

                {idx < caseStudy.workflow.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className="w-5 h-5 text-purple-500/60 animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 8. Step-by-Step Process */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Step-by-Step Implementation Process</h3>
          <div className="space-y-3">
            {caseStudy.stepByStepProcess.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-[#131B2E]/60 border border-white/10 text-sm text-slate-300 font-light">
                <span className="w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-mono shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 9. Key Features Checklist */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Key System Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {caseStudy.keyFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#131B2E] border border-white/10 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 10. Technical Challenges & Implementation Solutions */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Engineering Challenges & Solutions</h3>
          <div className="space-y-4">
            {caseStudy.challenges.map((item, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
                <div className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider">
                  Challenge #{idx + 1}
                </div>
                <p className="text-sm font-semibold text-white">{item.challenge}</p>
                <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/20 text-xs text-slate-300 space-y-1">
                  <span className="font-mono text-purple-300 font-bold block uppercase">Resolution / Implementation</span>
                  <p>{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 11. Quantifiable Results & Outcomes */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4">
          <h3 className="text-xl font-bold text-white text-emerald-400">Results & Impact</h3>
          <div className="space-y-2.5">
            {caseStudy.results.map((res, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-200 font-light">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{res}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 12. Future Improvements Roadmap */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Future Improvements Roadmap</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {caseStudy.futureImprovements.map((imp, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#131B2E] border border-white/10 text-xs text-slate-300 space-y-2">
                <span className="text-[10px] font-mono text-purple-400 font-bold">Phase 0{idx + 1}</span>
                <p>{imp}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#131B2E] border border-white/10 text-slate-200 hover:text-white text-xs font-semibold transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <span>Back to Projects Overview</span>
          </button>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold shadow-lg shadow-purple-600/30 hover:from-purple-500 hover:to-indigo-500 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Open Actual GitHub Repository</span>
            </a>
          )}
        </div>

      </div>

      {/* Screenshot Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative max-w-6xl w-full max-h-[95vh] flex flex-col items-center">
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 p-3 rounded-xl bg-black/70 border border-white/20 text-white hover:bg-rose-600 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={project.image}
              alt={`${project.title} Full View`}
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl border border-white/10"
            />
          </div>
        </div>
      )}

    </div>
  );
}
