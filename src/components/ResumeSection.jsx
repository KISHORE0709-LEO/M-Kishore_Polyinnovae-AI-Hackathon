import React, { useState } from 'react';
import { FileText, Download, ExternalLink, Eye, Award, Cpu, GraduationCap, CheckCircle2, X } from 'lucide-react';

export default function ResumeSection() {
  const [modalOpen, setModalOpen] = useState(false);

  const skillsList = [
    { category: 'AI & Machine Learning', items: ['Python', 'Agentic AI', 'RAG Systems', 'NLP', 'Data Science', 'PyTorch / Scikit-Learn'] },
    { category: 'Full Stack & Systems', items: ['React / Next.js', 'Node.js', 'Flask / Python', 'DBMS / PostgreSQL / MongoDB', 'Tailwind CSS'] },
    { category: 'Cloud & Infrastructure', items: ['AWS Certified', 'Google Cloud Engineering', 'Docker / Kubernetes', 'DevOps Pipelines', 'CI/CD'] },
  ];

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-950/70 border-t border-slate-800/80">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
            <FileText className="w-3.5 h-3.5" />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Interactive Resume & <span className="text-gradient-cyan">Credentials</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            View or download my verified resume detailing my technical engineering background, AWS/GCP certifications, and multi-disciplinary experience.
          </p>
        </div>

        {/* Resume Main Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Quick Resume Overview Card */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Header Box */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 relative overflow-hidden">
              
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-white">M. Kishore</h3>
                  <p className="text-cyan-400 font-mono text-xs mt-0.5">Software Engineering & AI Systems Builder</p>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex items-center gap-3">
                  <a
                    href="/assets/resume.pdf"
                    download="M_Kishore_Resume.pdf"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium text-xs shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>

                  <button
                    onClick={() => setModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-cyan-300 font-medium text-xs transition-colors"
                  >
                    <Eye className="w-4 h-4 text-cyan-400" />
                    View Fullscreen
                  </button>
                </div>
              </div>

              {/* Education Highlights */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 mt-1">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">BS in Data Science & Applications</h4>
                    <p className="text-xs text-slate-400">IIT Madras (Indian Institute of Technology Madras)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 mt-1">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">B.E. Computer Science Engineering</h4>
                    <p className="text-xs text-slate-400">NMIT (Nitte Meenakshi Institute of Technology)</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Technical Skills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {skillsList.map((skillGroup, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-5 border border-slate-800">
                  <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-3">
                    {skillGroup.category}
                  </h4>
                  <ul className="space-y-2">
                    {skillGroup.items.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: PDF Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative group rounded-3xl overflow-hidden glass-card border border-cyan-500/30 p-2 shadow-2xl">
              
              {/* Top Frame Bar */}
              <div className="p-3 bg-[#0a0c14] rounded-t-2xl flex items-center justify-between border-b border-slate-800 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-2 text-slate-200">
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  resume_m_kishore.pdf
                </span>
                <span className="text-[10px] text-cyan-400 uppercase">Verified Document</span>
              </div>

              {/* PDF Preview Frame */}
              <div className="relative h-[480px] bg-slate-950 rounded-b-2xl overflow-hidden group/frame">
                <object
                  data="/assets/resume.pdf#toolbar=0&navpanes=0"
                  type="application/pdf"
                  className="w-full h-full object-cover opacity-90 group-hover/frame:opacity-100 transition-opacity"
                >
                  {/* Fallback image if object/embed not supported */}
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-slate-300">
                    <FileText className="w-12 h-12 text-cyan-400 mb-3" />
                    <p className="text-sm font-medium mb-4">Resume PDF is ready for viewing & download.</p>
                    <a
                      href="/assets/resume.pdf"
                      download="M_Kishore_Resume.pdf"
                      className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
                    >
                      Download Resume
                    </a>
                  </div>
                </object>

                {/* Hover Click to Expand Overlay */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/frame:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="pointer-events-auto px-5 py-2.5 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs shadow-xl flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <Eye className="w-4 h-4" /> Expand Resume Modal
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Fullscreen PDF Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-xl animate-in fade-in">
          <div className="relative w-full max-w-5xl h-[85vh] bg-[#090a0f] border border-cyan-500/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            
            {/* Modal Top Controls */}
            <div className="px-6 py-4 bg-[#0d0f1a] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-cyan-400" />
                <h3 className="font-heading font-bold text-white text-base">M. Kishore - Curriculum Vitae</h3>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="/assets/resume.pdf"
                  download="M_Kishore_Resume.pdf"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </a>

                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal PDF Viewer */}
            <div className="flex-1 bg-slate-900 overflow-hidden">
              <iframe
                src="/assets/resume.pdf"
                className="w-full h-full border-none"
                title="M. Kishore Resume"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
