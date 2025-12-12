import React, { useState } from 'react';
import { SettingsView } from './components/SettingsView';
import { PrivacyView } from './components/PrivacyView';
import { InquiryView } from './components/InquiryView';
import { ViewState } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('settings');

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#e5e5e5] p-0 sm:p-4">
      {/* Phone Frame Simulator */}
      <div className="w-full max-w-md h-[100dvh] sm:h-[850px] bg-white sm:rounded-[2rem] shadow-2xl overflow-hidden relative border-0 sm:border-8 border-gray-900">
        
        {/* Status Bar Simulator (Visual Only) */}
        <div className="h-8 bg-white w-full flex items-center justify-between px-6 select-none z-50 relative">
             <div className="text-xs font-semibold text-gray-900">13:30</div>
             <div className="flex space-x-1.5 items-center">
                {/* Simulated status icons */}
                <div className="w-3 h-3 bg-gray-900 rounded-full opacity-20"></div>
                <div className="w-3 h-3 bg-gray-900 rounded-full opacity-20"></div>
                <div className="w-4 h-2.5 border border-gray-800 rounded-[2px] relative">
                    <div className="absolute inset-0.5 bg-gray-800"></div>
                </div>
             </div>
        </div>

        {/* View Content */}
        <div className="h-[calc(100%-2rem)] bg-white relative">
            {currentView === 'settings' && <SettingsView onNavigate={setCurrentView} />}
            {currentView === 'privacy' && <PrivacyView onNavigate={setCurrentView} />}
            {currentView === 'inquiry' && <InquiryView onNavigate={setCurrentView} />}
        </div>

        {/* iOS Home Indicator Simulator */}
        <div className="absolute bottom-0 left-0 right-0 h-5 bg-transparent flex justify-center pb-2 pointer-events-none z-50">
            <div className="w-32 h-1 bg-gray-300 rounded-full"></div>
        </div>

      </div>
    </div>
  );
}