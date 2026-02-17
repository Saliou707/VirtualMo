import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { Navbar } from '@/components/Navbar';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Hero } from '@/sections/landing/Hero';
import { Features } from '@/sections/landing/Features';
import { HowItWorks } from '@/sections/landing/HowItWorks';
import { Pricing } from '@/sections/landing/Pricing';
import { FAQ } from '@/sections/landing/FAQ';
import { Footer } from '@/sections/landing/Footer';
import { LoginPage } from '@/sections/auth/LoginPage';
import { RegisterPage } from '@/sections/auth/RegisterPage';
import { DashboardHome } from '@/sections/dashboard/DashboardHome';
import { CardsPage } from '@/sections/dashboard/CardsPage';
import { TransactionsPage } from '@/sections/dashboard/TransactionsPage';

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid #334155',
          },
        }}
      />
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="cards" element={<CardsPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="settings" element={<div className="text-white">Paramètres (à venir)</div>} />
          <Route path="help" element={<div className="text-white">Aide (à venir)</div>} />
        </Route>
        
        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
