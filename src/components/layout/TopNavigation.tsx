import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Languages,
  StopCircle,
  Menu,
  X,
  Compass,
  FileCheck2,
  Hand,
  Settings,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { SupportedLanguage } from '../../types';
import { SUPPORTED_LANGUAGES } from '../../modules/language/languageService';

interface TopNavigationProps {
  currentLang: SupportedLanguage;
  onSelectLang: (lang: SupportedLanguage) => void;
  onOpenPrivacyModal: () => void;
  onLaunchWizard: () => void;
  onEmergencyStop: () => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

export function TopNavigation({
  currentLang,
  onSelectLang,
  onOpenPrivacyModal,
  onLaunchWizard,
  onEmergencyStop,
  activeView,
  setActiveView
}: TopNavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'demo', label: 'Scholarship Demo' },
    { id: 'scanner', label: 'Page Scanner' },
    { id: 'gestures', label: 'Air-Touch Gestures' },
    { id: 'avatar', label: '3D ISL Studio' },
    { id: 'extension', label: 'Extension' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E8EAF2] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7764F7] to-[#C9D5FF] flex items-center justify-center text-white font-extrabold text-base shadow-sm shadow-[#7764F7]/25">
            SB
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-[#172B4D]">
                SignBridge <span className="text-[#7764F7]">Omni</span>
              </span>
              <span className="hidden sm:inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#E9DFFF] text-[#7764F7] border border-[#C9D5FF]">
                Co-Pilot MVP
              </span>
            </div>
            <p className="text-[11px] text-[#61718B] hidden md:block">
              Privacy-First AI Accessibility Platform
            </p>
          </div>
        </div>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#FFFBF7] p-1.5 rounded-2xl border border-[#E8EAF2]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveView(link.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeView === link.id
                  ? 'bg-white text-[#7764F7] shadow-xs border border-[#E8EAF2]'
                  : 'text-[#61718B] hover:text-[#172B4D] hover:bg-white/60'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Regional Language Selector */}
          <div className="hidden sm:flex items-center gap-1 bg-[#FFFBF7] border border-[#E8EAF2] rounded-xl p-1">
            <Languages className="w-3.5 h-3.5 text-[#7764F7] ml-1.5" />
            <select
              value={currentLang}
              onChange={(e) => onSelectLang(e.target.value as SupportedLanguage)}
              aria-label="Select Regional Language"
              className="bg-transparent text-xs font-semibold text-[#172B4D] py-1 px-1.5 focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          {/* Privacy Firewall Badge / Button */}
          <button
            onClick={onOpenPrivacyModal}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-[#DDF5E7] text-[#147D6F] border border-[#23BFA4]/30 hover:bg-[#D4F3E1] transition-colors shadow-2xs"
            title="Open Zero-Knowledge Privacy Vault Inspector"
          >
            <ShieldCheck className="w-4 h-4 text-[#23BFA4]" />
            <span className="hidden md:inline">Vault Protected</span>
          </button>

          {/* Quick Wizard CTA */}
          <button
            onClick={onLaunchWizard}
            className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-[#7764F7] hover:bg-[#6853F5] text-white shadow-sm shadow-[#7764F7]/25 transition-all transform active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">Guide Me</span>
          </button>

          {/* Emergency Stop Switch */}
          <button
            onClick={onEmergencyStop}
            title="Emergency Halt: Stop all speech & gestures"
            className="p-2 rounded-xl bg-[#FFE8D8] text-[#E6A23C] hover:bg-[#FFDFC9] border border-[#FFE8D8] transition-colors"
          >
            <StopCircle className="w-4 h-4 text-[#D95765]" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#FFFBF7] border border-[#E8EAF2] text-[#61718B] hover:text-[#172B4D]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#172B4D]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E8EAF2] px-4 py-3 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-[#E8EAF2]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveView(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 rounded-xl text-left text-xs font-semibold ${
                  activeView === link.id
                    ? 'bg-[#E9DFFF] text-[#7764F7]'
                    : 'text-[#61718B] hover:bg-[#FFFBF7]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-[#61718B]">Language:</span>
            <div className="flex gap-1">
              {SUPPORTED_LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => onSelectLang(l.code)}
                  className={`text-xs px-2 py-1 rounded-lg ${
                    currentLang === l.code
                      ? 'bg-[#7764F7] text-white font-bold'
                      : 'bg-[#FFFBF7] text-[#61718B]'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
