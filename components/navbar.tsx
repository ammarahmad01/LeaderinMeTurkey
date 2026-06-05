'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import logoImg from '@/public/leaderinmeLogo.png';

interface NavbarProps {
  language: 'TR' | 'EN';
  onLanguageChange: (lang: 'TR' | 'EN') => void;
}

export function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navLinks = language === 'EN' 
    ? ['Solutions', 'What We Do', 'Research', 'Contact']
    : ['Çözümler', 'Ne Yapıyoruz?', 'Araştırma', 'İletişim'];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center">
              <Image
                src={logoImg}
                alt={`Leader in Me ${language === 'TR' ? 'Türkiye' : 'Turkey'}`}
                className="h-10 w-auto object-contain"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-foreground hover:text-secondary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Right side - Language toggle and CTA */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <div className="flex items-center bg-muted rounded-lg p-1">
              <button
                onClick={() => onLanguageChange('EN')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  language === 'EN'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('TR')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  language === 'TR'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                TR
              </button>
            </div>

            {/* CTA Button */}
            <Button
              className="hidden sm:inline-flex bg-secondary hover:bg-secondary/90 text-white font-medium"
            >
              {language === 'EN' ? 'Get Started' : 'Başla'}
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-foreground hover:bg-muted"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="block px-4 py-2 text-foreground hover:bg-muted rounded"
              >
                {link}
              </a>
            ))}
            <div className="px-4 pt-2">
              <Button
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-medium"
              >
                {language === 'EN' ? 'Get Started' : 'Başla'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
