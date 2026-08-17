import React, { useState } from 'react';
import { BookOpen, BookMarked, Code2, ShieldAlert, Cpu, Network, ArrowRight, Brain, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RESEARCH_PAPERS } from '../data/papers';

export default function Blog() {
  const [activeArticle, setActiveArticle] = useState<string | null>(null);

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-24 selection:bg-white selection:text-black">
      <div className="mb-16 border-b border-white/10 pb-12 flex flex-col items-center text-center gap-6">
        <div>
          <h1 className="text-4xl sm:text-6xl font-bold font-sans tracking-tighter text-white flex items-center justify-center gap-4 mb-4">
            Research <span className="text-neutral-500">&</span> Publications
          </h1>
          <p className="text-neutral-400 font-sans text-base max-w-2xl mx-auto leading-relaxed tracking-tight">
            A collection of high-density technical articles, deep literature reviews, and rigorous mathematical teardowns of modern systems engineering and artificial intelligence.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {RESEARCH_PAPERS.map((paper, index) => {
          const isActive = activeArticle === paper.id;
          
          return (
          <motion.article 
            key={paper.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`relative rounded-3xl overflow-hidden transition-all duration-500 border ${
              isActive 
                ? 'bg-[#0a0a0a] border-white/20 shadow-[0_0_40px_-15px_rgba(255,255,255,0.1)]' 
                : 'bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]'
            }`}
          >
            <div 
              className="p-8 cursor-pointer flex flex-col md:flex-row md:items-start gap-6"
              onClick={() => setActiveArticle(isActive ? null : paper.id)}
            >
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-white">
                      {paper.title}
                    </h2>
                    {index < 2 && (
                      <span className="text-[10px] font-sans font-bold text-black bg-white px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                        LATEST
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-neutral-500 whitespace-nowrap bg-white/5 px-3 py-1 rounded-full border border-white/5">
                    {paper.date}
                  </span>
                </div>
                
                <h3 className="text-sm font-sans text-neutral-400 mb-4 font-medium">
                  {paper.subtitle}
                </h3>
                
                <p className="text-sm text-neutral-500 leading-relaxed mb-6 font-sans">
                  {paper.summary}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {paper.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-medium tracking-wide font-sans px-3 py-1.5 bg-white/5 text-neutral-400 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex-shrink-0 self-center hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-white/40">
                <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'rotate-180 text-white' : ''}`} />
              </div>
            </div>

            {/* Expandable Content Area */}
            <AnimatePresence>
              {isActive && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="px-8 pb-8 pt-4 border-t border-white/10"
                >
                  <div className="prose prose-invert max-w-none font-sans text-sm text-neutral-300 leading-loose">
                    {paper.content.split('\n\n').map((paragraph, i) => {
                      if (paragraph.startsWith('**') && paragraph.includes('**', 2)) {
                        const boldEnd = paragraph.indexOf('**', 2);
                        const boldText = paragraph.substring(2, boldEnd);
                        const rest = paragraph.substring(boldEnd + 2);
                        return (
                          <p key={i} className="mb-6">
                            <strong className="text-white font-sans font-semibold block mb-2 text-base">{boldText}</strong>
                            {renderMath(rest)}
                          </p>
                        );
                      }
                      return (
                        <p key={i} className="mb-6 font-sans text-sm tracking-tight text-neutral-400 bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                          {renderMath(paragraph)}
                        </p>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        )})}
      </div>
      
      <div className="mt-20 text-center border-t border-white/10 pt-12">
         <p className="text-white font-sans text-sm font-medium tracking-wide mb-4">
           Full research papers are available on request.
         </p>
         <p className="text-neutral-500 font-sans text-xs tracking-wide">
           End of Research Archive // More publications to be indexed shortly.
         </p>
      </div>
    </div>
  );
}

// Minimalist math formatter
function renderMath(text: string) {
  const parts = text.split(/(\$\$.*?\$\$|\$.*?\$)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          return (
            <span key={index} className="block my-4 p-4 bg-white/5 text-neutral-300 font-mono text-xs overflow-x-auto rounded-xl border border-white/10">
              {part.replace(/\$\$/g, '').trim()}
            </span>
          );
        } else if (part.startsWith('$') && part.endsWith('$')) {
          return (
            <span key={index} className="text-neutral-300 font-mono text-xs px-1.5 py-0.5 bg-white/5 rounded mx-1 border border-white/5">
              {part.replace(/\$/g, '')}
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
