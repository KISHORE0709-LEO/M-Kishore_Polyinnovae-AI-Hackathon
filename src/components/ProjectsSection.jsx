import React from 'react';
import { Code, ExternalLink, Github, Cpu, Sparkles, Terminal, Layers, ShieldCheck } from 'lucide-react';

export default function ProjectsSection() {
  const projects = [
    {
      title: "Agentic AI Multi-Copilot System",
      category: "Artificial Intelligence & Multi-Agent Orchestration",
      description: "Autonomous multi-agent architecture integrating Google Antigravity SDK and LLM reasoning pipelines for context-aware automation and decision synthesis.",
      tags: ["Agentic AI", "Python", "Google Cloud", "LLMs", "Systems Architecture"],
      highlight: "Hackathon Winner Project",
      glowColor: "from-cyan-500/20 to-purple-500/20"
    },
    {
      title: "Trekking & Expedition Platform",
      category: "Full Stack Systems & Human-Centered UX",
      description: "Comprehensive trail reservation and emergency safety application built with human-computer interaction principles and robust backend telemetry.",
      tags: ["Python Flask", "PostgreSQL", "Tailwind CSS", "HCI Principles", "REST API"],
      highlight: "Human-Centered Design",
      glowColor: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Cloud Infrastructure & DevOps Pipeline",
      category: "Cloud Engineering & Automated Deployment",
      description: "Production-grade cloud environment setup on AWS & Google Cloud featuring container orchestration, automated security audits, and deployment pipelines.",
      tags: ["AWS", "Google Cloud", "Docker", "DevOps", "CI/CD"],
      highlight: "Certified Architecture",
      glowColor: "from-blue-500/20 to-cyan-500/20"
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono mb-4">
            <Code className="w-3.5 h-3.5" />
            <span>Featured Systems</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            What I <span className="text-gradient-purple">Build & Architect</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Tangible proof of technical execution across artificial intelligence, cloud architectures, and user-centered web applications.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl overflow-hidden glass-card glass-card-hover p-6 flex flex-col justify-between border border-slate-800"
            >
              
              {/* Card Accent Beam */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${proj.glowColor}`}></div>

              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                    {proj.category}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-purple-300 border border-slate-700">
                    {proj.highlight}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="font-heading text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                  {proj.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {proj.description}
                </p>
              </div>

              {/* Tags & Footer */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1 text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Live Prototype
                  </span>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Explore Details &rarr;
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
