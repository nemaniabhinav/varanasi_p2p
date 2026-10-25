import React from 'react';
import {
  Sparkles,
  Search,
  Hand,
  Volume2,
  ShieldCheck,
  Languages,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface HeroSectionProps {
  onLaunchDemo: () => void;
  onScanPage: () => void;
  onOpenGestures: () => void;
}

export function HeroSection({ onLaunchDemo, onScanPage, onOpenGestures }: HeroSectionProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl p-6 md:p-8 border border-[#E8EAF2] shadow-sm mb-6 bg-pastel-gradient">
      {/* Decorative Pastel Background Blobs */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 rounded-full bg-[#E9DFFF]/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-10 w-64 h-64 rounded-full bg-[#DDF5E7]/60 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl">
        {/* Soft Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#C9D5FF] text-[#7764F7] text-xs font-bold mb-4 shadow-2xs backdrop-blur-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#7764F7]" />
          <span>AI Accessibility & Navigation Co-Pilot</span>
        </div>

        {/* Master Headline */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172B4D] tracking-tight leading-tight mb-3">
          Understand Any Page. <span className="text-[#7764F7]">Navigate Every Step.</span> Access the Digital World on Your Terms.
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-[#61718B] leading-relaxed mb-6 font-medium max-w-2xl">
          SignBridge Omni simplifies dense bureaucratic jargon into plain English and regional Indian languages, presents verified 3D Indian Sign Language (ISL) animations, and enables touch-free webcam gesture navigation with zero data leakage.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button
            onClick={onLaunchDemo}
            className="px-5 py-2.5 rounded-2xl bg-[#7764F7] hover:bg-[#6853F5] text-white font-bold text-xs shadow-md shadow-[#7764F7]/25 flex items-center gap-2 transition-all transform active:scale-95"
          >
            <span>Explore Scholarship Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onScanPage}
            className="px-5 py-2.5 rounded-2xl bg-white hover:bg-[#FFFBF7] text-[#172B4D] font-bold text-xs border border-[#E8EAF2] shadow-2xs flex items-center gap-2 transition-all"
          >
            <Search className="w-3.5 h-3.5 text-[#23BFA4]" />
            <span>Scan Page DOM</span>
          </button>

          <button
            onClick={onOpenGestures}
            className="px-4 py-2.5 rounded-2xl bg-[#DDF0FF] hover:bg-[#C9D5FF] text-[#172B4D] font-bold text-xs border border-[#C9D5FF] shadow-2xs flex items-center gap-1.5 transition-all"
          >
            <Hand className="w-3.5 h-3.5 text-[#7764F7]" />
            <span>Air-Touch Camera</span>
          </button>
        </div>

        {/* Feature Badges & Trust Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E8EAF2]/80">
          <div className="flex items-center gap-2 bg-white/70 px-2.5 py-1.5 rounded-xl border border-[#E8EAF2] text-[11px] font-semibold text-[#172B4D]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#23BFA4] shrink-0" />
            <span className="truncate">Zero Cloud Video</span>
          </div>

          <div className="flex items-center gap-2 bg-white/70 px-2.5 py-1.5 rounded-xl border border-[#E8EAF2] text-[11px] font-semibold text-[#172B4D]">
            <Languages className="w-3.5 h-3.5 text-[#7764F7] shrink-0" />
            <span className="truncate">TE / HI / TA / EN</span>
          </div>

          <div className="flex items-center gap-2 bg-white/70 px-2.5 py-1.5 rounded-xl border border-[#E8EAF2] text-[11px] font-semibold text-[#172B4D]">
            <Sparkles className="w-3.5 h-3.5 text-[#E6A23C] shrink-0" />
            <span className="truncate">3D ISL Avatar</span>
          </div>

          <div className="flex items-center gap-2 bg-white/70 px-2.5 py-1.5 rounded-xl border border-[#E8EAF2] text-[11px] font-semibold text-[#172B4D]">
            <Hand className="w-3.5 h-3.5 text-[#7764F7] shrink-0" />
            <span className="truncate">Pinch Air-Click</span>
          </div>
        </div>
      </div>
    </div>
  );
}
