/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HeroSection } from './components/HeroSection';
import { StudentPortalSection } from './components/StudentPortalSection';
import { GraduationCap } from 'lucide-react';

export default function App() {
  const handleScrollToPortal = () => {
    const portal = document.getElementById('student-portal');
    if (portal) {
      portal.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans antialiased relative w-full overflow-x-hidden">
      
      {/* Wrapper to clip X overflows for the entire application layout */}
      <div className="w-full relative" style={{ overflowX: 'clip' }}>
        
        {/* HERO SECTION - Configured for Academy Portal */}
        <HeroSection onContactClick={handleScrollToPortal} />

        {/* STUDENT MARKS & RENDER PORTAL - Main centerpiece of the application */}
        <StudentPortalSection />

        {/* NEW SIMPLIFIED PORTAL FOOTER */}
        <footer className="bg-[#080808] relative px-6 sm:px-8 md:px-10 py-12 border-t border-white/5 overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-[50%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#B600A8]/5 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#BE4C00]/5 blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
            {/* Left side: branding */}
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#B600A8]" />
              <div className="text-sm font-black tracking-widest text-white uppercase">
                ACADEMY<span className="text-[#B600A8]">.</span>PORTAL
              </div>
            </div>

            {/* Middle side: status info */}
            <p className="text-xs text-gray-500 font-light text-center md:text-left">
              The premium standard in student performance tracking and grade analytics.
            </p>

            {/* Right side: copyrights */}
            <div className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
              <p>© 2026 Academy Student Portal. All rights reserved.</p>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
