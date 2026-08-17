import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Printer, Copy, Check, X, Download, Loader2,
  Linkedin, Github, Twitter, Award, Briefcase, Code, Star, CheckCircle2, ShieldCheck
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES, EDUCATION, EXPERIENCES, CERTIFICATIONS } from '../data';
import { generateDocxResume } from '../utils/docxGenerator';

interface ResumeConsoleProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeConsole({ isOpen, onClose }: ResumeConsoleProps) {
  const [copied, setCopied] = useState(false);
  const [downloadingDocx, setDownloadingDocx] = useState(false);

  if (!isOpen) return null;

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

  const handleCopyText = () => {
    const textResume = `
ROHAN CHAKRABORTY
${PERSONAL_INFO.title}
${PERSONAL_INFO.location} | Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
LinkedIn: https://${PERSONAL_INFO.linkedin} | GitHub: https://${PERSONAL_INFO.github} | Portfolio: https://${PERSONAL_INFO.website} | X: https://${PERSONAL_INFO.twitter}

PROFESSIONAL SUMMARY
${PERSONAL_INFO.summary}

TECHNICAL SKILLS
${SKILL_CATEGORIES.map(cat => `${cat.title}: ${cat.skills.join(', ')}`).join('\n')}

PROFESSIONAL EXPERIENCE
${EXPERIENCES.map(exp => `
${exp.company} — ${exp.location}
${exp.role} (${exp.period})
Tech Stack: ${exp.techStack.join(', ')}
${exp.highlights.map(h => `• ${h}`).join('\n')}
`).join('\n')}

PROJECTS
${PROJECTS.map(proj => `
${proj.title} (${proj.category})
Link: ${proj.demoUrl}
${proj.highlights.map(h => `• ${h}`).join('\n')}
`).join('\n')}

EDUCATION
${EDUCATION.degree} — ${EDUCATION.period}
${EDUCATION.institution}

CERTIFICATIONS
${CERTIFICATIONS.map(c => `• ${c.title} — ${c.issuer}${c.issueDate ? ` (${c.issueDate})` : ''}${c.credentialId ? ` [ID: ${c.credentialId}]` : ''}${c.credentialUrl ? ` | Link: ${c.credentialUrl}` : ''}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(textResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    try {
      const printContent = document.getElementById('printable-cv-content');
      if (!printContent) {
        window.print();
        return;
      }

      // Try opening dedicated printable pop-up window first (ideal for iframe environment)
      const printWin = window.open('', '_blank', 'width=900,height=900');
      if (printWin) {
        printWin.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>${PERSONAL_INFO.name} - Resume</title>
              <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
                * { box-sizing: border-box; }
                body {
                  font-family: 'Inter', system-ui, -apple-system, sans-serif;
                  color: #111111;
                  background: #ffffff;
                  padding: 40px;
                  margin: 0 auto;
                  max-width: 850px;
                  line-height: 1.5;
                  -webkit-print-color-adjust: exact;
                  print-color-adjust: exact;
                }
                a { color: #0055cc; text-decoration: underline; }
                h1 { font-size: 26px; font-weight: 800; margin: 0 0 4px 0; text-transform: uppercase; text-align: center; color: #000000; }
                .text-center { text-align: center; }
                .text-3xl, .text-4xl { font-size: 26px; font-weight: 800; text-transform: uppercase; }
                .text-xs, .text-sm { font-size: 12px; color: #374151; }
                .font-mono { font-family: monospace; }
                .font-bold { font-weight: 700; }
                .border-b { border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-bottom: 12px; }
                .uppercase { text-transform: uppercase; }
                .tracking-widest { letter-spacing: 0.05em; }
                .space-y-8 > * + * { margin-top: 24px; }
                .space-y-6 > * + * { margin-top: 18px; }
                .space-y-5 > * + * { margin-top: 16px; }
                .space-y-2 > * + * { margin-top: 6px; }
                .space-y-1\.5 > * + * { margin-top: 4px; }
                .grid { display: grid; }
                .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
                @media (min-width: 640px) {
                  .sm\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                }
                .gap-6 { gap: 24px; }
                .gap-y-2\.5 { row-gap: 10px; }
                .gap-x-6 { column-gap: 24px; }
                ul { padding-left: 20px; margin-top: 4px; margin-bottom: 8px; }
                li { margin-bottom: 3px; font-size: 12px; color: #1f2937; }
                @media print {
                  body { padding: 0; }
                }
              </style>
            </head>
            <body>
              <div id="print-root">
                ${printContent.innerHTML}
              </div>
              <script>
                window.onload = function() {
                  setTimeout(function() {
                    window.focus();
                    window.print();
                  }, 300);
                };
              </script>
            </body>
          </html>
        `);
        printWin.document.close();
      } else {
        // Direct window.print fallback if popup blocked
        window.print();
      }
    } catch (err) {
      console.warn("Direct popup print failed, executing window.print():", err);
      window.print();
    }
  };


  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
        id="resume-inspect-overlay"
      >
        {/* Modal Window Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-5xl bg-[#080808] border border-white/10 shadow-2xl rounded-2xl overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:border-none print:bg-white print:p-0 print:shadow-none"
        >
          {/* Header Bar - Hidden on print */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 border-b border-white/10 bg-white/[0.02] gap-4 print:hidden">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/10 text-white rounded-lg border border-white/10">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2 font-sans">
                  Rohan Chakraborty &middot; Resume
                  <span className="text-[10px] font-mono bg-white/10 text-neutral-300 px-2 py-0.5 rounded tracking-wider font-medium">PDF VERIFIED</span>
                </h2>
                <p className="text-[11px] text-neutral-400 font-mono">Interactive console & printable ATS-formatted resume.</p>
              </div>
            </div>

            {/* Print, Copy, Download DOCX, Close Actions */}
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
              <button
                onClick={handleDownloadDocx}
                disabled={downloadingDocx}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 hover:text-white text-xs font-sans font-medium rounded-lg border border-blue-500/30 transition-colors disabled:opacity-50"
                title="Download formatted ATS Microsoft Word document (.docx)"
                id="download-docx-resume"
              >
                {downloadingDocx ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                <span>{downloadingDocx ? 'Generating...' : 'Download DOCX'}</span>
              </button>

              <button
                onClick={handleCopyText}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-mono rounded-lg border border-white/10 transition-colors"
                title="Copy Resume Plain Text (ATS-friendly)"
                id="copy-plain-text-resume"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy ATS Text'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-white hover:bg-neutral-200 text-black text-xs font-sans font-medium rounded-lg transition-colors"
                title="Print or download as PDF"
                id="print-resume-pdf"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
                id="close-resume-console"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Core CV Paper Container */}
          <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-[#050505] print:bg-white print:text-black print:overflow-visible print:p-0 print:m-0">
            <div className="max-w-4xl mx-auto font-sans print:text-black space-y-8" id="printable-cv-content">
              
              {/* Header section */}
              <div className="text-center pb-6 border-b border-white/10 print:border-neutral-300">
                <h1 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight uppercase print:text-black">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-xs sm:text-sm font-mono text-neutral-300 tracking-wide mt-2 print:text-neutral-700">
                  {PERSONAL_INFO.title}
                </p>
                
                {/* Contact Meta details */}
                <div className="flex flex-wrap justify-center items-center gap-x-3.5 gap-y-1.5 mt-3 font-mono text-[11px] text-neutral-400 print:text-neutral-700">
                  <span>{PERSONAL_INFO.location}</span>
                  <span className="text-neutral-700 print:text-neutral-300">&middot;</span>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-white transition-colors">{PERSONAL_INFO.phone}</a>
                  <span className="text-neutral-700 print:text-neutral-300">&middot;</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white transition-colors underline">{PERSONAL_INFO.email}</a>
                  <span className="text-neutral-700 print:text-neutral-300">&middot;</span>
                  <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline">LinkedIn</a>
                  <span className="text-neutral-700 print:text-neutral-300">&middot;</span>
                  <a href={`https://${PERSONAL_INFO.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline">GitHub</a>
                  <span className="text-neutral-700 print:text-neutral-300">&middot;</span>
                  <a href={`https://${PERSONAL_INFO.twitter}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline">X / Twitter</a>
                </div>
              </div>

              {/* Professional Summary */}
              <div>
                <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold mb-2.5 pb-1 border-b border-white/10 print:text-black print:border-neutral-300">
                  Professional Summary
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans print:text-neutral-800">
                  {PERSONAL_INFO.summary}
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold mb-3 pb-1 border-b border-white/10 print:text-black print:border-neutral-300">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs font-sans">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.title} className="flex items-baseline gap-2">
                      <span className="font-semibold text-white print:text-black shrink-0 font-mono text-[11px] w-40">{cat.title}:</span>
                      <span className="text-neutral-400 print:text-neutral-700 leading-snug flex-1">{cat.skills.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Experience */}
              <div>
                <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold mb-4 pb-1 border-b border-white/10 print:text-black print:border-neutral-300">
                  Professional Experience
                </h3>
                <div className="space-y-6">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <div>
                          <span className="text-sm font-bold text-white print:text-black">{exp.company}</span>
                          <span className="text-neutral-400 text-xs ml-2 print:text-neutral-600">({exp.location})</span>
                          <div className="text-xs font-medium text-neutral-300 italic print:text-neutral-700 mt-0.5">
                            {exp.role}
                          </div>
                        </div>
                        <span className="text-xs font-mono text-neutral-400 print:text-neutral-600 shrink-0">{exp.period}</span>
                      </div>

                      <ul className="space-y-1.5 pl-4 list-disc text-xs text-neutral-300 marker:text-neutral-500 print:text-neutral-800">
                        {exp.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="leading-relaxed">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold mb-4 pb-1 border-b border-white/10 print:text-black print:border-neutral-300">
                  Projects
                </h3>
                <div className="space-y-5">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <div className="text-sm font-bold text-white print:text-black">
                          {proj.title}
                          <span className="text-xs font-normal text-neutral-400 italic ml-2 print:text-neutral-600">&middot; {proj.category}</span>
                          {proj.demoUrl && (
                            <span className="text-xs font-normal ml-2">
                              &middot;{' '}
                              <a
                                href={proj.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:text-blue-300 underline print:text-blue-700 font-mono"
                              >
                                {proj.demoUrl.includes('github.com') ? 'Repository' : 'Live Demo'}
                              </a>
                            </span>
                          )}
                        </div>
                      </div>
                      <ul className="space-y-1.5 pl-4 list-disc text-xs text-neutral-300 marker:text-neutral-500 print:text-neutral-800">
                        {proj.highlights.map((point, hIdx) => (
                          <li key={hIdx} className="leading-relaxed">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Certifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {/* Education */}
                <div>
                  <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold mb-2 pb-1 border-b border-white/10 print:text-black print:border-neutral-300">
                    Education
                  </h3>
                  <div className="text-xs space-y-1">
                    <div className="font-bold text-white print:text-black">{EDUCATION.degree}</div>
                    <div className="text-neutral-300 print:text-neutral-700">{EDUCATION.institution}</div>
                    <div className="font-mono text-neutral-500 text-[11px]">{EDUCATION.period}</div>
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold mb-2 pb-1 border-b border-white/10 print:text-black print:border-neutral-300">
                    Certifications
                  </h3>
                  <div className="space-y-1.5 text-xs">
                    {CERTIFICATIONS.map(cert => (
                      <div key={cert.title} className="text-neutral-300 print:text-neutral-800 flex items-start gap-1.5">
                        <span className="text-neutral-500 font-mono">&bull;</span>
                        <span>{cert.title} <span className="text-neutral-500 text-[11px]">({cert.issuer})</span></span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Paper footer note - Hidden on print */}
          <div className="p-4 bg-white/[0.02] border-t border-white/10 text-center font-mono text-[10px] text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-2 print:hidden">
            <span>Rohan Chakraborty &middot; Kolkata, West Bengal, India</span>
            <span>Tip: Save as PDF via standard Print dialog</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
