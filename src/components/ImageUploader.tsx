import React, { useState, useRef, useCallback } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle, Sparkles, X, FileCheck, Wand2 } from 'lucide-react';
import { SAMPLE_PHOTOS } from '../data/samples';

interface ImageUploaderProps {
  onImageSelected: (imageData: {
    dataUrl: string;
    file?: File;
    name: string;
    size: number;
    dimensions: { width: number; height: number };
  }) => void;
  onTrySample: (sampleId: string) => void;
  isLoading?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageSelected,
  onTrySample,
  isLoading,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File) => {
    setErrorMessage(null);

    // Validate type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setErrorMessage('Please upload a JPG, JPEG, PNG, or WEBP image.');
      return;
    }

    // Validate size (max 25MB)
    const maxSize = 25 * 1024 * 1024;
    if (file.size > maxSize) {
      setErrorMessage('Image size exceeds 25MB. Please choose a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl) {
        setErrorMessage('Failed to read image data.');
        return;
      }

      // Calculate natural dimensions
      const img = new Image();
      img.onload = () => {
        onImageSelected({
          dataUrl,
          file,
          name: file.name,
          size: file.size,
          dimensions: { width: img.naturalWidth || img.width, height: img.naturalHeight || img.height },
        });
      };
      img.onerror = () => {
        setErrorMessage('Image appears corrupted or unreadable.');
      };
      img.src = dataUrl;
    };
    reader.onerror = () => {
      setErrorMessage('Error reading uploaded file.');
    };
    reader.readAsDataURL(file);
  }, [onImageSelected]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div id="upload-zone" className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* Upload Box */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`relative group rounded-3xl border-2 border-dashed transition-all duration-300 p-8 sm:p-12 text-center cursor-pointer overflow-hidden ${
          isDragOver
            ? 'border-indigo-500 bg-indigo-500/10 scale-[1.01] shadow-2xl shadow-indigo-500/20'
            : 'border-[#2A2A30] bg-[#0F0F11] hover:border-indigo-500/60 hover:bg-[#121216]'
        } shadow-xl`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          onChange={handleFileInputChange}
          className="hidden"
          id="photo-file-input"
        />

        {/* Ambient subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
          <div className="w-20 h-20 rounded-2xl bg-[#16161A] border border-[#222226] flex items-center justify-center group-hover:scale-110 group-hover:border-indigo-500/40 transition-transform duration-300 shadow-lg">
            <UploadCloud className="w-10 h-10 text-indigo-400" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Drag & Drop your photo here
            </h3>
            <p className="text-sm text-gray-400">
              or <span className="font-semibold text-indigo-400 underline underline-offset-2">browse files</span> from your device
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">
            <span className="px-2.5 py-1 rounded-md bg-[#16161A] border border-[#222226]">JPG</span>
            <span className="px-2.5 py-1 rounded-md bg-[#16161A] border border-[#222226]">PNG</span>
            <span className="px-2.5 py-1 rounded-md bg-[#16161A] border border-[#222226]">WEBP</span>
            <span className="text-gray-500">• MAX 25MB</span>
          </div>
        </div>
      </div>

      {/* Friendly Error Alert */}
      {errorMessage && (
        <div className="mt-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-between gap-3 text-rose-300 text-sm">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setErrorMessage(null);
            }}
            className="p-1 hover:bg-rose-500/20 rounded cursor-pointer text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Or Try Sample Photos Bar */}
      <div className="mt-8 pt-6 border-t border-[#222226]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300">
            <Wand2 className="w-4 h-4 text-indigo-400" />
            <span>Or test with curated sample photos:</span>
          </div>
          <span className="text-[10px] font-mono text-gray-500 hidden sm:inline">
            1-CLICK INSTANT AI ANALYSIS
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SAMPLE_PHOTOS.map((sample) => (
            <button
              key={sample.id}
              onClick={() => onTrySample(sample.id)}
              className="group p-2.5 rounded-xl bg-[#0F0F11] border border-[#222226] hover:border-indigo-500/40 text-left transition-all hover:bg-[#16161A] cursor-pointer flex items-center gap-2.5"
            >
              <img
                src={sample.originalUrl}
                alt={sample.title}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-lg object-cover bg-[#050506] group-hover:scale-105 transition-transform shrink-0"
              />
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-gray-200 group-hover:text-white truncate">
                  {sample.title}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 truncate">{sample.tag}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
