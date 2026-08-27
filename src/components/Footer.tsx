import React from 'react';
import { Sparkles, ShieldCheck, Heart, Github, Globe } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection }) => {
  return (
    <footer className="border-t border-[#222226] bg-[#0A0A0B] transition-colors pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#222226]">
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-xs">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <span className="font-bold text-lg text-white">
                PhotoRevive <span className="text-indigo-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Professional-grade multi-modal AI photo restoration, blind deblurring, portrait enhancement, and creative
              transformations with uncompromising identity fidelity.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20">
              <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
              <span>Zero data retention • Ephemeral compute buffers</span>
            </div>
          </div>

          {/* Col 2: Features */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-300">
              Restoration Tools
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button
                  onClick={() => onScrollToSection('features')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  Blind Deblur & Motion Fix
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('features')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  Portrait Identity Clarifier
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('features')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  Vintage Print Inpainting
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('features')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  4K Micro Detail Upscaling
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Styles & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-300">
              Creative Styles
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button
                  onClick={() => onScrollToSection('creative-styles')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  Anime & Studio Ghibli
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('creative-styles')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  Wet Watercolor Washes
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('creative-styles')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  Graphite Pencil Sketch
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('faq')}
                  className="hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  Privacy Guarantee & FAQ
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <p>© {new Date().getFullYear()} PhotoRevive AI. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Powered by Multi-modal AI Vision & Deep Neural Synthesis</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
