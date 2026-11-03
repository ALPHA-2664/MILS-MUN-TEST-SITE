/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConferenceInfoSection } from './components/ConferenceInfoSection';
import { RegistrationModal } from './components/RegistrationWizard/RegistrationModal';
import { StatusCheckerModal } from './components/StatusCheckerModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { AppConfig } from './types';
import { ConfigService, DEFAULT_CONFIG } from './services/configService';

export default function App() {
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    ConfigService.getConfig().then((loaded) => {
      setConfig(loaded);
    });
  }, []);

  const handleUpdateConfig = async (updated: Partial<AppConfig>) => {
    const saved = await ConfigService.saveConfig(updated);
    setConfig(saved);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-blue-100 selection:text-[#103254]">
      {/* Top Navbar */}
      <Navbar
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenStatusCheck={() => setIsStatusOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        isRegistrationOpen={config.isRegistrationOpen}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onRegisterClick={() => setIsRegisterOpen(true)}
          onStatusClick={() => setIsStatusOpen(true)}
          isRegistrationOpen={config.isRegistrationOpen}
          ticketPrice={config.ticketPrice}
          currency={config.currency}
        />

        {/* Conference Details & FAQs */}
        <ConferenceInfoSection
          onRegisterClick={() => setIsRegisterOpen(true)}
          ticketPrice={config.ticketPrice}
          currency={config.currency}
        />
      </main>

      {/* Footer */}
      <Footer
        onRegisterClick={() => setIsRegisterOpen(true)}
        onStatusClick={() => setIsStatusOpen(true)}
        onAdminClick={() => setIsAdminOpen(true)}
      />

      {/* 4-Step Registration Modal */}
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        config={config}
      />

      {/* Registration Status Lookup Modal */}
      <StatusCheckerModal
        isOpen={isStatusOpen}
        onClose={() => setIsStatusOpen(false)}
      />

      {/* Administrator & GAS Management Dashboard */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        config={config}
        onUpdateConfig={handleUpdateConfig}
      />
    </div>
  );
}
