'use client';

import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import Image from 'next/image';
import bookImg from '@/public/L-R-book.webp';
import { useIntersectionObserver } from '@/lib/use-intersection-observer';

interface HeroProps {
  language: 'TR' | 'EN';
}

export function Hero({ language }: HeroProps) {
  const [ref, hasIntersected] = useIntersectionObserver(0.05);

  const content = language === 'EN' 
    ? {
        headline: 'Where great leaders build leaders.',
        subtitle: 'Empower your students with the 7 Habits of Highly Effective People. Build a culture of leadership, responsibility, and academic excellence across your entire school community.',
        ctaPrimary: 'Explore the System',
        ctaSecondary: 'Watch Video'
      }
    : {
        headline: 'Harika liderler liderleri inşa eder.',
        subtitle: 'Öğrencilerinizi Oldukça Etkili İnsanların 7 Alışkanlığı ile güçlendirin. Okul topluluğunuz genelinde liderlik, sorumluluk ve akademik mükemmellik kültürü oluşturun.',
        ctaPrimary: 'Sistemi Keşfet',
        ctaSecondary: 'Videoyu İzle'
      };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-white to-white opacity-60" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-6">
            <h1 
              className={`text-balance text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight transition-all duration-1000 transform ${
                hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {content.headline}
            </h1>
            <p 
              className={`text-pretty text-lg text-foreground/70 leading-relaxed max-w-xl transition-all duration-1000 delay-100 transform ${
                hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {content.subtitle}
            </p>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row gap-4 pt-4 transition-all duration-1000 delay-200 transform ${
                hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Button
                className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-6 text-base"
              >
                {content.ctaPrimary}
              </Button>
              <Button
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-muted font-semibold px-8 py-6 text-base flex items-center gap-2"
              >
                <Play size={18} className="fill-current" />
                {content.ctaSecondary}
              </Button>
            </div>
          </div>

          {/* Right side - Visual element */}
          <div 
            className={`flex items-center justify-center pt-10 md:pt-0 transition-all duration-1000 delay-300 transform ${
              hasIntersected ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative w-full max-w-md flex items-center justify-center">
              {/* Subtle background glow */}
              <div className="absolute w-72 h-72 bg-gradient-to-br from-secondary/30 to-primary/20 rounded-full blur-3xl opacity-70 -z-10" />
              <div className="relative transform hover:scale-105 transition-transform duration-300 ease-out">
                <Image
                  src={bookImg}
                  alt="The Leader in Me Book"
                  className="object-contain max-h-[450px] w-auto drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
