import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, Wand2, ArrowRight, CheckCircle2, Sliders } from 'lucide-react';

interface HeroProps {
  onUploadClick: () => void;
  onTryExampleClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onUploadClick, onTryExampleClick }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleSliderMove(e.clientX);
    }
  };

  return (
    <section id="hero" className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden bg-[#0A0A0B]">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Multi-Modal Neural Restoration Engine</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Bring Your Photos{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-200 to-purple-400">
                Back to Life
              </span>{' '}
              with AI
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Restore blurry, damaged, and low-quality photos. Enhance portraits, remove noise, sharpen micro-details, and
              transform your memories with 100% authentic facial identity retention.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                id="hero-upload-cta"
                onClick={onUploadClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 border border-indigo-500/30 transition-all cursor-pointer text-sm uppercase tracking-wider"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Upload Photo</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                id="hero-example-cta"
                onClick={onTryExampleClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-gray-300 bg-[#16161A] hover:bg-white/5 border border-[#222226] hover:border-indigo-500/40 shadow-xs transition-all cursor-pointer text-sm uppercase tracking-wider"
              >
                <Wand2 className="w-4 h-4 text-indigo-400" />
                <span>Try an Example</span>
              </button>
            </div>

            {/* Value checklist */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>Identity Shield</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>Motion Deblur & Focus</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>Antique Print Inpainting</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Hero Before/After Slider */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Geometric Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur-md opacity-70" />

              <div className="relative rounded-2xl overflow-hidden bg-[#121214] border border-[#222226] shadow-2xl">
                {/* Top Geometric Tag Bar */}
                <div className="absolute top-4 left-4 z-20 flex gap-2 pointer-events-none">
                  <span className="px-3 py-1 bg-black/70 backdrop-blur-md rounded-full text-[10px] font-bold border border-white/10 uppercase tracking-widest text-gray-300">
                    Original • Soft
                  </span>
                  <span className="px-3 py-1 bg-indigo-500/20 backdrop-blur-md rounded-full text-[10px] font-bold border border-indigo-500/30 text-indigo-400 uppercase tracking-widest">
                    Upscaling 4K
                  </span>
                </div>

                {/* Comparison Container */}
                <div
                  ref={containerRef}
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                  onMouseMove={handleMouseMove}
                  onTouchMove={handleTouchMove}
                  className="relative h-[380px] sm:h-[420px] w-full select-none cursor-ew-resize overflow-hidden bg-[#050506]"
                >
                  {/* AFTER IMAGE (Enhanced Full Canvas) */}
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=95"
                    alt="After PhotoRevive AI Restoration"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                  />

                  {/* BEFORE IMAGE (Clipped to slider percentage) */}
                  <div
                    style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                    className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=35&blur=4"
                      alt="Before PhotoRevive AI Restoration"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Vertical Divider Line */}
                  <div
                    style={{ left: `${sliderPosition}%` }}
                    className="absolute top-0 bottom-0 w-0.5 bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)] pointer-events-none z-10"
                  >
                    {/* Draggable Circular Knob with Geometric Dual Bar */}
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center border border-indigo-600">
                      <div className="w-0.5 h-3 bg-indigo-600 mx-0.5 rounded-full"></div>
                      <div className="w-0.5 h-3 bg-indigo-600 mx-0.5 rounded-full"></div>
                    </div>
                  </div>

                  {/* Bottom hint */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                    <span className="px-3.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-black/80 backdrop-blur-md text-gray-300 border border-white/10">
                      Drag split slider to inspect
                    </span>
                  </div>
                </div>

                {/* Bottom stats banner */}
                <div className="p-3.5 bg-[#0F0F11] border-t border-[#222226] flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                    <span>Mode: <strong className="text-white">Portrait Clarify & Deblur</strong></span>
                  </div>
                  <span className="text-indigo-400 font-mono font-bold text-[11px]">99.4% Identity Match</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

