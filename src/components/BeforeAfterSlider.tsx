import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  Sliders,
  Sparkles,
  Maximize,
  Minimize,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Columns,
  Split,
  Eye,
  Layers,
  Download,
  Share2,
} from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
  presetName?: string;
  onDownload?: () => void;
  onProcessAgain?: () => void;
  onTryAnotherStyle?: () => void;
  onReset?: () => void;
  isProcessing?: boolean;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeUrl,
  afterUrl,
  beforeLabel = 'Original Photo',
  afterLabel = 'AI Enhanced 4K',
  presetName,
  onDownload,
  onProcessAgain,
  onTryAnotherStyle,
  onReset,
  isProcessing,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side' | 'toggle'>('slider');
  const [showOriginalInToggle, setShowOriginalInToggle] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPos(percentage);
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

  const toggleFullscreen = () => {
    if (!wrapperRef.current) return;
    if (!document.fullscreenElement) {
      wrapperRef.current.requestFullscreen().catch((err) => {
        console.warn('Fullscreen request failed:', err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`rounded-3xl overflow-hidden border border-[#222226] bg-[#0F0F11] shadow-2xl transition-all ${
        isFullscreen ? 'p-6 flex flex-col justify-between h-screen w-screen' : 'p-4 sm:p-5'
      }`}
    >
      {/* Top Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#222226] text-gray-300">
        {/* Title & Badge */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Sparkles className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>Interactive Comparison</span>
              {presetName && (
                <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {presetName}
                </span>
              )}
            </h3>
            <p className="text-[11px] text-gray-400">
              Drag split slider or toggle view modes to inspect high-frequency micro-details
            </p>
          </div>
        </div>

        {/* View Modes & Zoom */}
        <div className="flex items-center gap-1.5 bg-[#16161A] p-1 rounded-xl border border-[#222226]">
          <button
            onClick={() => setViewMode('slider')}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              viewMode === 'slider' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
            title="Split Slider"
          >
            <Split className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Split</span>
          </button>

          <button
            onClick={() => setViewMode('side-by-side')}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              viewMode === 'side-by-side' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
            title="Side by Side"
          >
            <Columns className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Side-by-Side</span>
          </button>

          <button
            onClick={() => setViewMode('toggle')}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              viewMode === 'toggle' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
            }`}
            title="Hold/Toggle View"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Toggle</span>
          </button>

          <div className="h-4 w-px bg-[#222226] mx-1" />

          {/* Zoom controls */}
          <button
            onClick={() => setZoomLevel((z) => Math.min(3, z + 0.5))}
            disabled={zoomLevel >= 3}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white disabled:opacity-30 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono font-bold text-indigo-400 px-1">{zoomLevel}x</span>
          <button
            onClick={() => setZoomLevel((z) => Math.max(1, z - 0.5))}
            disabled={zoomLevel <= 1}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white disabled:opacity-30 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white cursor-pointer ml-1"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Canvas Viewer */}
      <div className="relative mt-4 rounded-2xl overflow-hidden bg-[#050506] border border-[#222226] flex items-center justify-center min-h-[420px] max-h-[680px]">
        {/* ============ MODE 1: SPLIT SLIDER ============ */}
        {viewMode === 'slider' && (
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative w-full h-[460px] sm:h-[540px] select-none cursor-ew-resize overflow-hidden flex items-center justify-center"
          >
            {/* AFTER IMAGE (Bottom Layer) */}
            <div
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'center center',
                transition: 'transform 0.15s ease-out',
              }}
              className="absolute inset-0 w-full h-full flex items-center justify-center"
            >
              <img
                src={afterUrl}
                alt="Enhanced Result"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain pointer-events-none"
              />
            </div>

            {/* BEFORE IMAGE (Top Layer with Clip Path) */}
            <div
              style={{
                clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'center center',
                transition: 'transform 0.15s ease-out',
              }}
              className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
            >
              <img
                src={beforeUrl}
                alt="Original Photo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Dividing Line */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="absolute top-0 bottom-0 w-0.5 bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)] pointer-events-none z-20"
            >
              {/* Draggable Knob */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-gray-900 shadow-2xl flex items-center justify-center border border-indigo-600 cursor-grab active:cursor-grabbing hover:scale-105 transition-transform">
                <div className="w-0.5 h-3.5 bg-indigo-600 mx-0.5 rounded-full" />
                <div className="w-0.5 h-3.5 bg-indigo-600 mx-0.5 rounded-full" />
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 z-20 pointer-events-none">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-black/80 backdrop-blur-md text-gray-200 border border-white/10 shadow-md">
                {beforeLabel}
              </span>
            </div>

            <div className="absolute top-4 right-4 z-20 pointer-events-none">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-indigo-600/90 backdrop-blur-md text-white border border-indigo-500/40 shadow-md flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {afterLabel}
              </span>
            </div>
          </div>
        )}

        {/* ============ MODE 2: SIDE BY SIDE ============ */}
        {viewMode === 'side-by-side' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full h-[460px] sm:h-[540px] p-2">
            <div className="relative rounded-xl overflow-hidden bg-[#0A0A0B] border border-[#222226] flex items-center justify-center">
              <img
                src={beforeUrl}
                alt="Before"
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${zoomLevel})` }}
                className="w-full h-full object-contain"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 text-gray-200 text-[10px] font-bold uppercase tracking-widest border border-white/10">
                {beforeLabel}
              </span>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-[#0A0A0B] border border-[#222226] flex items-center justify-center">
              <img
                src={afterUrl}
                alt="After"
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${zoomLevel})` }}
                className="w-full h-full object-contain"
              />
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300" />
                {afterLabel}
              </span>
            </div>
          </div>
        )}

        {/* ============ MODE 3: TOGGLE FLIP ============ */}
        {viewMode === 'toggle' && (
          <div className="relative w-full h-[460px] sm:h-[540px] flex items-center justify-center overflow-hidden">
            <img
              src={showOriginalInToggle ? beforeUrl : afterUrl}
              alt="Toggle View"
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${zoomLevel})` }}
              className="w-full h-full object-contain"
            />

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-black/80 backdrop-blur-md text-gray-200 border border-white/10">
                {showOriginalInToggle ? beforeLabel : afterLabel}
              </span>
            </div>

            {/* Toggle Switch Button */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
              <button
                onMouseDown={() => setShowOriginalInToggle(true)}
                onMouseUp={() => setShowOriginalInToggle(false)}
                onTouchStart={() => setShowOriginalInToggle(true)}
                onTouchEnd={() => setShowOriginalInToggle(false)}
                className="px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider bg-white text-gray-900 shadow-2xl hover:bg-gray-100 flex items-center gap-2 cursor-pointer select-none active:scale-95 transition-transform"
              >
                <Eye className="w-4 h-4 text-indigo-600" />
                <span>Hold to View Original</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons Bar */}
      <div className="mt-4 pt-4 border-t border-[#222226] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {onReset && (
            <button
              onClick={onReset}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-300 bg-[#16161A] hover:bg-white/5 border border-[#222226] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Position</span>
            </button>
          )}

          {onTryAnotherStyle && (
            <button
              onClick={onTryAnotherStyle}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-300 bg-[#16161A] hover:bg-white/5 border border-[#222226] flex items-center gap-1.5 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Try Another Style</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {onProcessAgain && (
            <button
              onClick={onProcessAgain}
              disabled={isProcessing}
              className="px-4 py-2 rounded-xl text-xs font-bold text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 flex items-center gap-1.5 cursor-pointer disabled:opacity-50 uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Process Again</span>
            </button>
          )}

          {onDownload && (
            <button
              onClick={onDownload}
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/25 border border-indigo-500/30 flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
            >
              <Download className="w-4 h-4" />
              <span>Download Enhanced Photo</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
