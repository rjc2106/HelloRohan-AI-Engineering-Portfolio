import React from 'react';
import { BookOpen, MapPin, Award, Github, Linkedin, Mail, FileText, Code, Briefcase, Twitter, CheckCircle2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, EDUCATION, SKILL_CATEGORIES, CERTIFICATIONS } from '../data';
import { PythonLogo, TypeScriptLogo, ReactLogo, DockerLogo, SQLLogo, GitLogo, LinuxLogo } from './TechLogos';

interface AboutAndSkillsProps {
  onNavigate: (hash: string) => void;
  onViewResume: () => void;
}

export default function AboutAndSkills({ onNavigate, onViewResume }: AboutAndSkillsProps) {
  const getSkillLogo = (skill: string) => {
    const low = skill.toLowerCase();
    if (low.includes('python')) return <PythonLogo className="w-3.5 h-3.5 text-white mr-2 flex-shrink-0 mt-0.5" />;
    if (low.includes('git') && !low.includes('github')) return <GitLogo className="w-3.5 h-3.5 text-white mr-2 flex-shrink-0 mt-0.5" />;
    if (low.includes('linux')) return <LinuxLogo className="w-3.5 h-3.5 text-white mr-2 flex-shrink-0 mt-0.5" />;
    if (low.includes('docker') || low.includes('aws')) return <DockerLogo className="w-3.5 h-3.5 text-white mr-2 flex-shrink-0 mt-0.5" />;
    if (low.includes('typescript')) return <TypeScriptLogo className="w-3.5 h-3.5 text-white mr-2 flex-shrink-0 mt-0.5" />;
    if (low.includes('react') || low.includes('next')) return <ReactLogo className="w-3.5 h-3.5 text-white mr-2 flex-shrink-0 mt-0.5" />;
    if (low.includes('sql') || low.includes('postgres')) return <SQLLogo className="w-3.5 h-3.5 text-white mr-2 flex-shrink-0 mt-0.5" />;
    return <span className="text-white/40 font-mono mr-2 flex-shrink-0">—</span>;
  };

  return (
    <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto selection:bg-white selection:text-black">
      
      {/* 1. Top Section: Header & Bio Summary / Education */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <div className="mb-2 text-center lg:text-left">
            <h2 className="text-4xl sm:text-6xl font-sans font-bold tracking-tighter text-white mb-2">
              About <span className="text-neutral-500">Me.</span>
            </h2>
            <div className="font-sans font-medium text-xs text-neutral-500 uppercase tracking-widest mt-4">
              AI & Full-Stack Software Engineer
            </div>
          </div>
          
          <div className="bg-[#0a0a0a] border border-white/5 hover:border-white/10 rounded-[2rem] p-8 flex-1 transition-colors">
            <p className="text-sm text-neutral-400 leading-relaxed font-sans mb-8">
              {PERSONAL_INFO.summary}
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center space-x-3 text-neutral-400 text-sm">
                <MapPin className="w-4 h-4 text-white flex-shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center space-x-3 text-neutral-400 text-sm">
                <Award className="w-4 h-4 text-white flex-shrink-0" />
                <span>{EDUCATION.degree}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button 
                onClick={onViewResume}
                className="flex items-center space-x-2 bg-white text-black hover:bg-neutral-200 font-sans font-medium text-xs px-4 py-2.5 rounded-full transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>
              
              <a 
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-white p-2.5 rounded-full transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a 
                href={`https://${PERSONAL_INFO.linkedin}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-white p-2.5 rounded-full transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href={`https://${PERSONAL_INFO.github}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-white p-2.5 rounded-full transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href={`https://${PERSONAL_INFO.twitter}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-white p-2.5 rounded-full transition-all"
                title="X / Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Education Card */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          <div className="bg-[#0a0a0a] border border-white/5 hover:border-white/10 rounded-[2rem] p-8 flex-1 flex flex-col justify-between transition-colors">
            <div>
              <h3 className="font-sans font-semibold text-sm uppercase text-neutral-500 tracking-wider mb-6 flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-white/40" />
                <span>Education</span>
              </h3>
              
              <div className="mb-6">
                <h4 className="text-xl font-bold text-white mb-1.5 font-sans tracking-tight">{EDUCATION.degree}</h4>
                <p className="text-neutral-300 font-sans">{EDUCATION.institution}</p>
                <p className="text-xs text-neutral-500 font-mono mt-1">{EDUCATION.period}</p>
              </div>

              {EDUCATION.coursework && (
                <div className="border-t border-white/5 pt-6">
                  <h5 className="font-sans font-semibold text-xs uppercase text-neutral-500 tracking-wider mb-3">
                    Core Focus & Coursework
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {EDUCATION.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-xs font-mono bg-white/5 text-neutral-300 px-3 py-1 rounded-full border border-white/5"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Middle in Queue: Licenses & Certifications */}
      <div className="mb-20">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center space-x-3 font-sans tracking-tight">
            <ShieldCheck className="w-6 h-6 text-neutral-500" />
            <span>Licenses & Certifications</span>
          </h3>
          <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Verified Credentials</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group bg-[#0a0a0a] border border-white/5 hover:border-white/10 rounded-[1.8rem] p-6 flex flex-col justify-between transition-all hover:bg-white/[0.01]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono bg-white/5 border border-white/5 text-neutral-400 px-3 py-1 rounded-full">
                    {cert.category}
                  </span>
                  {cert.issueDate && (
                    <span className="text-xs font-mono text-neutral-500">
                      Issued {cert.issueDate}
                    </span>
                  )}
                </div>

                <h4 className="text-xl font-bold text-white mb-1 font-sans tracking-tight group-hover:text-neutral-200 transition-colors">
                  {cert.title}
                </h4>
                <p className="text-sm font-medium text-neutral-400 mb-3 font-sans">
                  {cert.issuer}
                </p>

                {cert.credentialId && (
                  <p className="text-xs font-mono text-neutral-500 mb-4">
                    Credential ID: <span className="text-neutral-400 select-all">{cert.credentialId}</span>
                  </p>
                )}

                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono bg-white/[0.03] text-neutral-400 px-2.5 py-0.5 rounded-md border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-sans font-medium text-white transition-all mt-2 group/btn"
                >
                  <span>Show credential</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                </a>
              ) : (
                <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-neutral-500 mt-2 pt-2 border-t border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                  <span>Verified Practitioner</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. Bottom in Queue: Technical Skills */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-8 flex items-center space-x-3 font-sans tracking-tight">
          <Code className="w-6 h-6 text-neutral-500" />
          <span>Technical Skills</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.08 }}
              className="bg-[#0a0a0a] border border-white/5 hover:border-white/10 rounded-[1.5rem] p-6 flex flex-col transition-all"
            >
              <div className="font-sans font-semibold text-xs text-neutral-400 uppercase tracking-widest mb-6">
                {category.title}
              </div>
              <ul className="space-y-3">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center text-sm text-neutral-300 font-sans">
                    {getSkillLogo(skill)}
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

