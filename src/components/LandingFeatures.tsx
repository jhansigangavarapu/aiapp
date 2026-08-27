import React, { useState } from 'react';
import {
  UploadCloud,
  Search,
  Sparkles,
  Download,
  Focus,
  Maximize2,
  Smile,
  History,
  Palette,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Tv,
  Feather,
  PenTool,
  Film,
  Camera,
  Layers,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface LandingFeaturesProps {
  onSelectPresetAndUpload: (presetId: string) => void;
  onTryExample: (sampleId: string) => void;
}

export const LandingFeatures: React.FC<LandingFeaturesProps> = ({
  onSelectPresetAndUpload,
  onTryExample,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedStylePreview, setSelectedStylePreview] = useState('anime');

  const faqs = [
    {
      q: 'What image formats are supported?',
      a: 'PhotoRevive AI supports JPG, JPEG, PNG, and WEBP formats up to 25MB per image. High-resolution photos from DSLR, mirrorless cameras, or smartphone scans are fully supported.',
    },
    {
      q: 'How large can my image be?',
      a: 'You can upload files up to 25MB with resolutions up to 8K. Our backend automatically optimizes processing buffers to guarantee ultra-crisp output.',
    },
    {
      q: 'Can blurry or camera-shaken photos be restored?',
      a: 'Yes! Our AI utilizes advanced blind deconvolution and high-frequency edge synthesis to eliminate motion blur, lens softness, and camera shake while recovering sharp eye reflections and hair contours.',
    },
    {
      q: 'Can I restore and colorize old damaged photos?',
      a: 'Absolutely. The Old Photo Restoration mode automatically repairs cracks, tears, silvering, dust specks, and paper stains, and can colorize black-and-white photos with historically authentic tones.',
    },
    {
      q: 'Can I transform photos into Anime, Watercolor, or Pencil sketches?',
      a: 'Yes, we provide 9 artistic transformation styles including Studio Ghibli/Makoto Shinkai-style Anime, Wet-on-Wet Watercolor, Graphite Sketch, Oil Impasto, and Hollywood Cinematic color grading.',
    },
    {
      q: 'Are my photos stored or used for AI training?',
      a: 'No. We respect your absolute privacy. Photos are processed in secure, ephemeral memory buffers and are never stored permanently, shared with third parties, or used for model training without explicit consent.',
    },
    {
      q: 'How long does processing take?',
      a: 'Most restorations complete in 1 to 3 seconds thanks to optimized parallel neural compute pipelines.',
    },
  ];

  const creativeStyles = [
    {
      id: 'anime',
      name: 'Anime Style',
      icon: Tv,
      tag: 'Ghibli & Shinkai Aesthetic',
      desc: 'Clean vector lineart, radiant eyes, and painterly sky lighting.',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      presetId: 'anime-style',
    },
    {
      id: 'watercolor',
      name: 'Watercolor',
      icon: Feather,
      tag: 'Soft Fluid Washes',
      desc: 'Translucent pigments, delicate paper bleeds, and organic deckled edges.',
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      presetId: 'watercolor-style',
    },
    {
      id: 'sketch',
      name: 'Pencil Sketch',
      icon: PenTool,
      tag: 'Fine Graphite Shading',
      desc: 'Hand-drawn cross-hatching, charcoal textures, and contour precision.',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      presetId: 'pencil-sketch',
    },
    {
      id: 'cinematic',
      name: 'Cinematic 35mm',
      icon: Film,
      tag: 'Hollywood Teal & Amber',
      desc: 'Anamorphic lens flares, moody lighting, and wide dynamic range.',
      img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
      presetId: 'cinematic-photo',
    },
    {
      id: 'vintage',
      name: 'Vintage 1970s',
      icon: Camera,
      tag: 'Warm Analog Film',
      desc: 'Authentic Kodachrome warmth, gentle halation, and analog grain.',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      presetId: 'vintage-style',
    },
    {
      id: 'cartoon',
      name: 'Cartoon 3D',
      icon: Sparkles,
      tag: 'Animated Feature Movie',
      desc: 'Smooth animated surfaces, expressive eyes, and warm studio charm.',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      presetId: 'cartoon-style',
    },
  ];

  return (
    <div className="space-y-24 py-12">
      {/* ================= 1. HOW IT WORKS ================= */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Streamlined Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            How PhotoRevive AI Works
          </h2>
          <p className="text-gray-400 mt-3 text-base">
            Transform any photo in four simple, automated steps with our identity-preserving neural engine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Step 1 */}
          <div className="p-6 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold text-lg mb-4">
              <UploadCloud className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-indigo-400">STEP 01</span>
            <h3 className="text-lg font-bold text-white mt-1">Upload Photo</h3>
            <p className="text-sm text-gray-400 mt-2">
              Drag & drop any vintage, blurry, damaged, or low-res portrait in JPG, PNG, or WEBP.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center font-bold text-lg mb-4">
              <Search className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-purple-400">STEP 02</span>
            <h3 className="text-lg font-bold text-white mt-1">AI Diagnostics</h3>
            <p className="text-sm text-gray-400 mt-2">
              Vision models analyze blur severity, sensor noise, lighting flaws, scratches, and facial landmarks.
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 flex items-center justify-center font-bold text-lg mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-pink-400">STEP 03</span>
            <h3 className="text-lg font-bold text-white mt-1">Enhance & Style</h3>
            <p className="text-sm text-gray-400 mt-2">
              Choose from 30+ tailored presets or 1-click apply smart recommendations with identity preservation.
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-lg mb-4">
              <Download className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400">STEP 04</span>
            <h3 className="text-lg font-bold text-white mt-1">Compare & Download</h3>
            <p className="text-sm text-gray-400 mt-2">
              Inspect with our interactive slider, zoom to micro-details, and download in full resolution.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 2. CORE FEATURES ================= */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Engineered For Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Commercial-Grade AI Photo Suite
          </h2>
          <p className="text-gray-400 mt-3 text-base">
            Every feature is purpose-built to deliver photographic perfection without artificial distortion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-7 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mb-5">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">AI Photo Restoration</h3>
            <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
              Repair physical creases, tears, scan scratches, and chemical silvering on antique family prints while
              rebuilding accurate period colors.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-7 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center mb-5">
              <Focus className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Blind Deblur & Motion Fix</h3>
            <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
              Deconvolve directional motion blur and shutter shake. Recalculate true point spread function to refocus
              soft faces and fine elements.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-7 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-5">
              <Maximize2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">HD Detail Synthesis</h3>
            <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
              Upscale low-resolution photos to crisp high-definition. Synthesize realistic fabric weaves, hair strands,
              and background architecture.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-7 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center mb-5">
              <Smile className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Portrait Clarification</h3>
            <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
              Enhance iris catchlights, lip texture, and skin pores while strictly avoiding plastic smoothing or
              artificial model replacement.
            </p>
          </div>

          {/* Card 5 */}
          <div className="p-7 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 flex items-center justify-center mb-5">
              <Palette className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Creative AI Art Styles</h3>
            <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
              Transform portraits into Anime, Watercolor, Graphite Sketch, Impasto Oil, and Cinematic stills while
              keeping subject resemblance intact.
            </p>
          </div>

          {/* Card 6 */}
          <div className="p-7 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center mb-5">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Custom Frames & Captions</h3>
            <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
              Mount your revived photos in classic Polaroid borders with handwritten captions, 35mm film perforations,
              or gilded museum frames.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 3. BEFORE / AFTER SHOWCASE ================= */}
      <section id="showcase" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Real Transformations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Before & After Showcase
          </h2>
          <p className="text-gray-400 mt-3 text-base">
            Click any showcase example to instantly load and test with full AI diagnostics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Showcase Item 1 */}
          <div
            onClick={() => onTryExample('sample-vintage-portrait')}
            className="group rounded-2xl overflow-hidden bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden bg-[#0A0A0B]">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=90"
                alt="Vintage Restoration Before/After"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 text-gray-200 text-[10px] font-mono font-bold uppercase border border-white/10">
                Vintage 1950s
              </div>
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-amber-500/90 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                Restored & Colorized
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-bold text-white text-base group-hover:text-indigo-400 transition-colors">
                Antique Studio Portrait
              </h4>
              <p className="text-xs text-gray-400 mt-1">
                Repaired paper cracks, scratched emulsion, and faded silver dye layers.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-indigo-400">
                <span>Try this example</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Showcase Item 2 */}
          <div
            onClick={() => onTryExample('sample-blurry-portrait')}
            className="group rounded-2xl overflow-hidden bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden bg-[#0A0A0B]">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=90"
                alt="Deblur Before/After"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 text-gray-200 text-[10px] font-mono font-bold uppercase border border-white/10">
                Severe Motion Blur
              </div>
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-indigo-600/90 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                Deblurred & Focused
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-bold text-white text-base group-hover:text-indigo-400 transition-colors">
                Motion Blurry Outdoor Shot
              </h4>
              <p className="text-xs text-gray-400 mt-1">
                Recovered sharp iris catchlights, facial contours, and background separation.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-indigo-400">
                <span>Try this example</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Showcase Item 3 */}
          <div
            onClick={() => onTryExample('sample-lowlight-portrait')}
            className="group rounded-2xl overflow-hidden bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden bg-[#0A0A0B]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=90"
                alt="Studio Lighting Before/After"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 text-gray-200 text-[10px] font-mono font-bold uppercase border border-white/10">
                Low Light & Noise
              </div>
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-purple-600/90 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                Studio Relit 4K
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-bold text-white text-base group-hover:text-indigo-400 transition-colors">
                Low-Light Studio Portrait
              </h4>
              <p className="text-xs text-gray-400 mt-1">
                Cleaned sensor chroma noise and applied balanced Rembrandt softbox lighting.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-indigo-400">
                <span>Try this example</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. CREATIVE STYLES SHOWCASE ================= */}
      <section id="creative-styles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Creative Transformations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Transform Photos into Artworks
          </h2>
          <p className="text-gray-400 mt-3 text-base">
            Keep your true facial resemblance while exploring master-crafted artistic styles.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {creativeStyles.map((style) => {
            const Icon = style.icon;
            return (
              <div
                key={style.id}
                onClick={() => onSelectPresetAndUpload(style.presetId)}
                className="group relative p-4 rounded-2xl bg-[#0F0F11] border border-[#222226] shadow-xs hover:border-indigo-500/50 transition-all cursor-pointer text-center flex flex-col items-center justify-between"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm text-gray-200 group-hover:text-white">{style.name}</h4>
                <p className="text-[11px] text-gray-400 mt-1 line-clamp-2">{style.tag}</p>
                <span className="mt-3 text-[11px] font-bold font-mono text-indigo-400 uppercase tracking-wider group-hover:underline">
                  Apply Style →
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= 5. PRIVACY & SECURITY BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0F0F11] via-[#16161A] to-[#0A0A0B] border border-[#222226] shadow-xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>100% Secure & Confidential Processing</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Your Personal Photos Stay Strictly Private
              </h3>
              <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
                Your photos are processed securely in temporary server memory buffers and are never retained, sold, or
                used for AI model training without your permission.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>No Permanent Image Storage</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>SSL / TLS End-to-End Encryption</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>Local Browser History Storage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. FAQ ACCORDION ================= */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Got Questions? We’ve Got Answers
          </h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[#222226] bg-[#0F0F11] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left font-bold text-gray-200 flex items-center justify-between gap-4 hover:bg-[#16161A] cursor-pointer"
                >
                  <span className="text-base">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-indigo-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-gray-400 leading-relaxed border-t border-[#222226]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
