import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'トップ', id: 'top' },
  { label: '強み', id: 'evidence' },
  { label: 'ストーリー', id: 'story' },
  { label: 'メソッド', id: 'philosophy' },
  { label: 'メッセージ', id: 'message' },
  { label: 'よくある質問', id: 'faq' },
  { label: 'お問い合わせ', id: 'cta' },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Detect scroll to change background style and progress bar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      setIsOpen(false);
      const offset = 80; // Header height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo Area */}
        <div 
          className="cursor-pointer flex items-center gap-2 group" 
          onClick={() => scrollToSection('top')}
        >
          <img 
             src="https://lh3.googleusercontent.com/d/1rrFfirPes0uUyZos5Ll9WS9-NEhYZgdN" 
             alt="THE ORIGIN"
             className="h-10 w-auto object-contain md:h-12" 
           />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-bold text-brand-black hover:text-brand-blue transition-colors font-sans relative group py-2"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-brand-black"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-[3px] bg-brand-blue transition-all duration-150 ease-out z-50" style={{ width: `${scrollProgress * 100}%` }}></div>

      {/* Mobile Navigation Menu */}
      <div 
        className={`md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col py-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="py-4 px-8 text-left font-sans font-bold text-brand-black hover:bg-slate-50 hover:text-brand-blue transition-colors border-l-4 border-transparent hover:border-brand-blue"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};