import React from 'react';
import { ProcessedImage } from '../types';
import {
  History,
  X,
  Trash2,
  Download,
  ExternalLink,
  Sparkles,
  Calendar,
  Layers,
} from 'lucide-react';

interface GalleryProps {
  isOpen: boolean;
  onClose: () => void;
  creations: ProcessedImage[];
  onSelectCreation: (creation: ProcessedImage) => void;
  onDeleteCreation: (id: string) => void;
  onClearAll: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({
  isOpen,
  onClose,
  creations,
  onSelectCreation,
  onDeleteCreation,
  onClearAll,
}) => {
  if (!isOpen) return null;

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || 'photorevive-enhanced.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="w-full max-w-3xl rounded-3xl bg-[#0F0F11] border border-[#222226] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-[#222226] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>My Saved Creations</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#16161A] text-gray-300 border border-[#222226]">
                  {creations.length}
                </span>
              </h3>
              <p className="text-xs text-gray-400">
                Your enhanced photos saved locally in this browser session
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {creations.length > 0 && (
              <button
                onClick={onClearAll}
                className="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 cursor-pointer flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {creations.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-[#16161A] border border-[#222226] text-gray-500 flex items-center justify-center mx-auto">
                <History className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-gray-200">No creations saved yet</h4>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Upload and enhance any photo to save and compare your transformations here anytime.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {creations.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-[#16161A] border border-[#222226] overflow-hidden hover:border-indigo-500/50 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div
                    onClick={() => {
                      onSelectCreation(item);
                      onClose();
                    }}
                    className="relative h-44 bg-[#0A0A0B] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.enhancedUrl}
                      alt="Creation"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-indigo-600/90 text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                      {item.presetId.replace('-', ' ')}
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/80 text-gray-200 text-[10px] font-mono border border-white/10">
                      {item.dimensions?.width}x{item.dimensions?.height}
                    </div>
                  </div>

                  <div className="p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                      <span>{Math.round(item.durationMs / 100) / 10}s</span>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-[#222226]">
                      <button
                        onClick={() => {
                          onSelectCreation(item);
                          onClose();
                        }}
                        className="text-xs font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer flex items-center gap-1 uppercase tracking-wider"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Inspect in Slider</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => downloadImage(item.enhancedUrl, `photorevive-${item.presetId}.png`)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                          title="Download Image"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteCreation(item.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
