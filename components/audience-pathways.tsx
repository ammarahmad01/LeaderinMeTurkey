'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Users, BookOpen, Rocket, GraduationCap } from 'lucide-react';

interface AudiencePathwaysProps {
  language: 'TR' | 'EN';
}

export function AudiencePathways({ language }: AudiencePathwaysProps) {
  const content = language === 'EN' 
    ? {
        sectionTitle: 'Explore Our Solutions',
        sectionSubtitle: 'Tailored pathways for every level of your school community.',
        pathways: [
          {
            icon: Users,
            title: 'District Administrators',
            description: 'System-wide leadership development and school transformation strategies.',
          },
          {
            icon: Rocket,
            title: 'Early Learning',
            description: 'Foundation building for young leaders starting their journey early.',
          },
          {
            icon: BookOpen,
            title: 'Elementary',
            description: 'Core habits development and student leadership programs.',
          },
          {
            icon: GraduationCap,
            title: 'Secondary',
            description: 'Advanced leadership skills and preparation for college and career.',
          },
        ]
      }
    : {
        sectionTitle: 'Çözümlerimizi Keşfedin',
        sectionSubtitle: 'Okul topluluğunuzun her seviyesi için uyarlanmış yollar.',
        pathways: [
          {
            icon: Users,
            title: 'Bölge Yöneticileri',
            description: 'Sistem çapında liderlik geliştirme ve okul dönüşüm stratejileri.',
          },
          {
            icon: Rocket,
            title: 'Erken Öğrenme',
            description: 'Genç liderlerin erken başlaması için temel oluşturma.',
          },
          {
            icon: BookOpen,
            title: 'İlkokul',
            description: 'Temel alışkanlıklar geliştirme ve öğrenci liderlik programları.',
          },
          {
            icon: GraduationCap,
            title: 'Ortaokul ve Lise',
            description: 'İleri liderlik becerileri ve üniversite ve kariyer hazırlığı.',
          },
        ]
      };

  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
            {content.sectionTitle}
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            {content.sectionSubtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.pathways.map((pathway, index) => {
            const Icon = pathway.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 p-8 space-y-4 group"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-muted group-hover:bg-secondary/10 transition-colors">
                  <Icon className="w-7 h-7 text-secondary group-hover:text-secondary" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-primary">
                  {pathway.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/60 leading-relaxed">
                  {pathway.description}
                </p>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-secondary font-semibold hover:gap-3 transition-all group/link"
                >
                  Learn More
                  <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
