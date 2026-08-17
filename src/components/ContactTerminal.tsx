import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ArrowRight, CheckCircle, AlertCircle, FileText, Globe, MapPin, Linkedin, Github, Twitter, Download, Loader2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { generateDocxResume } from '../utils/docxGenerator';

interface ContactTerminalProps {
  onViewResume: () => void;
}

export default function ContactTerminal({ onViewResume }: ContactTerminalProps) {
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Remote Role / Collaboration');
  const [message, setMessage] = useState('');
  const [sendingState, setSendingState] = useState<'idle' | 'sending' | 'completed' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [downloadingDocx, setDownloadingDocx] = useState(false);

  const handleDownloadDocx = async () => {
    try {
      setDownloadingDocx(true);
      const blob = await generateDocxResume();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Rohan_Chakraborty_Resume.docx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to generate DOCX resume:', err);
    } finally {
      setDownloadingDocx(false);
    }
  };

  const subjects = [
    "Remote Role / Collaboration",
    "AI Systems & LLM Engineering",
    "Backend & Cloud Infrastructure",
    "Testing & Evaluation",
    "Other Request"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSendingState('sending');
    
    setTimeout(() => {
      setSendingState('completed');
    }, 1500);
  };

  const handleReset = () => {
    setEmail('');
    setMessage('');
    setSendingState('idle');
  };

  return (
    <section className="relative z-10 py-32 px-6 max-w-7xl mx-auto selection:bg-white selection:text-black">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Context Column */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <h2 className="text-4xl sm:text-6xl font-sans font-bold tracking-tighter text-white mb-4">
              Get in <span className="text-neutral-500">Touch.</span>
            </h2>
            <p className="text-base text-neutral-400 max-w-md font-sans tracking-tight mb-8">
              Available for hybrid or remote full-time engineering roles, AI benchmarking, and high-throughput async backend projects.
            </p>

            <div className="space-y-4 mb-10">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center space-x-3 text-neutral-400 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-sans font-medium text-sm">{PERSONAL_INFO.email}</span>
              </a>

              <div className="flex items-center space-x-3 text-neutral-400 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="font-sans font-medium text-sm">{PERSONAL_INFO.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-8">
              <a 
                href={`https://${PERSONAL_INFO.linkedin}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white border border-white/5 transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href={`https://${PERSONAL_INFO.github}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white border border-white/5 transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href={`https://${PERSONAL_INFO.twitter}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white border border-white/5 transition-all"
                title="X / Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="hidden lg:block space-y-3">
            <button
              onClick={onViewResume}
              className="group flex items-center justify-between w-full p-6 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-all text-left"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-sans font-semibold text-white">Interactive Resume Console</div>
                  <div className="text-xs text-neutral-500 font-sans mt-0.5">View web layout & print PDF version</div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>

            <button
              onClick={handleDownloadDocx}
              disabled={downloadingDocx}
              className="group flex items-center justify-between w-full p-5 rounded-3xl bg-blue-950/20 border border-blue-500/20 hover:border-blue-500/40 transition-all text-left disabled:opacity-50"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                  {downloadingDocx ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                </div>
                <div>
                  <div className="font-sans font-semibold text-blue-200 text-sm">Download ATS DOCX Resume</div>
                  <div className="text-xs text-neutral-400 font-sans mt-0.5">Exact live data formatted for ATS parsers</div>
                </div>
              </div>
              <Download className="w-4 h-4 text-blue-400 group-hover:translate-y-0.5 transition-all" />
            </button>
          </div>
        </div>

        {/* Minimal Form Column */}
        <div className="lg:col-span-6">
          <div className="bg-[#0a0a0a] border border-white/5 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              {sendingState === 'idle' || sendingState === 'error' ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {sendingState === 'error' && (
                    <div className="flex items-center space-x-2 text-red-400 bg-red-950/20 p-4 rounded-2xl border border-red-900/30 text-sm font-sans">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-xs font-sans font-medium text-neutral-500 uppercase tracking-widest ml-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-white/20 rounded-2xl px-5 py-4 text-white font-sans text-sm placeholder-neutral-600 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-sans font-medium text-neutral-500 uppercase tracking-widest ml-1">Inquiry Type</label>
                    <div className="relative">
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-white/20 rounded-2xl px-5 py-4 text-white font-sans text-sm appearance-none focus:outline-none transition-all cursor-pointer"
                      >
                        {subjects.map(sub => (
                          <option key={sub} value={sub} className="bg-neutral-900 text-white">{sub}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-neutral-500">
                        <ChevronDownIcon />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-sans font-medium text-neutral-500 uppercase tracking-widest ml-1">Message</label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your team or project..."
                      className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-white/20 rounded-2xl px-5 py-4 text-white font-sans text-sm placeholder-neutral-600 focus:outline-none transition-all resize-none h-40 leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 bg-white text-black hover:bg-neutral-200 rounded-2xl px-5 py-4 font-sans font-medium text-sm transition-all"
                  >
                    <span>Send Message</span>
                  </button>
                </motion.form>
              ) : sendingState === 'sending' ? (
                <motion.div 
                  key="sending"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full min-h-[400px] space-y-6"
                >
                  <div className="w-12 h-12 border-2 border-neutral-800 border-t-white rounded-full animate-spin" />
                  <div className="text-neutral-400 font-sans text-sm font-medium tracking-wide animate-pulse">
                    Routing securely...
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center h-full min-h-[400px] space-y-6"
                >
                  <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold font-sans text-white tracking-tight">Message Received</h4>
                    <p className="text-sm text-neutral-400 max-w-sm mx-auto font-sans">
                      Thank you for reaching out. I'll review your inquiry and get back to you shortly.
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-8 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-full text-sm font-sans font-medium transition-all"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
