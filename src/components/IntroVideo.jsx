import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RefreshCw, Video as VideoIcon, Sparkles, CheckCircle2 } from 'lucide-react';

export default function IntroVideo() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
      setHasStarted(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || 1;
    setProgress((current / duration) * 100);
  };

  const handleSeek = (e) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = pos * videoRef.current.duration;
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    }
  };

  return (
    <section id="video" className="py-20 relative overflow-hidden bg-slate-950/60 border-y border-slate-800/80">
      
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
            <VideoIcon className="w-3.5 h-3.5" />
            <span>1-Minute Introduction</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Meet <span className="text-gradient-cyan">M. Kishore</span> In Person
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Watch a brief 60-second video introduction sharing my journey, technical curiosities, and polymath mindset.
          </p>
        </div>

        {/* Video Player Container */}
        <div className="relative group rounded-3xl overflow-hidden glass-card border border-slate-700/60 shadow-2xl shadow-cyan-950/30 max-w-4xl mx-auto">
          
          {/* Top Frame Tech Header */}
          <div className="px-5 py-3 bg-[#0a0c14] border-b border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-slate-200 font-medium">intro_video_m_kishore.mp4</span>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="text-cyan-400">1080p // 60 FPS</span>
              <span className="hidden sm:inline text-slate-500">Duration: ~1:00</span>
            </div>
          </div>

          {/* Video Wrapper (16:9 Aspect Ratio) */}
          <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
            <video
              ref={videoRef}
              src="/assets/intro.mp4"
              playsInline
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
              poster="/assets/photo.jpg"
            />

            {/* Play Button Overlay (when paused or before start) */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] flex flex-col items-center justify-center gap-4 transition-opacity">
                <button
                  onClick={togglePlay}
                  className="relative group/btn w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 p-[2px] shadow-2xl shadow-cyan-500/40 hover:scale-110 transition-transform focus:outline-none"
                  aria-label="Play introduction video"
                >
                  <div className="w-full h-full bg-[#08090d]/90 rounded-full flex items-center justify-center group-hover/btn:bg-transparent transition-colors">
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400 group-hover/btn:text-white fill-current ml-1" />
                  </div>
                </button>
                <span className="text-xs font-mono text-cyan-300 tracking-wider uppercase bg-slate-900/80 px-3 py-1 rounded-full border border-cyan-500/30">
                  Click to play intro video
                </span>
              </div>
            )}

            {/* Custom Bottom Control Bar */}
            <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-90'}`}>
              
              {/* Progress Seek Bar */}
              <div 
                onClick={handleSeek} 
                className="w-full h-1.5 bg-slate-800 rounded-full mb-3 cursor-pointer relative group/bar overflow-hidden"
              >
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-100" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between text-slate-200">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-cyan-400 transition-colors focus:outline-none"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-cyan-400" />}
                  </button>

                  <button
                    onClick={toggleMute}
                    className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors focus:outline-none"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-pink-400" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                    M. Kishore • Polymath Builder
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleFullscreen}
                    className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors focus:outline-none"
                    title="Fullscreen"
                  >
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Video Metadata Footer */}
          <div className="p-4 bg-[#090a0f] border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Authentic Content
              </span>
              <span className="text-slate-400">Direct User Introduction</span>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Interactive & Responsive Stream
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
