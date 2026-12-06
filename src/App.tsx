import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MediaLightbox } from './components/MediaLightbox';
import { HomePage } from './pages/HomePage';
import { MetallicFloorsPage } from './pages/MetallicFloorsPage';
import { FlakeFloorsPage } from './pages/FlakeFloorsPage';
import { OurWorkContactPage } from './pages/OurWorkContactPage';

const PageRouter: React.FC = () => {
  const { route } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#303A46]">
      <Navbar />
      <main className="flex-1">
        {route === '/' && <HomePage />}
        {route === '/metallic-floors' && <MetallicFloorsPage />}
        {route === '/flake-floors' && <FlakeFloorsPage />}
        {route === '/our-work' && <OurWorkContactPage />}
      </main>
      <Footer />
      <MediaLightbox />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <PageRouter />
    </AppProvider>
  );
}
