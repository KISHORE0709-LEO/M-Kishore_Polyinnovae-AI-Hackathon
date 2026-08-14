import React, { useState } from 'react';
import { Compass, Edit3, Check, RotateCcw, Sparkles, Quote, Hash, Layers } from 'lucide-react';

const DEFAULT_ANSWER = `To build like a polymath is to refuse arbitrary boundaries between disciplines, technology, and human experience. Modern challenges are rarely isolated to single domains; they span artificial intelligence, system architecture, human psychology, and creative expression. By blending deep engineering rigor with genuine empathy, I uncover non-obvious connections that narrow specialization misses. Synthesizing diverse perspectives allows me to architect scalable, intuitive solutions that resonate deeply. Curiosity fuels my continuous evolution, pushing me to master emerging tools, question default assumptions, and design systems that empower people. Building across disciplines is not just a strategy; it is my core philosophy for impactful creation.`;

export default function PolymathAnswer() {
  const [answer, setAnswer] = useState(DEFAULT_ANSWER);
  const [isEditing, setIsEditing] = useState(false);

  // Helper to count words by whitespace
  const getWordCount = (str) => {
    const trimmed = str.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const currentWordCount = getWordCount(answer);

  return (
    <section id="polymath" className="py-24 relative overflow-hidden">
      
      {/* Background Cyber Accents */}
      <div className="absolute top-1/3 -right-32 w-80 h-80 bg-purple-600/15 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-10 -left-32 w-80 h-80 bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-4">
            <Compass className="w-3.5 h-3.5 text-purple-400" />
            <span>The Builder Philosophy</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            “What makes you want to <br />
            <span className="text-gradient-purple">build like a polymath?</span>”
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            A precise 100-word statement defining my approach to engineering, human empathy, and multi-disciplinary synthesis.
          </p>
        </div>

        {/* Visually Captivating Main Card */}
        <div className="relative group rounded-3xl overflow-hidden glass-card border border-purple-500/30 shadow-2xl p-6 sm:p-10 md:p-12">
          
          {/* Glowing Top Edge */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500"></div>

          {/* Top Control Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300">
                <Quote className="w-5 h-5" />
              </div>
              <div>
                <span className="font-heading font-bold text-slate-100 text-sm block">Core Polymath Manifesto</span>
                <span className="text-xs text-slate-400 font-mono">M. Kishore • Vision Statement</span>
              </div>
            </div>

            {/* Word Counter Badge & Editor Toggle */}
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold border ${
                currentWordCount === 100 
                  ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-sm shadow-cyan-500/20' 
                  : 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              }`}>
                <Hash className="w-3.5 h-3.5" />
                <span>{currentWordCount} / 100 Words</span>
                {currentWordCount === 100 && (
                  <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/30 text-cyan-200">EXACT</span>
                )}
              </div>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
                title="Edit statement"
              >
                {isEditing ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-cyan-400" />
                    Preview
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5 text-purple-400" />
                    Customize Answer
                  </>
                )}
              </button>

              {answer !== DEFAULT_ANSWER && (
                <button
                  onClick={() => setAnswer(DEFAULT_ANSWER)}
                  className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                  title="Reset to default 100-word answer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

          {/* Main Statement Content */}
          {isEditing ? (
            <div className="space-y-4">
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={7}
                className="w-full p-4 rounded-2xl bg-slate-950 border border-purple-500/40 text-slate-100 font-body text-base leading-relaxed focus:outline-none focus:border-cyan-400 transition-colors resize-y"
                placeholder="Write your 100-word answer here..."
              />
              <p className="text-xs text-slate-400 font-mono flex items-center justify-between">
                <span>Tip: The requirement is an exact 100-word count statement.</span>
                <span>Current: {currentWordCount} words</span>
              </p>
            </div>
          ) : (
            <div className="relative">
              <p className="font-body text-lg sm:text-xl md:text-2xl text-slate-200 leading-relaxed sm:leading-loose font-normal tracking-wide italic">
                “To build like a polymath is to refuse arbitrary boundaries between <strong className="text-cyan-400 not-italic font-semibold">disciplines, technology, and human experience</strong>. Modern challenges are rarely isolated to single domains; they span <strong className="text-purple-400 not-italic font-semibold">artificial intelligence, system architecture, human psychology, and creative expression</strong>. By blending deep engineering rigor with genuine empathy, I uncover non-obvious connections that narrow specialization misses. Synthesizing diverse perspectives allows me to architect <strong className="text-pink-400 not-italic font-semibold">scalable, intuitive solutions</strong> that resonate deeply. Curiosity fuels my continuous evolution, pushing me to master emerging tools, question default assumptions, and design systems that empower people. Building across disciplines is not just a strategy; it is my core philosophy for impactful creation.”
              </p>
            </div>
          )}

          {/* Pillars Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-slate-800/80">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/50 border border-slate-800">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase font-mono">Cross-Domain Rigor</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Merging AI, full-stack tech, and cloud design.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/50 border border-slate-800">
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase font-mono">Human Empathy</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Focusing on genuine human-centered problem solving.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/50 border border-slate-800">
              <div className="p-2 rounded-xl bg-pink-500/10 text-pink-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase font-mono">Unbound Curiosity</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Continuous learning across futuristic tools & ideas.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
