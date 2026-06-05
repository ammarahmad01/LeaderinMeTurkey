'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import districtAdminsImg from '@/public/district-admins.png';
import earlyLearningImg from '@/public/early-learning.png';
import elementaryImg from '@/public/elementary.png';
import secondaryImg from '@/public/secondary.png';
import { useIntersectionObserver } from '@/lib/use-intersection-observer';

interface CorePillarsProps {
  language: 'TR' | 'EN';
}

export function CorePillars({ language }: CorePillarsProps) {
  const [ref, hasIntersected] = useIntersectionObserver(0.05);

  const content = language === 'EN'
    ? {
      sectionTitle: 'Explore our Solutions',
      sectionSubtitle: 'Tailored pathways for every level of your school community.',
      learnMore: 'Learn More',
      pillars: [
        {
          image: districtAdminsImg,
          title: 'District Administrators',
          description: 'Designed to help you achieve state, district, and school priorities. Partner with a FranklinCovey coach to develop and maintain intentional focus on targeted results through an Alignment Plan, utilizing the principles and practices of Leader in Me.',
        },
        {
          image: earlyLearningImg,
          title: 'Early Learning Educators',
          description: 'Leader in Me’s complete early learning solution pairs research-backed student curriculum with strong professional learning to equip staff with the skills to build leadership competencies in their youngest learners.',
        },
        {
          image: elementaryImg,
          title: 'Elementary Educators',
          description: 'Leader in Me is a PK–12 evidence-based model focused on leadership, culture, and academics that equips students, educators, and families with the leadership and life skills needed to thrive in a dynamic world.',
        },
        {
          image: secondaryImg,
          title: 'Secondary Educators',
          description: 'Students and staff work together to develop essential leadership competencies for postsecondary readiness, increase engagement and school belonging, create high-trust school cultures through authentic relationships, and achieve breakthrough results on their important goals.',
        },
      ]
    }
    : {
      sectionTitle: 'Çözümlerimiz',
      sectionSubtitle: 'Okul topluluğunuzun her seviyesi için uyarlanmış yollar.',
      learnMore: 'Detaylı Bilgi',
      pillars: [
        {
          image: districtAdminsImg,
          title: 'Bölge Yöneticileri',
          description: 'Bölge ve okul önceliklerinize ulaşmanıza yardımcı olmak üzere tasarlanmıştır. Leader in Me\'nin ilke ve uygulamalarını kullanarak, bir Uyum Planı aracılığıyla hedeflenen sonuçlara kararlı bir şekilde odaklanmak ve bunu sürdürmek için bir FranklinCovey koçuyla ortaklık kurun.',
        },
        {
          image: earlyLearningImg,
          title: 'Okul Öncesi Eğitimcileri',
          description: 'Leader in Me\'nin eksiksiz okul öncesi eğitim çözümü, eğitim kadrosunu en küçük yaştaki öğrencilerde liderlik yetkinlikleri oluşturacak becerilerle donatmak için araştırma destekli öğrenci müfredatını güçlü bir mesleki gelişim programıyla bir araya getirir.',
        },
        {
          image: elementaryImg,
          title: 'İlkokul Eğitimcileri',
          description: 'Leader in Me; öğrencileri, eğitimcileri ve aileleri dinamik bir dünyada başarılı olmak için ihtiyaç duyulan liderlik ve yaşam becerileriyle donatan; liderlik, kültür ve akademik alanlara odaklanmış, okul öncesinden lise son sınıfa kadar (PK-12) kanıta dayalı bir modeldir.',
        },
        {
          image: secondaryImg,
          title: 'Ortaokul ve Lise Eğitimcileri',
          description: 'Öğrenciler ve eğitim kadrosu; yükseköğrenime/geleceğe hazırlık için temel liderlik yetkinliklerini geliştirmek, katılımı ve okula aidiyet duygusunu artırmak, samimi ilişkiler yoluyla yüksek güvene dayalı okul kültürleri oluşturmak ve kendileri için önemli hedeflerde çığır açan sonuçlar elde etmek için birlikte çalışır.',
        },
      ]
    };

  const delayClasses = ['delay-0', 'delay-100', 'delay-200', 'delay-300'];

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          className={`text-center space-y-4 mb-16 transition-all duration-1000 transform ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
            {content.sectionTitle}
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            {content.sectionSubtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.pillars.map((pillar, index) => {
            return (
              <div
                key={index}
                className={`flex flex-col items-center text-center space-y-5 p-6 rounded-2xl border border-muted bg-gradient-to-b from-white to-muted/20 shadow-sm hover:shadow-xl hover:-translate-y-1 h-full transition-all duration-700 transform ${
                  hasIntersected 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                } ${delayClasses[index]}`}
              >
                {/* Image */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white border border-muted/50">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-contain p-2 hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-primary">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/70 text-sm leading-relaxed max-w-sm flex-grow">
                  {pillar.description}
                </p>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-secondary font-semibold hover:gap-3 transition-all group/link text-sm mt-2"
                >
                  {content.learnMore}
                  <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
