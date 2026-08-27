export interface DetectedIssue {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  positive?: boolean;
}

export interface PhotoAnalysis {
  faceDetected: boolean;
  faceCount: number;
  blurSeverity: 'none' | 'slight' | 'moderate' | 'severe';
  noiseLevel: 'low' | 'medium' | 'high';
  lightingCondition: 'well-lit' | 'underexposed' | 'overexposed' | 'low-contrast' | 'uneven';
  resolutionQuality: 'high' | 'medium' | 'low' | 'very-low';
  isOldPhoto: boolean;
  hasScratchesOrDust: boolean;
  colorCondition: 'vibrant' | 'natural' | 'faded' | 'monochrome' | 'tinted';
  compositionScore: number; // 0 - 100
  overallQualityScore: number; // 0 - 100
  detectedIssues: DetectedIssue[];
  summary: string;
  recommendedPresetIds: string[];
}

export type PresetCategory = 'basic' | 'portrait' | 'restoration' | 'creative' | 'frames';

export interface EnhancementPreset {
  id: string;
  name: string;
  category: PresetCategory;
  iconName: string;
  badge?: string;
  shortDescription: string;
  detailedDescription: string;
  defaultPrompt: string;
  accentColor: string;
  frameType?: 'classic' | 'polaroid' | 'vintage' | 'film' | 'minimal' | 'birthday' | 'wedding';
}

export interface EnhancementOptions {
  presetId: string;
  identityPreservation?: number; // 0 - 100
  intensity?: number; // 0 - 100
  denoiseStrength?: number; // 0 - 100
  sharpness?: number; // 0 - 100
  sharpnessBoost?: number; // 0 - 100
  lightingCorrection?: number; // 0 - 100
  customPrompt?: string;
  selectedFrame?: string;
  frameCaption?: string;
  aspectRatio?: '1:1' | '3:4' | '4:3' | '16:9' | '9:16' | 'original';
}

export interface ProcessedImage {
  id: string;
  originalName?: string;
  originalUrl: string;
  originalSize?: number;
  originalDimensions?: { width: number; height: number };
  enhancedUrl: string;
  presetId: string;
  presetName?: string;
  category?: PresetCategory;
  createdAt?: string;
  timestamp: number;
  processingDurationMs?: number;
  durationMs: number;
  dimensions?: { width: number; height: number };
  analysis?: PhotoAnalysis;
  usedPrompt?: string;
  options: EnhancementOptions;
}

export interface SamplePhoto {
  id: string;
  title: string;
  tag: string;
  description: string;
  originalUrl: string;
  enhancedUrl: string;
  recommendedPreset: string;
  analysis: PhotoAnalysis;
}

export interface ProcessingStep {
  step: number;
  total: number;
  message: string;
  subtext: string;
  percent: number;
}
