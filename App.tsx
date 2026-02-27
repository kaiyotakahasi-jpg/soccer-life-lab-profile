import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Philosophy } from './components/Philosophy';
import { Evidence } from './components/Evidence';
import { Message } from './components/Message';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { BackToTop } from './components/BackToTop';

const App: React.FC = () => {
  return (
    <main className="w-full overflow-x-hidden bg-white min-h-screen">
      <Header />
      <Hero />
      <Evidence />
      <Story />
      <Philosophy />
      <Message />
      <FAQ />
      <CTA />
      <BackToTop />
    </main>
  );
};

export default App;