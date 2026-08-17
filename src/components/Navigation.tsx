import React, { useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { Theme } from '../App';

interface NavigationProps {
  currentHash: string;
  onNavigate: (hash: string) => void;
  onViewResume: () => void;
  theme?: Theme;
}

export default function Navigation({ currentHash, onNavigate, onViewResume }: NavigationProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', hash: '#/' },
    { label: 'Work', hash: '#/work' },
    { label: 'Archive', hash: '#/blog' },
    { label: 'About', hash: '#/about' },
    { label: 'Contact', hash: '#/contact' },
  ];

  const isActive = (hash: string) => {
    if (hash === '#/') return currentHash === '#/' || currentHash === '';
    return currentHash === hash;
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6 pointer-events-none">
      <header className="pointer-events-auto flex items-center justify-between bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full px-6 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] w-full max-w-4xl transition-all">
        {/* Logo */}
        <button 
          onClick={() => {
            onNavigate('#/');
            setIsMobileOpen(false);
          }}
          className="flex items-center font-sans font-semibold text-sm tracking-tight text-white hover:text-neutral-300 transition-colors"
        >
          rohan<span className="text-neutral-500">.dev</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.hash}
              onClick={() => onNavigate(item.hash)}
              className={`relative px-4 py-1.5 text-xs font-sans font-medium rounded-full transition-all duration-300 ${
                isActive(item.hash) 
                  ? 'text-black bg-white shadow-md' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="w-[1px] h-4 bg-white/20 mx-2" />

          <button 
            onClick={onViewResume}
            className="flex items-center space-x-1.5 px-4 py-1.5 text-xs font-sans font-medium text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all"
          >
            <span>Resume</span>
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center space-x-3">
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 pointer-events-auto bg-[#0a0a0a]/95 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 flex flex-col space-y-2 shadow-2xl"
          >
            {navItems.map((item) => (
              <button
                key={item.hash}
                onClick={() => {
                  onNavigate(item.hash);
                  setIsMobileOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-xl font-sans text-sm font-medium transition-all ${
                  isActive(item.hash) 
                    ? 'bg-white text-black' 
                    : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="h-[1px] w-full bg-white/10 my-2" />
            <button
              onClick={() => {
                onViewResume();
                setIsMobileOpen(false);
              }}
              className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-sans text-sm font-medium transition-all hover:bg-white/10"
            >
              <FileText className="w-4 h-4 text-neutral-400" />
              <span>View Resume</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
