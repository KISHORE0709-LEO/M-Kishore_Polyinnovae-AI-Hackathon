import React from 'react';
import { Play, FileText, Compass, Sparkles, ArrowRight, ShieldCheck, Terminal, Cpu, Heart } from 'lucide-react';

export default function HeroSection({ onScrollTo }) {
  return (
    <section id="identity" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Status Tag */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-400 text-xs font-mono backdrop-blur-md shadow-lg shadow-cyan-950/40">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>Building Next-Gen AI & Human-Centered Systems</span>
          </div>
        </div>

        {/* Main Grid: Photo + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Photo & Cyber Framing */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group">
              
              {/* Outer Cyber Glow Rings */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-3xl opacity-30 group-hover:opacity-60 blur-xl transition-all duration-500"></div>
              
              <div className="relative p-1.5 rounded-3xl bg-gradient-to-b from-cyan-500/40 via-slate-800 to-purple-600/40 border border-slate-700/60 shadow-2xl">
                
                {/* Photo Container */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-[22px] overflow-hidden bg-slate-950 border border-slate-800">
                  <img
                    src="/assets/photo.jpg"
                    alt="M. Kishore - Polymath Builder"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      // Fallback if image fails
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  
                  {/* Subtle Tech Overlay Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-transparent to-transparent opacity-60"></div>
                  
                  {/* Floating Tech Tag */}
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-[#090a0f]/90 border border-cyan-500/30 backdrop-blur-md flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      M. Kishore
                    </span>
                    <span className="text-slate-400 text-[10px]">IITM BS & NMIT</span>
                  </div>
                </div>

                {/* Corner Cyber Accent Pins */}
                <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-400 rounded-tl-sm"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-400 rounded-tr-sm"></div>
                <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-purple-400 rounded-bl-sm"></div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-purple-400 rounded-br-sm"></div>
              </div>
            </div>

            {/* Core Attributes Cards */}
            <div className="grid grid-cols-3 gap-2 w-full max-w-sm mt-6">
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-center backdrop-blur-sm">
                <Cpu className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                <p className="text-[11px] font-medium text-slate-200">Tech Strong</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-center backdrop-blur-sm">
                <Sparkles className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                <p className="text-[11px] font-medium text-slate-200">Curious Mind</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-center backdrop-blur-sm">
                <Heart className="w-4 h-4 mx-auto mb-1 text-pink-400" />
                <p className="text-[11px] font-medium text-slate-200">Human Centered</p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Headline */}
          <div className="lg:col-span-7 flex flex-col text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3 justify-center lg:justify-start">
              <span>// Digital Identity Matrix</span>
              <span className="w-8 h-[1px] bg-cyan-500/50"></span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-6 leading-tight">
              Architecting Systems with <br className="hidden sm:inline" />
              <span className="text-gradient-cyan">Polymathic Curiosity</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 mx-auto lg:mx-0 font-normal">
              Hi, I’m <strong className="text-white font-semibold">M. Kishore</strong>. I am a technically strong, curious, creative, and human-centered builder. I bridge artificial intelligence, full-stack software architecture, cloud platforms, and user psychology to build products that empower humans.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <button
                onClick={() => onScrollTo('video')}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                Watch Intro Video (1 Min)
              </button>

              <button
                onClick={() => onScrollTo('resume')}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 hover:text-cyan-400 hover:border-cyan-500/50 font-medium text-sm transition-all"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                View Resume
              </button>

              <button
                onClick={() => onScrollTo('polymath')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950/60 border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 font-medium text-sm transition-all"
              >
                <Compass className="w-4 h-4 text-purple-400" />
                100-Word Mindset
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="font-heading text-2xl font-bold text-cyan-400">100%</span>
                <span className="block text-xs text-slate-400 font-mono mt-0.5">Polymath Focus</span>
              </div>
              <div>
                <span className="font-heading text-2xl font-bold text-purple-400">10+</span>
                <span className="block text-xs text-slate-400 font-mono mt-0.5">AI & Cloud Projects</span>
              </div>
              <div>
                <span className="font-heading text-2xl font-bold text-pink-400">01 Min</span>
                <span className="block text-xs text-slate-400 font-mono mt-0.5">Video Intro</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
