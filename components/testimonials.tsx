'use client';

import { Star } from 'lucide-react';
import { useIntersectionObserver } from '@/lib/use-intersection-observer';

interface TestimonialsProps {
  language: 'TR' | 'EN';
}

export function Testimonials({ language }: TestimonialsProps) {
  const [ref, hasIntersected] = useIntersectionObserver(0.05);

  const content = language === 'EN'
    ? {
        sectionTitle: 'What Educators Say',
        testimonials: [
          {
            quote: 'Leader in Me transformed our school culture. Students now take ownership of their learning and demonstrate remarkable leadership qualities.',
            author: 'Sarah Johnson',
            title: 'Principal, Istanbul International School',
          },
          {
            quote: 'The framework provided us with clear tools to develop character and leadership in our students. It\'s made a measurable difference in academic performance.',
            author: 'Dr. Mehmet Yilmaz',
            title: 'Superintendent, Ankara Education District',
          },
          {
            quote: 'Our teachers embraced the 7 Habits approach enthusiastically. The culture shift has been remarkable—students and staff alike show greater responsibility.',
            author: 'Fatima Demir',
            title: 'Vice Principal, Izmir Academy',
          },
        ]
      }
    : {
        sectionTitle: 'Eğitimciler Ne Diyor',
        testimonials: [
          {
            quote: 'Leader in Me okulumuzun kültürünü dönüştürdü. Öğrenciler artık kendi öğrenmelerine sahip çıkıyor ve dikkate değer liderlik özellikleri gösteriyor.',
            author: 'Sarah Johnson',
            title: 'Müdür, İstanbul Uluslararası Okulu',
          },
          {
            quote: 'Çerçeve bize öğrencilerimizde karakter ve liderlik geliştirmek için açık araçlar sağladı. Akademik performansta ölçülebilir bir fark yaratmıştır.',
            author: 'Dr. Mehmet Yılmaz',
            title: 'Müdür, Ankara Eğitim Bölgesi',
          },
          {
            quote: 'Öğretmenlerimiz 7 Alışkanlıklar yaklaşımını coşkuyla benimsediler. Kültür değişimi dikkat çekici olmuştur—öğrenciler ve personel daha büyük sorumluluk gösteriyor.',
            author: 'Fatima Demir',
            title: 'Müdür Yardımcısı, İzmir Akademisi',
          },
        ]
      };

  const delayClasses = ['delay-0', 'delay-100', 'delay-200'];

  return (
    <section ref={ref} className="py-20 md:py-28 bg-muted overflow-hidden">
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
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-sm p-8 space-y-6 hover:shadow-lg transition-all duration-700 transform ${
                hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              } ${delayClasses[index]}`}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-secondary text-secondary"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/70 leading-relaxed text-lg italic">
                "{testimonial.quote}"
              </p>

              {/* Author info */}
              <div className="space-y-1 pt-4 border-t border-border">
                <p className="font-semibold text-primary">
                  {testimonial.author}
                </p>
                <p className="text-sm text-foreground/60">
                  {testimonial.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
