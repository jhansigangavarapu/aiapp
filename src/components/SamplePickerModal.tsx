import React from 'react';
import { SAMPLE_PHOTOS } from '../data/samples';
import { Sparkles, X, Wand2, ArrowRight } from 'lucide-react';

interface SamplePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSample: (sampleId: string) => void;
}

export const SamplePickerModal: React.FC<SamplePickerModalProps> = ({
  isOpen,
  onClose,
  onSelectSample,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="w-full max-w-3xl rounded-3xl bg-[#0F0F11] border border-[#222226] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-[#222226] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Choose a Curated Test Photo
              </h3>
              <p className="text-xs text-gray-400">
                Instant test with pre-diagnosed photo flaws and recommended presets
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

        {/* List of Samples */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SAMPLE_PHOTOS.map((sample) => (
            <div
              key={sample.id}
              onClick={() => {
                onSelectSample(sample.id);
                onClose();
              }}
              className="group rounded-2xl border border-[#222226] bg-[#16161A] overflow-hidden hover:border-indigo-500/50 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-44 bg-[#0A0A0B] overflow-hidden">
                <img
                  src={sample.originalUrl}
                  alt={sample.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/80 text-gray-200 text-[10px] font-mono font-bold uppercase tracking-widest border border-white/10">
                  {sample.tag}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h4 className="font-bold text-sm text-gray-200 group-hover:text-white transition-colors">
                  {sample.title}
                </h4>
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {sample.description}
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-[#222226]">
                  <span className="text-[11px] font-mono font-semibold text-indigo-400 uppercase tracking-wider">
                    Preset: {sample.recommendedPreset.replace('-', ' ')}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-300 group-hover:text-indigo-400 flex items-center gap-1">
                    Load <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
