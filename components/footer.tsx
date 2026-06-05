'use client';

import { Button } from '@/components/ui/button';
import { Send, Mail, Heart, Globe } from 'lucide-react';
import { useState } from 'react';


interface FooterProps {
  language: 'TR' | 'EN';
}

export function Footer({ language }: FooterProps) {
  const [email, setEmail] = useState('');

  const content = language === 'EN'
    ? {
        companyName: 'Leader in Me Türkiye',
        companyDesc: 'Empowering schools and students through the 7 Habits of Highly Effective People.',
        office: 'Istanbul, Türkiye Office',
        quickLinks: ['About', 'Solutions', 'Research', 'Blog'],
        resources: ['Documentation', 'Case Studies', 'Webinars', 'FAQ'],
        newsletter: 'Subscribe to our Newsletter',
        placeholders: {
          email: 'your@email.com',
          subscribe: 'Subscribe',
        }
      }
    : {
        companyName: 'Leader in Me Türkiye',
        companyDesc: 'Okullar ve öğrencileri Oldukça Etkili İnsanların 7 Alışkanlığı aracılığıyla güçlendirme.',
        office: 'İstanbul, Türkiye Ofisi',
        quickLinks: ['Hakkında', 'Çözümler', 'Araştırma', 'Blog'],
        resources: ['Belgeler', 'Vaka Çalışmaları', 'Web Seminerleri', 'SSS'],
        newsletter: 'Bültenimize abone olun',
        placeholders: {
          email: 'sizin@email.com',
          subscribe: 'Abone Ol',
        }
      };

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <a href="#" className="inline-block">
              <span className="font-bold text-xl tracking-tight text-white hover:text-white/90 transition-colors">
                Leader in Me Türkiye
              </span>
            </a>
            <p className="text-white/80 text-sm leading-relaxed">
              {content.companyDesc}
            </p>
            <p className="text-white/70 text-sm font-medium">
              {content.office}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">
              {language === 'EN' ? 'Quick Links' : 'Hızlı Bağlantılar'}
            </h4>
            <ul className="space-y-2">
              {content.quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">
              {language === 'EN' ? 'Resources' : 'Kaynaklar'}
            </h4>
            <ul className="space-y-2">
              {content.resources.map((resource) => (
                <li key={resource}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">
              {content.newsletter}
            </h4>
            <div className="space-y-2">
              <input
                type="email"
                placeholder={content.placeholders.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
              />
              <Button
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-medium"
              >
                {content.placeholders.subscribe}
              </Button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-white/70 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Leader in Me Türkiye. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-secondary transition-colors"
              >
                <Globe size={18} />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-secondary transition-colors"
              >
                <Send size={18} />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-secondary transition-colors"
              >
                <Heart size={18} />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-secondary transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
