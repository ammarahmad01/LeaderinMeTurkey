'use client';

interface ImpactStatsProps {
  language: 'TR' | 'EN';
}

export function ImpactStats({ language }: ImpactStatsProps) {
  const content = language === 'EN'
    ? {
        stats: [
          { number: '8,000+', label: 'Schools Worldwide' },
          { number: '70+', label: 'Countries' },
          { number: 'Growing', label: "Türkiye's Network" },
        ]
      }
    : {
        stats: [
          { number: '8.000+', label: 'Okul Dünya Çapında' },
          { number: '70+', label: 'Ülke' },
          { number: 'Büyüyen', label: "Türkiye'nin Ağı" },
        ]
      };

  return (
    <section className="py-16 md:py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {content.stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="text-5xl md:text-6xl font-bold text-secondary">
                {stat.number}
              </div>
              <p className="text-lg md:text-xl text-white/90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
