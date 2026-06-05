'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import pillarLeadershipImg from '@/public/pillar-leadership.png';
import pillarCultureImg from '@/public/pillar-culture.png';
import pillarAcademicsImg from '@/public/pillar-academics.png';
import { useIntersectionObserver } from '@/lib/use-intersection-observer';

interface WhatWeDoProps {
  language: 'TR' | 'EN';
}

export function WhatWeDo({ language }: WhatWeDoProps) {
  const [topRef, topIntersected] = useIntersectionObserver(0.05);
  const [bottomRef, bottomIntersected] = useIntersectionObserver(0.05);

  const content = language === 'EN'
    ? {
        sectionTitle: 'What We Do',
        paragraph: 'Leader in Me helps educators design lasting solutions to common challenges through the lens of students’ strengths and leadership.\n\nLeader in Me approaches every goal or initiative with a proven comprehensive model that transforms paradigms, improves behavior, and achieves measurable results. By integrating The 4 Disciplines of Execution® (4DX®), educators can use its results-driven formula to address a variety of challenges in the areas of leadership, culture, and academics.',
        culture: 'CULTURE',
        academics: 'ACADEMICS',
        leadership: 'LEADERSHIP',
        learnMore: 'Learn More',
        cards: [
          {
            image: pillarLeadershipImg,
            title: 'Leadership',
            description: 'Develop highly effective students and adults who are leaders in their school and community.',
            colorClass: 'bg-[#e31b23]',
          },
          {
            image: pillarCultureImg,
            title: 'Culture',
            description: "Create a high-trust school culture where every person's voice is heard, and their potential is affirmed.",
            colorClass: 'bg-[#41ad49]',
          },
          {
            image: pillarAcademicsImg,
            title: 'Academics',
            description: 'Empower engaged students who are equipped to achieve and entrusted to lead their own learning.',
            colorClass: 'bg-[#007ec5]',
          },
        ]
      }
    : {
        sectionTitle: 'Ne Yapıyoruz?',
        paragraph: 'Leader in Me, öğrencilerin güçlü yönleri ve liderlik merceğinden ortak zorluklara kalıcı çözümler tasarlamaları için eğitimcilere yardımcı olur.\n\nLeader in Me, paradigmaları dönüştüren, davranışı geliştiren ve ölçülebilir sonuçlar elde eden kanıtlanmış kapsamlı bir modelle her hedefe veya girişime yaklaşır. Uygulamanın 4 Disiplini® (4DX®) sistemini entegre ederek eğitimciler; liderlik, kültür ve akademik alanlardaki çeşitli zorlukları ele almak için bu sonuç odaklı formülü kullanabilirler.',
        culture: 'KÜLTÜR',
        academics: 'AKADEMİK',
        leadership: 'LİDERLİK',
        learnMore: 'Detaylı Bilgi',
        cards: [
          {
            image: pillarLeadershipImg,
            title: 'Liderlik',
            description: 'Okullarında ve topluluklarında lider olan son derece etkili öğrenciler ve yetişkinler yetiştirin.',
            colorClass: 'bg-[#e31b23]',
          },
          {
            image: pillarCultureImg,
            title: 'Kültür',
            description: 'Herkesin sesinin duyulduğu ve potansiyelinin onaylandığı yüksek güvenli bir okul kültürü oluşturun.',
            colorClass: 'bg-[#41ad49]',
          },
          {
            image: pillarAcademicsImg,
            title: 'Akademik',
            description: 'Başarmak için donatılmış ve kendi öğrenmelerine liderlik etme sorumluluğu verilmiş aktif öğrenciler yetiştirin.',
            colorClass: 'bg-[#007ec5]',
          },
        ]
      };

  const cardDelayClasses = ['delay-0', 'delay-100', 'delay-200'];

  return (
    <section className="py-20 md:py-28 bg-[#fdfdfd] border-t border-muted overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Diagram + Paragraph */}
        <div ref={topRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Diagram (Left Column on Desktop) */}
          <div 
            className={`lg:col-span-5 flex items-center justify-center py-4 sm:py-8 overflow-hidden w-full transition-all duration-1000 transform ${
              topIntersected ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-12 scale-95'
            }`}
          >
            <div className="relative w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] flex items-center justify-center select-none">
              
              {/* Scale container on mobile screen */}
              <div className="scale-[0.68] sm:scale-100 transition-transform duration-300 flex items-center justify-center">
                
                {/* Outer spinning parent container (Slow clockwise rotation) */}
                <div className="relative w-[440px] h-[440px] animate-[spin_40s_linear_infinite] flex items-center justify-center mix-blend-multiply">
                  
                  {/* CULTURE Circle (Green) - Top-Left */}
                  <div className="absolute w-60 h-60 rounded-full bg-[#41ad49]/85 mix-blend-multiply flex items-center justify-center -translate-x-20 -translate-y-16 shadow-inner">
                    {/* Opposite rotation to keep text upright */}
                    <div className="animate-[spin_40s_linear_infinite_reverse] text-white font-extrabold text-base md:text-lg tracking-wider">
                      {content.culture}
                    </div>
                  </div>

                  {/* ACADEMICS Circle (Blue) - Top-Right */}
                  <div className="absolute w-60 h-60 rounded-full bg-[#007ec5]/85 mix-blend-multiply flex items-center justify-center translate-x-20 -translate-y-16 shadow-inner">
                    {/* Opposite rotation to keep text upright */}
                    <div className="animate-[spin_40s_linear_infinite_reverse] text-white font-extrabold text-base md:text-lg tracking-wider">
                      {content.academics}
                    </div>
                  </div>

                  {/* LEADERSHIP Circle (Red) - Bottom-Center */}
                  <div className="absolute w-60 h-60 rounded-full bg-[#e31b23]/85 mix-blend-multiply flex items-center justify-center translate-y-20 shadow-inner">
                    {/* Opposite rotation to keep text upright */}
                    <div className="animate-[spin_40s_linear_infinite_reverse] text-white font-extrabold text-base md:text-lg tracking-wider">
                      {content.leadership}
                    </div>
                  </div>

                </div>

              </div>
              
            </div>
          </div>

          {/* Description (Right Column on Desktop) */}
          <div 
            className={`lg:col-span-7 space-y-6 transition-all duration-1000 transform ${
              topIntersected ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
              {content.sectionTitle}
            </h2>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed whitespace-pre-line">
              {content.paragraph}
            </p>
          </div>

        </div>

        {/* Bottom Section: Cards Grid */}
        <div ref={bottomRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {content.cards.map((card, index) => {
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border border-muted shadow-sm hover:shadow-xl hover:-translate-y-1.5 overflow-hidden flex flex-col h-full group transition-all duration-700 transform ${
                  bottomIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                } ${cardDelayClasses[index]}`}
              >
                {/* Card Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    placeholder="blur"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 flex-grow flex flex-col space-y-3">
                  <h3 className="text-2xl font-bold text-primary">
                    {card.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed flex-grow">
                    {card.description}
                  </p>
                </div>

                {/* Bottom CTA Bar */}
                <a
                  href="#"
                  className={`w-full py-4 text-center text-white font-semibold ${card.colorClass} hover:brightness-105 active:brightness-95 transition-all flex items-center justify-center gap-2`}
                >
                  {content.learnMore}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
