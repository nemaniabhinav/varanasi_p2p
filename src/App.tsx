import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  Hand,
  Volume2,
  FileCheck2,
  ShieldCheck,
  Languages,
  ArrowRight,
  CheckCircle2,
  Lock,
  Layers,
  PanelRightClose,
  PanelRightOpen,
  HelpCircle,
  ExternalLink,
  Laptop
} from 'lucide-react';
import { TopNavigation } from './components/layout/TopNavigation';
import { Sidebar } from './components/layout/Sidebar';
import { HeroSection } from './components/hero/HeroSection';
import { ScholarshipDemoPortal } from './demo-portal/ScholarshipDemoPortal';
import { SignBridgeAssistant } from './components/SignBridgeAssistant';
import { AirTouchHUD } from './modules/cursor/AirTouchHUD';
import { GuidedFormWizard } from './modules/form-wizard/GuidedFormWizard';
import { PrivacyInspectorModal } from './modules/privacy/PrivacyInspectorModal';
import { FormFieldState, SupportedLanguage } from './types';
import { PageScanner } from './modules/scanner/pageScanner';

export default function App() {
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [formData, setFormData] = useState<FormFieldState>({
    fullName: '',
    dob: '',
    category: '',
    phone: '',
    aadhaar: '',
    state: '',
    declaration: false
  });

  const [selectedText, setSelectedText] = useState<string>(
    'The applicant must furnish an indemnity bond prior to disbursement.'
  );
  const [currentLang, setCurrentLang] = useState<SupportedLanguage>('te');
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [spotlightField, setSpotlightField] = useState<string | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(true);

  const handleSelectTextToExplain = (text: string) => {
    setSelectedText(text);
    if (!isAssistantOpen) setIsAssistantOpen(true);
  };

  const handleFocusField = (fieldName: keyof FormFieldState) => {
    if (fieldName === 'aadhaar') {
      setSelectedText('Furnish valid 12-digit Aadhaar identification card for mandatory direct benefit transfer verification.');
    } else if (fieldName === 'category') {
      setSelectedText('Non-creamy layer OBC certificates issued prior to the current financial year stand invalidated.');
    }
  };

  const handleEmergencyStop = () => {
    window.speechSynthesis?.cancel();
  };

  return (
    <div className="min-h-screen bg-[#FFFBF7] text-[#172B4D] flex flex-col antialiased">
      {/* Top Navigation */}
      <TopNavigation
        currentLang={currentLang}
        onSelectLang={(lang) => setCurrentLang(lang)}
        onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
        onLaunchWizard={() => setIsWizardOpen(true)}
        onEmergencyStop={handleEmergencyStop}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main Workspace Body with Left Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar (Matching Section 3.B) */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          onLaunchWizard={() => setIsWizardOpen(true)}
        />

        {/* Center Canvas Stage */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Hero Section (Visible on Dashboard) */}
          {activeView === 'dashboard' && (
            <HeroSection
              onLaunchDemo={() => setActiveView('demo')}
              onScanPage={() => {
                PageScanner.scanDocument();
                if (!isAssistantOpen) setIsAssistantOpen(true);
              }}
              onOpenGestures={() => setActiveView('gestures')}
            />
          )}

          {/* View: Dashboard or Demo (Shows Synthetic Scholarship Portal) */}
          {(activeView === 'dashboard' || activeView === 'demo') && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#172B4D]">
                    {activeView === 'dashboard' ? 'Interactive Demonstration Environment' : 'Scholarship Application Portal'}
                  </h2>
                  <p className="text-xs text-[#61718B]">
                    Synthetic government portal with dense statutory notices and accessible field controls.
                  </p>
                </div>
                <button
                  onClick={() => setIsAssistantOpen(!isAssistantOpen)}
                  className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-[#E8EAF2] text-[#61718B] hover:text-[#172B4D] shadow-2xs transition-colors"
                >
                  {isAssistantOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
                  <span>{isAssistantOpen ? 'Hide Co-Pilot' : 'Show Co-Pilot'}</span>
                </button>
              </div>

              <ScholarshipDemoPortal
                formData={formData}
                setFormData={setFormData}
                onSelectTextToExplain={handleSelectTextToExplain}
                onFocusField={handleFocusField}
                onSubmitSuccess={() => {}}
                activeSpotlightField={spotlightField}
              />
            </div>
          )}

          {/* View: Dedicated Scanner View */}
          {activeView === 'scanner' && (
            <div className="max-w-4xl mx-auto p-6 bg-white border border-[#E8EAF2] rounded-3xl shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8EAF2]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-[#DDF5E7] text-[#23BFA4]">
                    <Search className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-[#172B4D]">DOM Page Scanner</h2>
                    <p className="text-xs text-[#61718B]">Real-time accessibility element extraction and privacy classification</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    PageScanner.scanDocument();
                    if (!isAssistantOpen) setIsAssistantOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#7764F7] text-white text-xs font-bold shadow-xs hover:bg-[#6853F5]"
                >
                  Scan Active Page
                </button>
              </div>
              <p className="text-xs text-[#61718B] leading-relaxed">
                The SignBridge DOM scanner safely iterates through visible interactive elements, forms, and instructions without transmitting sensitive credentials to third-party endpoints.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <h4 className="text-xs font-bold text-[#172B4D] mb-1">Non-Destructive</h4>
                  <p className="text-[11px] text-[#61718B]">Uses `data-sb-id` attributes to pinpoint elements without modifying page code.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <h4 className="text-xs font-bold text-[#172B4D] mb-1">PII Redaction</h4>
                  <p className="text-[11px] text-[#61718B]">Detects Aadhaar numbers, phones, and passwords and excludes them from external AI requests.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <h4 className="text-xs font-bold text-[#172B4D] mb-1">Spotlight Sync</h4>
                  <p className="text-[11px] text-[#61718B]">Coordinates directly with the Guided Form Wizard to spotlight inputs in sequence.</p>
                </div>
              </div>
            </div>
          )}

          {/* View: Air-Touch Gestures Studio */}
          {activeView === 'gestures' && (
            <div className="max-w-4xl mx-auto p-6 bg-white border border-[#E8EAF2] rounded-3xl shadow-sm space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#E8EAF2]">
                <div className="p-2.5 rounded-2xl bg-[#E9DFFF] text-[#7764F7]">
                  <Hand className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#172B4D]">Air-Touch Gesture Studio</h2>
                  <p className="text-xs text-[#61718B]">Touch-free webcam interaction with guaranteed local privacy</p>
                </div>
              </div>
              <p className="text-xs text-[#61718B] leading-relaxed">
                Use your webcam to move a virtual cursor across the screen and trigger clicks via pinching. Zero video frames are uploaded; all landmark inference executes on your device.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <span className="text-lg">👆</span>
                  <h4 className="text-xs font-bold text-[#172B4D] mt-2">Index Point</h4>
                  <p className="text-[11px] text-[#61718B] mt-0.5">Moves the Air-Touch virtual cursor smoothly across the viewport.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <span className="text-lg">🤏</span>
                  <h4 className="text-xs font-bold text-[#172B4D] mt-2">Pinch Click</h4>
                  <p className="text-[11px] text-[#61718B] mt-0.5">Thumb tip meets index tip to trigger dwell click with progress circle.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <span className="text-lg">👍</span>
                  <h4 className="text-xs font-bold text-[#172B4D] mt-2">Thumbs Up</h4>
                  <p className="text-[11px] text-[#61718B] mt-0.5">Confirms active dialogs or modal prompts safely.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <span className="text-lg">✋</span>
                  <h4 className="text-xs font-bold text-[#172B4D] mt-2">Open Palm</h4>
                  <p className="text-[11px] text-[#61718B] mt-0.5">Immediately stops or pauses active gesture interactions.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <span className="text-lg">✊</span>
                  <h4 className="text-xs font-bold text-[#172B4D] mt-2">Closed Fist</h4>
                  <p className="text-[11px] text-[#61718B] mt-0.5">Freezes cursor position in place to prevent accidental wandering.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFBF7] border border-[#E8EAF2]">
                  <span className="text-lg">✌️</span>
                  <h4 className="text-xs font-bold text-[#172B4D] mt-2">Two Fingers</h4>
                  <p className="text-[11px] text-[#61718B] mt-0.5">Navigates to the next required field in Guided Form mode.</p>
                </div>
              </div>
            </div>
          )}

          {/* View: 3D ISL Studio */}
          {activeView === 'avatar' && (
            <div className="max-w-4xl mx-auto p-6 bg-white border border-[#E8EAF2] rounded-3xl shadow-sm space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#E8EAF2]">
                <div className="p-2.5 rounded-2xl bg-[#E9DFFF] text-[#7764F7]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#172B4D]">3D Indian Sign Language (ISL) Studio</h2>
                  <p className="text-xs text-[#61718B]">Verified procedural sign language rig with synchronized captions</p>
                </div>
              </div>
              <p className="text-xs text-[#61718B] leading-relaxed">
                SignBridge Omni's 3D avatar communicates verified Indian Sign Language (ISL) gloss items for critical scholarship and administrative processes.
              </p>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#E9DFFF]/40 to-[#DDF0FF]/30 border border-[#C9D5FF] space-y-2">
                <h4 className="text-xs font-extrabold text-[#172B4D]">Verified ISL Gesture Registry:</h4>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['APPLICANT', 'PROMISE', 'DOCUMENT', 'SIGN', 'MONEY', 'RELEASE', 'FAMILY', 'INCOME', 'LIMIT', 'AADHAAR', 'PHONE', 'CHECKBOX', 'HELP', 'HELLO', 'SUBMIT'].map((gloss) => (
                    <span
                      key={gloss}
                      onClick={() => setSelectedText(gloss)}
                      className="px-2.5 py-1 rounded-xl bg-white border border-[#C9D5FF] text-[11px] font-mono font-bold text-[#7764F7] cursor-pointer hover:bg-[#7764F7] hover:text-white transition-all shadow-2xs"
                    >
                      {gloss}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* View: Privacy Vault */}
          {activeView === 'privacy' && (
            <div className="max-w-4xl mx-auto p-6 bg-white border border-[#E8EAF2] rounded-3xl shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8EAF2]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-[#DDF5E7] text-[#23BFA4]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-[#172B4D]">Zero-Knowledge Privacy Vault</h2>
                    <p className="text-xs text-[#61718B]">Hardware boundary enforcement & client-side encryption policy</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsPrivacyModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#23BFA4] text-white text-xs font-bold shadow-xs hover:bg-[#1EAB92]"
                >
                  Open Audit Inspector
                </button>
              </div>
              <p className="text-xs text-[#61718B] leading-relaxed">
                SignBridge Omni's Privacy Firewall intercepts all outbound requests and guarantees that Aadhaar numbers, passwords, OTPs, and private identifiers never leave the browser runtime.
              </p>
            </div>
          )}

          {/* View: Chrome Extension */}
          {activeView === 'extension' && (
            <div className="max-w-4xl mx-auto p-6 bg-white border border-[#E8EAF2] rounded-3xl shadow-sm space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#E8EAF2]">
                <div className="p-2.5 rounded-2xl bg-[#E9DFFF] text-[#7764F7]">
                  <Laptop className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#172B4D]">SignBridge Omni Chrome Extension (V3)</h2>
                  <p className="text-xs text-[#61718B]">Inspect and simplify any website directly in your browser</p>
                </div>
              </div>
              <div className="space-y-3 text-xs text-[#61718B]">
                <p>To load the unpacked extension into Chrome:</p>
                <ol className="list-decimal list-inside space-y-1.5 font-medium text-[#172B4D]">
                  <li>Open <code className="bg-[#FFFBF7] px-2 py-0.5 rounded border border-[#E8EAF2]">chrome://extensions/</code> in Google Chrome.</li>
                  <li>Enable <strong>Developer mode</strong> in the top-right corner.</li>
                  <li>Click <strong>Load unpacked</strong>.</li>
                  <li>Select the <code className="bg-[#FFFBF7] px-2 py-0.5 rounded border border-[#E8EAF2]">extension/</code> directory in this project folder.</li>
                </ol>
              </div>
            </div>
          )}
        </main>

        {/* Right Drawer: SignBridge Co-Pilot Assistant */}
        {isAssistantOpen && (
          <SignBridgeAssistant
            selectedText={selectedText}
            onLaunchWizard={() => setIsWizardOpen(true)}
            onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
            isWizardActive={isWizardOpen}
            onClose={() => setIsAssistantOpen(false)}
          />
        )}
      </div>

      {/* Air-Touch Camera HUD & Virtual Cursor */}
      <AirTouchHUD />

      {/* Guided Form Wizard Spotlight Overlay */}
      {isWizardOpen && (
        <GuidedFormWizard
          formData={formData}
          setFormData={setFormData}
          currentLang={currentLang}
          onClose={() => {
            setIsWizardOpen(false);
            setSpotlightField(null);
          }}
          onHighlightField={(fieldName) => setSpotlightField(fieldName)}
        />
      )}

      {/* Privacy Firewall & Ledger Inspector Modal */}
      {isPrivacyModalOpen && (
        <PrivacyInspectorModal
          onClose={() => setIsPrivacyModalOpen(false)}
        />
      )}
    </div>
  );
}
