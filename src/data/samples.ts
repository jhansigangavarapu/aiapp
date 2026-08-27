import { SamplePhoto } from '../types';

export const SAMPLE_PHOTOS: SamplePhoto[] = [
  {
    id: 'sample-vintage-portrait',
    title: 'Vintage 1950s Portrait',
    tag: 'Restoration & Colorization',
    description: 'Scratched, faded black-and-white family studio portrait from 1952 with dust specks and soft focus.',
    originalUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=40&sepia=100&blur=2',
    enhancedUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=95',
    recommendedPreset: 'old-photo-restoration',
    analysis: {
      faceDetected: true,
      faceCount: 1,
      blurSeverity: 'moderate',
      noiseLevel: 'high',
      lightingCondition: 'underexposed',
      resolutionQuality: 'low',
      isOldPhoto: true,
      hasScratchesOrDust: true,
      colorCondition: 'faded',
      compositionScore: 88,
      overallQualityScore: 42,
      detectedIssues: [
        { id: '1', title: 'Face Detected', severity: 'low', description: 'Single subject identified with good centering and clear profile.', positive: true },
        { id: '2', title: 'Vintage Degradation & Fading', severity: 'high', description: 'Physical chemical fading and loss of pigment contrast.' },
        { id: '3', title: 'Surface Scratches & Film Dust', severity: 'medium', description: 'Multiple linear scratches and speckling across subject chest and background.' },
        { id: '4', title: 'Optical Softness', severity: 'medium', description: 'Loss of high-frequency focus on iris and hair contours.' }
      ],
      summary: 'Vintage monochrome portrait showing moderate silver fading, surface scratches, and soft optical focus. Excellent restoration candidate for Scratch Removal, Colorization, and Face Clarification.',
      recommendedPresetIds: ['old-photo-restoration', 'photo-colorization', 'face-enhancement', 'scratch-dust-removal', 'hd-upscale']
    }
  },
  {
    id: 'sample-blurry-portrait',
    title: 'Motion Blurry Outdoor Shot',
    tag: 'Deblur & Sharpen',
    description: 'Handshake motion blur and low light shot resulting in soft eyes and noisy shadows.',
    originalUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=35&blur=5',
    enhancedUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=95',
    recommendedPreset: 'sharpen-deblur',
    analysis: {
      faceDetected: true,
      faceCount: 1,
      blurSeverity: 'severe',
      noiseLevel: 'medium',
      lightingCondition: 'well-lit',
      resolutionQuality: 'medium',
      isOldPhoto: false,
      hasScratchesOrDust: false,
      colorCondition: 'natural',
      compositionScore: 92,
      overallQualityScore: 51,
      detectedIssues: [
        { id: '1', title: 'Strong Composition', severity: 'low', description: 'Balanced rule-of-thirds framing with pleasing natural background bokeh.', positive: true },
        { id: '2', title: 'Camera Motion Blur', severity: 'high', description: 'Significant horizontal camera movement causing smear across facial features.' },
        { id: '3', title: 'Soft Eye & Eyelash Focus', severity: 'high', description: 'Iris catchlights smeared by shutter drag.' },
        { id: '4', title: 'Shadow Chrominance Noise', severity: 'low', description: 'Minor color noise in neck and collar shadow folds.' }
      ],
      summary: 'Severe directional camera motion blur masking subject facial clarity. Prime candidate for AI Blind Deblur, Eye Sharpening, and HD Detail Upscaling.',
      recommendedPresetIds: ['sharpen-deblur', 'face-enhancement', 'professional-portrait', 'hd-upscale', 'auto-enhance']
    }
  },
  {
    id: 'sample-lowlight-portrait',
    title: 'Low-Light Grainy Studio',
    tag: 'Lighting & Denoise',
    description: 'Severely underexposed portrait with heavy ISO grain and blocked shadow details.',
    originalUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=35',
    enhancedUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=95',
    recommendedPreset: 'improve-lighting',
    analysis: {
      faceDetected: true,
      faceCount: 1,
      blurSeverity: 'slight',
      noiseLevel: 'high',
      lightingCondition: 'underexposed',
      resolutionQuality: 'medium',
      isOldPhoto: false,
      hasScratchesOrDust: false,
      colorCondition: 'natural',
      compositionScore: 95,
      overallQualityScore: 58,
      detectedIssues: [
        { id: '1', title: 'Face Detected', severity: 'low', description: 'High-contrast portrait composition with striking subject gaze.', positive: true },
        { id: '2', title: 'Heavy ISO Digital Noise', severity: 'high', description: 'Sensor grain and chroma speckles in underexposed shadow regions.' },
        { id: '3', title: 'Blocked Shadow Midtones', severity: 'medium', description: 'Subject hair and attire lost in black crush.' },
        { id: '4', title: 'Uneven Key Light Falloff', severity: 'medium', description: 'Harsh contrast between highlighted cheek and shaded jawline.' }
      ],
      summary: 'High-ISO grain and underexposed dynamic range suppressing vibrant details. Ideal for AI Relighting, Shadow Recovery, and Noise Reduction.',
      recommendedPresetIds: ['improve-lighting', 'noise-reduction', 'studio-lighting', 'clean-soft-portrait', 'cinematic-photo']
    }
  },
  {
    id: 'sample-artistic-landscape',
    title: 'Sunny Scenic Memory',
    tag: 'Creative Stylization',
    description: 'High-resolution vacation portrait ready for artistic transformations like Anime or Watercolor.',
    originalUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=60',
    enhancedUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=95',
    recommendedPreset: 'anime-style',
    analysis: {
      faceDetected: true,
      faceCount: 1,
      blurSeverity: 'none',
      noiseLevel: 'low',
      lightingCondition: 'well-lit',
      resolutionQuality: 'high',
      isOldPhoto: false,
      hasScratchesOrDust: false,
      colorCondition: 'vibrant',
      compositionScore: 96,
      overallQualityScore: 89,
      detectedIssues: [
        { id: '1', title: 'Pristine Input Quality', severity: 'low', description: 'Excellent sharpness, crisp focus, and vibrant natural lighting.', positive: true },
        { id: '2', title: 'Clear Subject Identity', severity: 'low', description: 'Distinct facial features and expression well-suited for stylized transformations.', positive: true },
        { id: '3', title: 'Minor Highlight Clipping', severity: 'low', description: 'Slightly bright sunlight reflection on cheekbone.' }
      ],
      summary: 'High-fidelity portrait with crisp resolution and vivid colors. Perfect canvas for creative stylizations (Anime, Watercolor, Oil Painting) or Studio enhancement.',
      recommendedPresetIds: ['anime-style', 'watercolor-style', 'cinematic-photo', 'professional-portrait', 'frame-polaroid']
    }
  }
];
