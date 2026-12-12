import React from 'react';
import { X, Printer, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#030805] border border-emerald-500/35 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Controls Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#020503] border-b border-emerald-500/25">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <h3 className="text-sm font-mono font-bold text-white">Joel_Jose_Resume.pdf</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black hover:bg-emerald-950 text-emerald-300 border border-slate-800 hover:border-emerald-500/40 text-xs font-mono transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-black hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Resume Printable Canvas */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-slate-200 font-sans text-xs sm:text-sm bg-[#010402]">
          {/* Resume Header */}
          <div className="border-b border-emerald-950 pb-6 text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wider">
              {RESUME_DATA.personal.name}
            </h1>
            <p className="text-sm text-emerald-400 font-mono font-semibold">
              {RESUME_DATA.personal.title}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono pt-1">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-400" />{RESUME_DATA.personal.location}</span>
              <span>|</span>
              <a href={`mailto:${RESUME_DATA.personal.email}`} className="text-emerald-300 hover:underline">{RESUME_DATA.personal.email}</a>
              <span>|</span>
              <a href={`tel:${RESUME_DATA.personal.phone}`} className="text-slate-300">{RESUME_DATA.personal.phone}</a>
              <span>|</span>
              <a href={RESUME_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">linkedin.com/in/{RESUME_DATA.personal.linkedinUsername}</a>
              <span>|</span>
              <a href={RESUME_DATA.personal.github} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">github.com/{RESUME_DATA.personal.githubUsername}</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 border-b border-emerald-500/20 pb-1">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-slate-300 leading-relaxed text-xs">
              {RESUME_DATA.personal.summary}
            </p>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 border-b border-emerald-500/20 pb-1">
              SKILLS
            </h2>
            <div className="space-y-1 text-xs text-slate-300">
              <p>
                <strong className="text-white">Programming Languages:</strong> Java, Python, C, C++, JavaScript, PHP, Dart, HTML5 / CSS3
              </p>
              <p>
                <strong className="text-white">Database Management:</strong> SQL, MySQL, PostgreSQL, Firebase
              </p>
              <p>
                <strong className="text-white">Tools &amp; Technologies:</strong> Git, GitHub, Docker, VS Code, Linux, Flutter, Node.js, Google Gemini API
              </p>
              <p>
                <strong className="text-white">Soft Skills:</strong> {RESUME_DATA.additional.softSkills.map((s) => s.name).join(', ')}
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 border-b border-emerald-500/20 pb-1">
              EDUCATION
            </h2>
            <div className="space-y-3 text-xs">
              {RESUME_DATA.timeline
                .filter((item) => item.type === 'education')
                .map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between font-bold text-white">
                      <span>{edu.degree}, {edu.institution}</span>
                      <span className="font-mono text-emerald-400">{edu.period}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                      <span>{edu.scoreLabel}: {edu.score}</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Academic Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 border-b border-emerald-500/20 pb-1">
              PROJECTS
            </h2>
            <div className="space-y-4 text-xs">
              {RESUME_DATA.projects.map((project) => (
                <div key={project.id} className="space-y-1.5">
                  <div className="flex justify-between font-bold text-white">
                    <span>
                      {project.title} | <span className="font-mono font-normal text-slate-300">{project.stack.join(', ')}</span>
                    </span>
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline font-mono">
                      Project Link
                    </a>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-slate-300 text-xs">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 border-b border-emerald-500/20 pb-1">
              CERTIFICATIONS &amp; MILESTONES
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
              {RESUME_DATA.timeline
                .filter((item) => item.type !== 'education')
                .map((item) => (
                  <li key={item.id}>
                    {item.degree} ({item.score}) – {item.institution}, {item.period}
                  </li>
                ))}
            </ul>
          </div>

          {/* Additional Information */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 border-b border-emerald-500/20 pb-1">
              ADDITIONAL INFORMATION
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
              {RESUME_DATA.additional.memberships.map((m) => (
                <li key={m.title}>
                  Memberships: {m.title}, {m.org} – {m.desc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
