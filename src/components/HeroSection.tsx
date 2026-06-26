/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ContactButton } from './ContactButton';
import { Magnet } from './Magnet';
import { FadeIn } from './FadeIn';
import { GraduationCap, Sparkles, Award, Users, Percent, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C] select-none py-6 sm:py-8"
      style={{ overflowX: 'clip' }}
    >
      {/* Background ambient glowing orbs */}
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#B600A8]/5 blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#7621B0]/5 blur-[130px] pointer-events-none -z-10" />



      {/* Navbar */}
      <FadeIn delay={0} y={-20} duration={0.8} className="w-full z-30">
        <nav className="flex justify-between items-center px-6 md:px-10 pt-4 w-full max-w-7xl mx-auto">
          <div 
            onClick={() => scrollToSection('hero')} 
            className="text-[#D7E2EA] font-extrabold tracking-tighter text-xl md:text-2xl cursor-pointer hover:opacity-70 transition-all duration-300 flex items-center gap-2"
          >
            <GraduationCap className="w-6 h-6 text-[#B600A8] animate-bounce" />
            <span>ACADEMY<span className="text-[#B600A8]">.</span>PORTAL</span>
          </div>
          <div className="flex gap-4 sm:gap-8 md:gap-12">
            {[
              { label: 'Dashboard', id: 'student-portal' },
              { label: 'Add Student', id: 'student-portal' },
            ].map((link, idx) => (
              <button
                key={link.label + idx}
                onClick={() => scrollToSection(link.id)}
                className="text-[#D7E2EA] font-semibold uppercase tracking-wider text-xs sm:text-sm md:text-base hover:text-[#B600A8] transition-all duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      </FadeIn>

      {/* Main Split Body: Text left, Glassmorphic Mock Widget right */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-20 py-8 lg:py-16">
        
        {/* Left Column: Slogan, Title and CTA */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left justify-center h-full">
          <FadeIn delay={0.15} y={30} duration={0.7}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#B600A8]" />
              Fully Functional Records System
            </span>
          </FadeIn>

          <FadeIn delay={0.25} y={40} duration={0.8}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none text-[10vw] sm:text-[8vw] md:text-[6.5vw] lg:text-[75px] text-white">
              Student <br className="hidden lg:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#BE4C00]">
                Management
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.35} y={30} duration={0.8}>
            <p className="text-gray-400 font-light text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              An elegant, robust platform to register student details, record course scores, manage deletions, and filter grades with real-time analytics dashboards. Built with client-side validation and responsive animations.
            </p>
          </FadeIn>

          <FadeIn delay={0.45} y={20} duration={0.8} className="mt-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <ContactButton 
                label="Launch Dashboard" 
                onClick={() => scrollToSection('student-portal')} 
              />
              <button 
                onClick={() => scrollToSection('student-portal')}
                className="group flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-gray-300 hover:text-white transition-colors duration-300 cursor-pointer"
              >
                <span>Quick Register Form</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Premium Interactive Floating Widget */}
        <div className="lg:col-span-5 flex justify-center items-center h-full">
          <FadeIn delay={0.55} y={40} duration={0.9} className="w-full max-w-md">
            <Magnet
              padding={100}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              className="w-full h-full flex justify-center items-center"
            >
              {/* Glassmorphic Live Card mockup */}
              <div className="relative w-full bg-white/5 border border-white/10 rounded-[35px] p-6 backdrop-blur-xl shadow-2xl overflow-hidden group">
                {/* Visual glows inside the card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#B600A8]/20 to-transparent rounded-full blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#BE4C00]/20 to-transparent rounded-full blur-2xl pointer-events-none" />

                {/* Card Header */}
                <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-ping" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#D7E2EA]/80">System Analytics</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">Live DB Active</span>
                </div>

                {/* Statistics representation inside card */}
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-500">Academic Excellence</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <h3 className="text-3xl font-black text-white">94%</h3>
                      <span className="text-xs text-green-400 font-semibold flex items-center gap-0.5">
                        <Award className="w-3.5 h-3.5" /> Sarah Jenkins
                      </span>
                    </div>
                  </div>

                  {/* Dummy progress bars inside mockup */}
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                      <span>Maths</span>
                      <span className="font-semibold text-white">Class Avg: 90%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#B600A8] to-[#7621B0] rounded-full" style={{ width: '90%' }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                      <span>Physics</span>
                      <span className="font-semibold text-white">Class Avg: 84%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#7621B0] to-[#BE4C00] rounded-full" style={{ width: '84%' }} />
                    </div>
                  </div>
                </div>

                {/* Float Badge */}
                <div className="mt-6 flex items-center justify-between bg-white/5 border border-white/10 p-3 rounded-2xl">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#B600A8]/20 flex items-center justify-center text-[#B600A8]">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-wider text-white">Real-Time State</p>
                      <p className="text-[9px] text-gray-500">Sync with LocalStorage</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                    Active
                  </span>
                </div>
              </div>
            </Magnet>
          </FadeIn>
        </div>

      </div>

      {/* Bottom info section */}
      <div className="w-full px-6 md:px-10 py-4 max-w-7xl mx-auto flex justify-between items-center z-20 border-t border-white/5">
        <FadeIn delay={0.65} y={15} duration={0.8}>
          <div className="flex gap-4 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <p className="text-xs uppercase tracking-wider text-gray-500 font-medium">
              Ready to manage records
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.7} y={15} duration={0.8} className="text-right">
          <p className="text-[10px] font-mono text-gray-600 uppercase">
            Built with React & Tailwind
          </p>
        </FadeIn>
      </div>
    </section>
  );
};
