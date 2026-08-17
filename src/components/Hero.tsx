import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, FileText } from 'lucide-react';
import { PythonLogo, TypeScriptLogo, ReactLogo, DockerLogo, SQLLogo, GitLogo, LinuxLogo } from './TechLogos';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onNavigate: (hash: string) => void;
  onViewResume: () => void;
}

export default function Hero({ onNavigate, onViewResume }: HeroProps) {
  const stackWithLogos = [
    { name: "Python", logo: PythonLogo, color: "text-neutral-400 group-hover:text-white" },
    { name: "TypeScript", logo: TypeScriptLogo, color: "text-neutral-400 group-hover:text-white" },
    { name: "React / Next.js", logo: ReactLogo, color: "text-neutral-400 group-hover:text-white" },
    { name: "Docker & AWS", logo: DockerLogo, color: "text-neutral-400 group-hover:text-white" },
    { name: "PostgreSQL & SQL", logo: SQLLogo, color: "text-neutral-400 group-hover:text-white" },
    { name: "Git & CI/CD", logo: GitLogo, color: "text-neutral-400 group-hover:text-white" },
  ];

  return (
    <section className="relative z-10 pt-32 pb-20 flex flex-col justify-center items-center text-center min-h-[calc(100svh-80px)] px-6 max-w-7xl mx-auto selection:bg-white selection:text-black">
      {/* Precision Availability Badge */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center space-x-2.5 mb-10 text-[11px] sm:text-xs font-mono tracking-widest text-neutral-300 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 w-fit shadow-2xl"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
        <span className="uppercase text-neutral-400">Available for Hybrid/Remote Full-Time Roles &middot; Kolkata, India</span>
      </motion.div>

      {/* Hero Typography */}
      <div className="space-y-6 max-w-5xl flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-6xl sm:text-8xl md:text-[9rem] font-sans font-bold tracking-tighter text-white leading-[0.9] -ml-1"
        >
          Rohan<br />
          <span className="text-neutral-500">Chakraborty</span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="flex flex-col sm:flex-row sm:items-center justify-center gap-4 text-lg md:text-2xl font-sans tracking-tight text-neutral-300 max-w-3xl"
        >
          <p>
            AI & Full-Stack Software Engineer.
            <span className="text-neutral-500 ml-2">Specializing in LLM systems, multi-agent orchestration (LangGraph), and high-throughput async backends.</span>
          </p>
        </motion.div>
      </div>

      {/* Action Area */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-4 mt-12"
      >
        <button
          onClick={() => onNavigate('#/work')}
          className="group relative flex items-center justify-center space-x-2 bg-white text-black font-sans font-medium text-sm px-6 py-3.5 rounded-full overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="relative z-10 flex items-center gap-2">
            View Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-neutral-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </button>

        <button
          onClick={onViewResume}
          className="group flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-sans font-medium text-sm px-6 py-3.5 rounded-full transition-all hover:border-white/20"
        >
          <FileText className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
          <span>Interactive Resume</span>
        </button>
      </motion.div>

      {/* Tooling / Tech Stack Minimalist Rail */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-20 sm:mt-32 pt-8 flex flex-col items-center gap-6 border-t border-white/5"
      >
        <div className="flex items-center gap-2 text-neutral-500 font-mono text-[10px] uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Core Engineering Stack</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {stackWithLogos.map((item) => {
            const Logo = item.logo;
            return (
              <div 
                key={item.name} 
                className="group flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 px-4 py-2 rounded-full transition-all duration-300 cursor-default"
                title={item.name}
              >
                <Logo className={`w-4 h-4 ${item.color} transition-colors duration-300`} />
                <span className="font-sans font-medium text-xs text-neutral-400 group-hover:text-white transition-colors duration-300">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
