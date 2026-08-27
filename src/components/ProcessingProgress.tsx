import React from 'react';
import { Sparkles, Loader2, ShieldCheck, Zap } from 'lucide-react';

interface ProcessingProgressProps {
  percent: number;
  message: string;
  presetName?: string;
}

export const ProcessingProgress: React.FC<ProcessingProgressProps> = ({
  percent,
  message,
  presetName,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto my-8 p-8 rounded-3xl bg-[#0F0F11] border border-[#222226] shadow-2xl space-y-6 text-center relative overflow-hidden">
      {/* Background glowing sweep */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Center Spinner Icon */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/20">
          <div className="w-full h-full bg-[#0A0A0B] rounded-[14px] flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-amber-300 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
        </div>

        <div className="mt-4 space-y-1">
          <h3 className="text-xl font-bold text-white">
            AI Enhancing Your Photo...
          </h3>
          {presetName && (
            <p className="text-xs font-mono font-semibold text-indigo-400">
              Applying Preset: <span className="text-white underline decoration-indigo-400">{presetName}</span>
            </p>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative z-10 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-gray-300">
          <span className="flex items-center gap-1.5 text-indigo-400 font-mono">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>{message || 'Processing image...'}</span>
          </span>
          <span className="font-mono text-sm text-indigo-400 font-bold">{percent}%</span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-[#16161A] overflow-hidden p-0.5 border border-[#222226]">
          <div
            style={{ width: `${percent}%` }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-400 shadow-sm transition-all duration-300 ease-out"
          />
        </div>
      </div>

      {/* Identity Shield Assurance note */}
      <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
        <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
        <span>Facial Identity Shield Active: Retaining 100% natural features</span>
      </div>
    </div>
  );
};
