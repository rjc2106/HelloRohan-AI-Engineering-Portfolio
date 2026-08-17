import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ArrowRight, Play, CheckCircle2, Briefcase, Code } from 'lucide-react';
import { PROJECTS, EXPERIENCES } from '../data';
import GitHubContributions from './GitHubContributions';

interface ProjectsProps {
  onNavigate: (hash: string) => void;
}

export default function Projects({ onNavigate }: ProjectsProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const filterTags = ['All', 'AI & LLM', 'Frontend', 'Backend', 'Security'];

  const filteredProjects = selectedTag === 'All'
    ? PROJECTS
    : PROJECTS.filter(project => project.tags?.includes(selectedTag));

  const handleDemoClick = (url?: string) => {
    if (url && url.startsWith('http')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (url) {
      onNavigate(url);
    } else {
      onNavigate('#/sandbox');
    }
  };

  return (
    <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto selection:bg-white selection:text-black">
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-4xl sm:text-6xl font-sans font-bold tracking-tighter text-white mb-4">
          Work & <span className="text-neutral-500">Projects.</span>
        </h2>
        <p className="text-base sm:text-lg text-neutral-400 max-w-2xl font-sans tracking-tight">
          Professional industry experience, production-grade systems in pipeline validation, zero-trust security gateways, and open source engineering.
        </p>
      </div>

      {/* 1. Professional Experience Section (Queue First) */}
      <div className="mb-24">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center space-x-3 font-sans tracking-tight">
            <Briefcase className="w-6 h-6 text-neutral-500" />
            <span>Professional Experience</span>
          </h3>
          <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Career History</span>
        </div>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#0a0a0a] border border-white/5 hover:border-white/10 rounded-[2rem] p-8 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4 pb-4 border-b border-white/5">
                <div>
                  <div className="flex items-center gap-3">
                    <h4 className="text-2xl font-bold text-white font-sans tracking-tight">{exp.company}</h4>
                    <span className="text-xs font-mono bg-white/5 text-neutral-400 px-3 py-1 rounded-full border border-white/5">
                      {exp.location}
                    </span>
                  </div>
                  <p className="text-sm font-sans font-medium text-neutral-300 mt-1">
                    {exp.role}
                  </p>
                </div>
                <div className="text-xs font-mono text-neutral-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 self-start">
                  {exp.period}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {exp.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start text-sm text-neutral-400 font-sans leading-relaxed">
                    <span className="text-white/40 mr-3 mt-1 flex-shrink-0">&bull;</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.techStack.map(tech => (
                  <span key={tech} className="text-[11px] font-mono bg-white/5 border border-white/5 text-neutral-300 px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2. Featured Projects Section (Queue Middle) */}
      <div className="mb-24">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center space-x-3 font-sans tracking-tight">
            <Code className="w-6 h-6 text-neutral-500" />
            <span>Featured Projects</span>
          </h3>

          {/* Dynamic Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {filterTags.map((tag) => {
              const isActive = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`relative px-4 py-1.5 font-sans text-xs font-medium rounded-full transition-all flex items-center space-x-2 border ${
                    isActive 
                      ? 'border-white/20 text-white bg-white/10' 
                      : 'border-white/5 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Symmetrical Grid */}
        <motion.div 
          layout="position"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative bg-[#0a0a0a] border border-white/5 hover:border-white/10 rounded-[2rem] p-8 flex flex-col justify-between transition-all duration-500 overflow-hidden"
                >
                  {/* Subtle Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div>
                    <div className="flex items-center text-xs font-mono text-neutral-500 mb-6 uppercase tracking-widest">
                      <span className="text-white/40 w-12 text-left shrink-0">{project.number}</span>
                      <span className="text-center truncate flex-1">{project.category}</span>
                      <span className="w-12 text-right shrink-0">{project.year}</span>
                    </div>

                    <div className="flex items-start justify-between mb-4 gap-4">
                      <h3 className="text-2xl sm:text-3xl font-sans font-semibold tracking-tight text-white group-hover:text-neutral-300 transition-colors">
                        {project.title}
                      </h3>
                      <button
                        onClick={() => handleDemoClick(project.demoUrl)}
                        className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all transform group-hover:scale-105 flex items-center gap-1.5 text-xs font-mono shrink-0"
                        title={project.demoUrl?.includes('github.com') ? "View GitHub Repository" : project.demoUrl?.startsWith('http') ? "Visit Live Site" : "Run Live Demo / Sandbox"}
                      >
                        <span>{project.demoUrl?.includes('github.com') ? "Repo Link" : project.demoUrl?.startsWith('http') ? "Live Demo" : "Demo"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm text-neutral-400 mb-8 font-sans leading-relaxed tracking-tight">
                      {project.description}
                    </p>
                    
                    <div className="space-y-3 mb-8 relative z-10">
                      {project.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start text-sm text-neutral-300 leading-relaxed font-sans">
                          <span className="text-white/40 mr-3 mt-1 flex-shrink-0">&bull;</span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 border-t border-white/5 pt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map(tech => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono bg-white/5 border border-white/5 text-neutral-300 px-3 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => handleDemoClick(project.demoUrl)}
                      className="text-xs font-sans font-medium text-white hover:text-neutral-300 flex items-center gap-1.5 transition-colors"
                    >
                      <span>{project.demoUrl?.includes('github.com') ? "View Repository" : project.demoUrl?.startsWith('http') ? "View Application" : "Try in Sandbox"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 3. Open Source Contribution Section (Queue End) */}
      <GitHubContributions />
    </section>
  );
}
