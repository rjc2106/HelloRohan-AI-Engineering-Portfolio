import React, { useState, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Brain, Layers, Cpu, Code, ArrowUp } from 'lucide-react';
import BackgroundGrid from './components/BackgroundGrid';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import InteractiveShowcase from './components/InteractiveShowcase';
import AboutAndSkills from './components/AboutAndSkills';
import ContactTerminal from './components/ContactTerminal';
import ResumeConsole from './components/ResumeConsole';
import Blog from './components/Blog';

export type Theme = 'lime' | 'cyan';

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Dynamic SEO Title & Meta Description update
  useLayoutEffect(() => {
    let title = 'Rohan Chakraborty | AI Systems & Full-Stack Engineer';
    let description = "Rohan Chakraborty's portfolio as an AI Systems & Full-Stack Engineer. Discover production-grade LLM pipelines, autonomous agents, and interactive sandbox environments.";

    switch (currentHash) {
      case '#/':
      case '#':
      case '':
        title = 'Rohan Chakraborty | AI Systems & Full-Stack Engineer';
        description = "Rohan Chakraborty's portfolio as an AI Systems & Full-Stack Engineer. Discover production-grade LLM pipelines, autonomous agents, and interactive sandbox environments.";
        break;
      case '#/work':
        title = 'Projects | Rohan Chakraborty';
        description = 'Explore production-grade LLM validation networks, context-aware music recommendation engines, multi-agent frameworks, and high-performance developer utilities designed by Rohan Chakraborty.';
        break;
      case '#/blog':
        title = 'Research Blog | Rohan Chakraborty';
        description = 'Read deep-dive technical research articles covering modern LLMs, advanced deep learning, tokenization speedup, core mathematical vector DBs, and modern cybersecurity concerns.';
        break;
      case '#/sandbox':
        title = 'AI Sandbox Playground | Rohan Chakraborty';
        description = 'Interact with live AI Orchestration systems, test direct cyclic validation graphs, evaluate multi-modal RAG engines, and explore modern engineering mock environments.';
        break;
      case '#/about':
        title = 'About Me & Skills | Rohan Chakraborty';
        description = "Read about Rohan Chakraborty's technical background, core skills (Python, TypeScript, LangChain, PyTorch), Github contributions, education, and career path.";
        break;
      case '#/contact':
        title = 'Secure Terminal Contact | Rohan Chakraborty';
        description = 'Get in touch with Rohan Chakraborty through an interactive secure sandboxed terminal interface to discuss enterprise solutions, systems engineering, or collaborations.';
        break;
      default:
        title = '404 - Not Found | Rohan Chakraborty';
        description = 'The requested page could not be found. Return to the main portfolio of Rohan Chakraborty, AI Systems and Full-Stack Engineer.';
        break;
    }

    document.title = title;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);
  }, [currentHash]);

  // Sync hash state with window location hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      setCurrentHash(hash);
      // Instant scroll to top on major route change to prevent layout shift jumping
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Listen to scroll to display scroll-to-top button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Simulated high-performance port boots sequence for supreme developer vibe
  useEffect(() => {
    const interval = setInterval(() => {
      setBootProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsBooting(false), 200);
          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 10;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Navigation handler
  const handleNavigate = (hash: string) => {
    window.location.hash = hash;
    setCurrentHash(hash);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTheme: Theme = currentHash === '#/blog' ? 'cyan' : 'lime';

  // Route switcher view renderer
  const renderView = () => {
    switch (currentHash) {
      case '#/':
      case '#':
      case '':
        return (
          <motion.div key={currentHash}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Hero onNavigate={handleNavigate} onViewResume={() => setIsResumeOpen(true)} />
          </motion.div>
        );
      case '#/work':
        return (
          <motion.div key={currentHash}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Projects onNavigate={handleNavigate} />
          </motion.div>
        );
      case '#/blog':
        return (
          <motion.div key={currentHash}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Blog />
          </motion.div>
        );
      case '#/sandbox':
        return (
          <motion.div key={currentHash}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <InteractiveShowcase />
          </motion.div>
        );
      case '#/about':
        return (
          <motion.div key={currentHash}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AboutAndSkills onNavigate={handleNavigate} onViewResume={() => setIsResumeOpen(true)} />
          </motion.div>
        );
      case '#/contact':
        return (
          <motion.div key={currentHash}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ContactTerminal onViewResume={() => setIsResumeOpen(true)} />
          </motion.div>
        );
      default:
        return (
          <div className="relative z-10 py-24 text-center max-w-md mx-auto font-mono text-xs text-neutral-400 space-y-4">
            <h2 className="text-white text-lg font-bold">404 - ROUTE NOT FOUND</h2>
            <p>The client router could not resolve directory target: {currentHash}</p>
            <button
              onClick={() => handleNavigate('#/')}
              className="px-4 py-2 bg-lime-400 text-black font-bold uppercase rounded hover:bg-lime-300"
            >
              Return Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className={`relative min-h-screen text-neutral-200 overflow-x-hidden ${currentTheme === 'cyan' ? 'selection:bg-cyan-400' : 'selection:bg-[#a3e635]'} selection:text-black`}>
      <BackgroundGrid theme={currentTheme} />

      {/* Booting Loader Layer */}
      <AnimatePresence>
        {isBooting && (
          <motion.div 
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#030303] z-50 flex flex-col items-center justify-center"
          >
            <div className="w-48 h-[1px] bg-white/10 overflow-hidden rounded-full">
              <motion.div 
                className="bg-white h-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(bootProgress, 100)}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Portfolio Content Layout */}
      {!isBooting && (
        <div className="flex flex-col min-h-[100svh] relative z-10">
          <Navigation currentHash={currentHash} onNavigate={handleNavigate} onViewResume={() => setIsResumeOpen(true)} theme={currentTheme} />
          
          <main className="flex-1 min-h-[100svh] pb-16">
            <AnimatePresence mode="wait">
              {renderView()}
            </AnimatePresence>
          </main>

          {/* CV / Resume Interactive Engine Modal */}
          <ResumeConsole isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

          {/* Footer Card */}
          <footer className="border-t border-neutral-900 bg-neutral-950/40 py-8 px-4 sm:px-8 md:px-16 text-center font-mono text-[10px] text-neutral-500 relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                © {new Date().getFullYear()} Rohan Chakraborty. All rights reserved.
              </div>
              <div className="flex items-center space-x-4">
                <span>Designed & Built with React + Vite + Tailwind CSS</span>
                <span className="text-neutral-800">•</span>
                <span>Latency optimized</span>
              </div>
            </div>
          </footer>

          {/* Scroll to Top floating Button */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToTop}
                className={`fixed bottom-6 right-6 z-40 p-2.5 rounded bg-neutral-900/90 border border-neutral-800 text-neutral-400 ${currentTheme === 'cyan' ? 'hover:text-cyan-400 hover:border-cyan-500/30' : 'hover:text-[#a3e635] hover:border-lime-500/30'} shadow-2xl backdrop-blur transition-all`}
                aria-label="Scroll to top"
                id="scroll-to-top-btn"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
