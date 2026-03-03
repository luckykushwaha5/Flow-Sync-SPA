import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedLogos from './components/TrustedLogos';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

import { ModalProvider, useModal } from './context/ModalContext';
import Modal from './components/Modal';
import { LoginForm, SignupForm } from './components/auth/AuthForms';
import PaymentModal from './components/PaymentModal';

const AppContent = () => {
  const { activeModal, closeAll } = useModal();

  return (
    <main className="min-h-screen bg-slate-950 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Trusted Logos */}
      <TrustedLogos />

      {/* Features Showcase */}
      <Features />

      {/* In-depth Analytics Dashboard Preview */}
      <DashboardPreview />

      {/* Pricing Plans */}
      <Pricing />

      {/* Social Proof */}
      <Testimonials />

      {/* Action Section */}
      <CTA />

      {/* Site Footer */}
      <Footer />

      {/* Global Unified Modal (with Flip) */}
      <Modal
        isOpen={activeModal === 'login' || activeModal === 'signup'}
        onClose={closeAll}
        activeView={activeModal}
      >
        <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
          <LoginForm />
          <SignupForm />
        </div>
      </Modal>

      {/* Dedicated Payment Modal */}
      <PaymentModal />
    </main>
  );
};

function App() {
  return (
    <ModalProvider>
      <AppContent />
    </ModalProvider>
  );
}

export default App;
