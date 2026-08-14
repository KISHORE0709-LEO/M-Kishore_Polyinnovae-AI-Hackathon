import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, Sparkles, X, CheckCircle2 } from 'lucide-react';

export function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in">
      <div className="relative w-full max-w-lg bg-[#0f121d] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto animate-bounce" />
            <h3 className="font-heading text-xl font-bold text-white">Message Transmitted!</h3>
            <p className="text-xs text-slate-400">Thank you for reaching out. M. Kishore will get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                <Send className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-white">Connect with M. Kishore</h3>
                <p className="text-xs text-slate-400 font-mono">Polymath Builder & Software Architect</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Your Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                placeholder="e.g. Founder, Recruiter, Collaborator"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                placeholder="you@domain.com"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Message</label>
              <textarea
                rows={4}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-cyan-400 resize-none"
                placeholder="Let's build something extraordinary together..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        )}

      </div>
    </div>
  );
}

export default function Footer({ onOpenContact }) {
  return (
    <footer className="relative bg-[#050609] border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-slate-800/80">
          
          {/* Brand */}
          <div className="md:col-span-6 space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px]">
                <div className="w-full h-full bg-[#090a0f] rounded-[7px] flex items-center justify-center font-heading font-bold text-cyan-400 text-xs">
                  MK
                </div>
              </div>
              <span className="font-heading font-bold text-lg text-white">M. Kishore</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md mx-auto md:mx-0">
              Technically strong, curious, creative, human-centered builder who grows like a polymath across AI, software engineering, and systems design.
            </p>
          </div>

          {/* Quick Links & Socials */}
          <div className="md:col-span-6 flex flex-wrap items-center justify-center md:justify-end gap-6 text-xs text-slate-400 font-mono">
            <button
              onClick={onOpenContact}
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" /> Email Direct
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <p>© {new Date().getFullYear()} M. Kishore. Built with Polymathic Precision.</p>
          <div className="flex items-center gap-2 text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            Ready for Vercel Deployment
          </div>
        </div>

      </div>
    </footer>
  );
}
