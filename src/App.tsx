/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { Navbar } from './components/Navbar';
import { AudioPlayer } from './components/AudioPlayer';
import { CursorGlow } from './components/CursorGlow';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HeroSection } from './components/HeroSection';
import { TimelineSection } from './components/TimelineSection';
import { ReasonsSection } from './components/ReasonsSection';
import { StarsSection } from './components/StarsSection';
import { LetterSection } from './components/LetterSection';
import { WishesRainSection } from './components/WishesRainSection';
import { CinematicEndingSection } from './components/CinematicEndingSection';
import { ConfettiFireworksCanvas, ConfettiFireworksRef } from './components/ConfettiFireworksCanvas';
import { Footer } from './components/Footer';

export default function App() {
  const fireworksRef = useRef<ConfettiFireworksRef | null>(null);

  const handleTriggerFireworks = () => {
    if (fireworksRef.current) {
      fireworksRef.current.triggerFireworks();
      fireworksRef.current.triggerConfetti();
    }
  };

  const handleStarClick = () => {
    if (fireworksRef.current) {
      fireworksRef.current.triggerConfetti();
    }
  };

  const handleOpenLetter = () => {
    if (fireworksRef.current) {
      fireworksRef.current.triggerConfetti();
    }
  };

  const handleExploreClick = () => {
    const el = document.getElementById('timeline');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (fireworksRef.current) {
      fireworksRef.current.triggerConfetti();
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0510] text-slate-100 font-['Anek_Tamil',sans-serif] selection:bg-pink-500 selection:text-white overflow-x-hidden">
      {/* Background Interactive Elements */}
      <ScrollProgressBar />
      <CursorGlow />
      <AudioPlayer />
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-12">
        <HeroSection onExploreClick={handleExploreClick} />
        <TimelineSection />
        <ReasonsSection />
        <StarsSection onStarClick={handleStarClick} />
        <LetterSection onOpenLetter={handleOpenLetter} />
        <WishesRainSection />
        <CinematicEndingSection onTriggerFireworks={handleTriggerFireworks} />
      </main>

      {/* Global Interactive Canvas & Footer */}
      <ConfettiFireworksCanvas ref={fireworksRef} />
      <Footer />
    </div>
  );
}

