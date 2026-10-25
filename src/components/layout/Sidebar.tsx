import React from 'react';
import {
  LayoutDashboard,
  Search,
  FileText,
  Mic,
  Hand,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  ChevronRight,
  Info
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  onLaunchWizard: () => void;
}

export function Sidebar({ activeView, setActiveView, onLaunchWizard }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'Page Scanner', icon: Search },
    { id: 'demo', label: 'Form Guide', icon: FileText },
    { id: 'voice_input', label: 'Voice Input', icon: Mic },
    { id: 'gestures', label: 'Gesture Control', icon: Hand },
    { id: 'avatar', label: 'Sign Language', icon: Sparkles },
    { id: 'privacy', label: 'Privacy Vault', icon: ShieldCheck }
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#E8EAF2] flex flex-col justify-between p-4 shrink-0 hidden md:flex">
      {/* Navigation Menu */}
      <div className="space-y-6">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#61718B] px-3 mb-2 block">
            Navigation
          </span>
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#E9DFFF] to-[#DDF0FF] text-[#7764F7] shadow-2xs font-bold border border-[#C9D5FF]/60'
                      : 'text-[#61718B] hover:text-[#172B4D] hover:bg-[#FFFBF7]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#7764F7]' : 'text-[#61718B]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#7764F7]" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Mode CTA Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#E9DFFF]/60 via-[#DDF0FF]/40 to-[#FFE8D8]/50 border border-[#E8EAF2] shadow-2xs">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-[#7764F7]" />
            <span className="text-xs font-bold text-[#172B4D]">Guided Mode</span>
          </div>
          <p className="text-[11px] text-[#61718B] leading-relaxed mb-3">
            Spotlight guidance dims clutter and walks you through complex fields step-by-step.
          </p>
          <button
            onClick={onLaunchWizard}
            className="w-full py-2 px-3 rounded-xl bg-[#7764F7] hover:bg-[#6853F5] text-white text-xs font-bold shadow-xs shadow-[#7764F7]/20 flex items-center justify-center gap-1.5 transition-all"
          >
            <span>Start Spotlight</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Friendly Accessibility Message Card */}
      <div className="p-3.5 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2] flex items-start gap-3">
        <div className="p-2 rounded-xl bg-[#DDF5E7] text-[#23BFA4] shrink-0 mt-0.5">
          <HeartHandshake className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-[#172B4D]">Here For You</h4>
          <p className="text-[10px] text-[#61718B] leading-relaxed mt-0.5">
            SignBridge co-pilot is active and learning with you.
          </p>
        </div>
      </div>
    </aside>
  );
}
