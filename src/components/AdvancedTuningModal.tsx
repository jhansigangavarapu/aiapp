import React from 'react';
import { EnhancementOptions } from '../types';
import {
  Sliders,
  ShieldCheck,
  Sparkles,
  RotateCcw,
  X,
  Wand2,
  Info,
  Type,
  Sun,
  Focus,
  Droplets,
} from 'lucide-react';

interface AdvancedTuningModalProps {
  isOpen: boolean;
  onClose: () => void;
  options: EnhancementOptions;
  onChangeOptions: (options: EnhancementOptions) => void;
  onApply: () => void;
  isProcessing?: boolean;
}

export const AdvancedTuningModal: React.FC<AdvancedTuningModalProps> = ({
  isOpen,
  onClose,
  options,
  onChangeOptions,
  onApply,
  isProcessing,
}) => {
  if (!isOpen) return null;

  const handleReset = () => {
    onChangeOptions({
      ...options,
      intensity: 85,
      identityPreservation: 95,
      denoiseStrength: 70,
      sharpness: 80,
      lightingCorrection: 75,
      customPrompt: '',
      frameCaption: '',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-3xl bg-[#0F0F11] border border-[#222226] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#222226] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Advanced Neural Parameter Tuning
              </h3>
              <p className="text-xs text-gray-400">
                Fine-tune identity preservation, clarity strength, and custom directives
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Identity Shield Highlight */}
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-indigo-200">
                  Identity Shield Preservation
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-indigo-400">
                {options.identityPreservation ?? 95}%
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={options.identityPreservation ?? 95}
              onChange={(e) =>
                onChangeOptions({
                  ...options,
                  identityPreservation: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-indigo-500 cursor-pointer"
            />
            <p className="text-[11px] text-indigo-300/80 leading-normal">
              High values strictly preserve authentic facial anatomy, eye shapes, age marks, and nose geometry without
              artificial distortion.
            </p>
          </div>

          {/* Enhancement Intensity */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-300">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Overall Enhancement Strength</span>
              </span>
              <span className="font-mono text-indigo-400">
                {options.intensity ?? 85}%
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={options.intensity ?? 85}
              onChange={(e) =>
                onChangeOptions({
                  ...options,
                  intensity: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          {/* Sharpness & Deblur */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-300">
              <span className="flex items-center gap-1.5">
                <Focus className="w-3.5 h-3.5 text-blue-400" />
                <span>Sharpness & Edge Recovery</span>
              </span>
              <span className="font-mono text-indigo-400">
                {options.sharpness ?? 80}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={options.sharpness ?? 80}
              onChange={(e) =>
                onChangeOptions({
                  ...options,
                  sharpness: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          {/* Denoise Level */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-300">
              <span className="flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                <span>Noise & Grain Suppression</span>
              </span>
              <span className="font-mono text-indigo-400">
                {options.denoiseStrength ?? 70}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={options.denoiseStrength ?? 70}
              onChange={(e) =>
                onChangeOptions({
                  ...options,
                  denoiseStrength: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          {/* Lighting & Contrast */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-300">
              <span className="flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Lighting Correction / Shadow Lift</span>
              </span>
              <span className="font-mono text-indigo-400">
                {options.lightingCorrection ?? 75}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={options.lightingCorrection ?? 75}
              onChange={(e) =>
                onChangeOptions({
                  ...options,
                  lightingCorrection: parseInt(e.target.value, 10),
                })
              }
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          {/* Custom Frame Caption */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-purple-400" />
              <span>Frame Caption (For Polaroid & Frame Modes)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Summer Vacation, 1984"
              value={options.frameCaption || ''}
              onChange={(e) =>
                onChangeOptions({
                  ...options,
                  frameCaption: e.target.value,
                })
              }
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#16161A] border border-[#222226] text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Custom AI Prompt Override */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
              <Wand2 className="w-3.5 h-3.5 text-pink-400" />
              <span>Custom AI Guidance (Optional)</span>
            </label>
            <textarea
              rows={2}
              placeholder="e.g., Soft golden hour light from the left, enhance catchlight in eyes..."
              value={options.customPrompt || ''}
              onChange={(e) =>
                onChangeOptions({
                  ...options,
                  customPrompt: e.target.value,
                })
              }
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#16161A] border border-[#222226] text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 border-t border-[#222226] flex items-center justify-between bg-[#0A0A0B]">
          <button
            onClick={handleReset}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white hover:bg-white/5 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/5 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onClose();
                onApply();
              }}
              disabled={isProcessing}
              className="px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Apply & Regenerate</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
