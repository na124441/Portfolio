import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CurrentlyBuildingSection } from '@/components/sections/CurrentlyBuildingSection';
import { LabPreviewSection } from '@/components/sections/LabPreviewSection';
import { NowSection } from '@/components/sections/NowSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HubHomePage() {
  return (
    <div className="flex flex-col">
      {/* 01. Identity & Computational Manifold Hero */}
      <HeroSection />

      {/* 02. Engineering Case Studies (Flagship + Applied) */}
      <ProjectsSection />

      {/* 03. Currently Building & Last Transistor */}
      <CurrentlyBuildingSection />

      {/* 04. Interactive Computational Laboratory */}
      <LabPreviewSection />

      {/* 05. Current Operational Focus Ledger */}
      <NowSection />

      {/* 06. Direct Coordinates & Contact */}
      <ContactSection />
    </div>
  );
}
