import React from 'react';
import { Sparkles, History, Image as ImageIcon, Wand2 } from 'lucide-react';

interface HeaderProps {
  onOpenGallery: () => void;
  onOpenSamplePicker: () => void;
  onScrollToSection: (sectionId: string) => void;
  creationsCount: number;
  hasActiveImage: boolean;
  onNewUpload: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenGallery,
  onOpenSamplePicker,
  onScrollToSection,
  creationsCount,
  hasActiveImage,
  onNewUpload,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#222226] bg-[#0F0F11]/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <div
          onClick={() => onScrollToSection('hero')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            <div className="w-4 h-4 bg-white rounded-full opacity-90 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-white">
                PhotoRevive<span className="text-indigo-400">AI</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-gray-500 font-medium hidden sm:block tracking-wide">
              Neural Photo Restoration Studio
            </p>
          </div>
        </div>

        {/* Navigation links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-semibold text-gray-400">
          <button
            onClick={() => onScrollToSection('how-it-works')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Workflow
          </button>
          <button
            onClick={() => onScrollToSection('features')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Capabilities
          </button>
          <button
            onClick={() => onScrollToSection('showcase')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Showcase
          </button>
          <button
            onClick={() => onScrollToSection('creative-styles')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Styles
          </button>
          <button
            onClick={() => onScrollToSection('faq')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Try an Example */}
          <button
            id="header-try-examples-btn"
            onClick={onOpenSamplePicker}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl text-gray-300 bg-[#16161A] hover:bg-white/5 border border-[#222226] hover:border-indigo-500/30 transition-all cursor-pointer"
            title="Try with curated example photos"
          >
            <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Examples</span>
            <span className="sm:hidden">Samples</span>
          </button>

          {/* My Creations */}
          <button
            id="header-gallery-btn"
            onClick={onOpenGallery}
            className="relative flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl text-gray-300 bg-[#16161A] hover:bg-white/5 border border-[#222226] hover:border-indigo-500/30 transition-all cursor-pointer"
            title="View your saved creations"
          >
            <History className="w-3.5 h-3.5 text-gray-400" />
            <span className="hidden sm:inline">Creations</span>
            {creationsCount > 0 && (
              <span className="flex items-center justify-center px-1.5 py-0.2 text-[10px] font-mono font-bold text-white bg-indigo-600 rounded-full">
                {creationsCount}
              </span>
            )}
          </button>

          {/* Upload / New Photo CTA */}
          {hasActiveImage ? (
            <button
              id="header-new-upload-btn"
              onClick={onNewUpload}
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 border border-indigo-500/30 transition-all cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>New Photo</span>
            </button>
          ) : (
            <button
              id="header-upload-btn"
              onClick={() => onScrollToSection('upload-zone')}
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 border border-indigo-500/30 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>Upload Photo</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

