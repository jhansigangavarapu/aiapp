import React from 'react';
import { PhotoAnalysis } from '../types';
import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Smile,
  Focus,
  Sun,
  Layers,
} from 'lucide-react';

interface ImageAnalyzerProps {
  analysis: PhotoAnalysis;
  onApplyRecommendedPreset: (presetId: string) => void;
}

export const ImageAnalyzer: React.FC<ImageAnalyzerProps> = ({
  analysis,
  onApplyRecommendedPreset,
}) => {
  // Score color helper
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400 bg-green-400/10 border-green-400/20';
    if (score >= 60) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
  };

  return (
    <div className="rounded-2xl bg-[#0F0F11] border border-[#222226] p-5 sm:p-6 shadow-xl space-y-5">
      {/* Top Header & Quality Metric */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#222226]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>AI Diagnostics</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-widest bg-green-400/10 text-green-400 border border-green-400/20">
                Verified
              </span>
            </h3>
            <p className="text-xs text-gray-400">
              Multi-modal visual inspection of clarity, noise, lighting, and composition
            </p>
          </div>
        </div>

        {/* Overall Quality Score Gauge */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest block">
              Quality Index
            </span>
            <span className="text-xs font-medium text-gray-300">
              {analysis.overallQualityScore >= 75 ? 'Good Clarity' : 'Needs Enhancement'}
            </span>
          </div>
          <div
            className={`px-3.5 py-1.5 rounded-xl border font-bold text-xl font-mono flex items-center gap-1 ${getScoreColor(
              analysis.overallQualityScore
            )}`}
          >
            <span>{analysis.overallQualityScore}</span>
            <span className="text-xs font-medium opacity-60">/100</span>
          </div>
        </div>
      </div>

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Face Status */}
        <div className="p-3 rounded-xl bg-[#16161A] border border-[#222226] flex items-center gap-2.5">
          <Smile className={`w-4 h-4 ${analysis.faceDetected ? 'text-indigo-400' : 'text-gray-500'}`} />
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Face Count</span>
            <span className="text-xs font-bold text-gray-200">
              {analysis.faceDetected ? `${analysis.faceCount} Subject${analysis.faceCount > 1 ? 's' : ''}` : 'No Face'}
            </span>
          </div>
        </div>

        {/* Blur Metric */}
        <div className="p-3 rounded-xl bg-[#16161A] border border-[#222226] flex items-center gap-2.5">
          <Focus className={`w-4 h-4 ${analysis.blurSeverity === 'none' ? 'text-green-400' : 'text-amber-400'}`} />
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Blur Level</span>
            <span className="text-xs font-bold text-gray-200 capitalize">
              {analysis.blurSeverity}
            </span>
          </div>
        </div>

        {/* Lighting Metric */}
        <div className="p-3 rounded-xl bg-[#16161A] border border-[#222226] flex items-center gap-2.5">
          <Sun className="w-4 h-4 text-amber-400" />
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Lighting</span>
            <span className="text-xs font-bold text-gray-200 capitalize">
              {analysis.lightingCondition.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Composition Score */}
        <div className="p-3 rounded-xl bg-[#16161A] border border-[#222226] flex items-center gap-2.5">
          <Layers className="w-4 h-4 text-purple-400" />
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Composition</span>
            <span className="text-xs font-bold text-gray-200">
              {analysis.compositionScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Summary Note */}
      {analysis.summary && (
        <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 leading-relaxed">
          <span className="font-bold text-indigo-300">AI Diagnostic Summary: </span>
          {analysis.summary}
        </div>
      )}

      {/* Detected Issues Checklist */}
      <div className="space-y-2.5">
        <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400">
          Detected Quality Attributes & Flaws
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {analysis.detectedIssues.map((issue) => (
            <div
              key={issue.id}
              className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                issue.positive
                  ? 'bg-green-500/10 border-green-500/20 text-green-300'
                  : issue.severity === 'high'
                  ? 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
              }`}
            >
              {issue.positive ? (
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    issue.severity === 'high' ? 'text-rose-400' : 'text-amber-400'
                  }`}
                />
              )}
              <div>
                <span className="font-bold block">{issue.title}</span>
                <p className="opacity-80 text-[11px] mt-0.5 leading-normal">{issue.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

