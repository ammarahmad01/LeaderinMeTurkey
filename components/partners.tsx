'use client';

import { useIntersectionObserver } from '@/lib/use-intersection-observer';

interface ProudPartnersProps {
  language: 'TR' | 'EN';
}

export function ProudPartners({ language }: ProudPartnersProps) {
  const [ref, hasIntersected] = useIntersectionObserver(0.05);

  const content = language === 'EN'
    ? {
        sectionTitle: 'Our Proud Partners',
        sectionSubtitle: 'Leading educational institutions in Türkiye implementing the leadership development framework.',
        partners: [
          {
            name: 'Galatasaray Lisesi',
            subText: 'Istanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 5L85 20V50C85 71.5 70.2 91 50 95C29.8 91 15 71.5 15 50V20L50 5Z" fill="#A90429" stroke="#E5B13A" strokeWidth="4"/>
                <text x="50" y="52" fill="#E5B13A" fontSize="32" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle" dominantBaseline="middle">G</text>
                <text x="50" y="68" fill="#E5B13A" fontSize="20" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle" dominantBaseline="middle">S</text>
              </svg>
            )
          },
          {
            name: 'Robert College',
            subText: 'Istanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 8L82 25V60C82 76.5 68.5 90 50 94C31.5 90 18 76.5 18 60V25L50 8Z" fill="#0A2240" stroke="#F1F3F5" strokeWidth="4"/>
                <rect x="35" y="35" width="30" height="22" rx="2" fill="white" stroke="#0A2240" strokeWidth="2"/>
                <line x1="50" y1="35" x2="50" y2="57" stroke="#0A2240" strokeWidth="2"/>
                <text x="50" y="75" fill="white" fontSize="14" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" dominantBaseline="middle">1863</text>
              </svg>
            )
          },
          {
            name: 'TED College',
            subText: 'Ankara',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="42" fill="#0C2340" stroke="#C5A059" strokeWidth="4"/>
                <path d="M50 22 L44 55 L56 55 Z" fill="#C5A059"/>
                <circle cx="50" cy="22" r="6" fill="#E31B23"/>
                <path d="M40 28 Q50 16 60 28" stroke="#E31B23" strokeWidth="3" fill="none"/>
                <circle cx="34" cy="48" r="2" fill="#C5A059"/>
                <circle cx="66" cy="48" r="2" fill="#C5A059"/>
                <circle cx="50" cy="72" r="2" fill="#C5A059"/>
              </svg>
            )
          },
          {
            name: 'Bahçeşehir College',
            subText: 'Istanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="15" width="70" height="70" rx="16" fill="#E31B23" stroke="#F9C606" strokeWidth="4"/>
                <text x="36" y="54" fill="white" fontSize="30" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" dominantBaseline="middle">B</text>
                <text x="64" y="54" fill="#F9C606" fontSize="30" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" dominantBaseline="middle">K</text>
                <rect x="25" y="68" width="50" height="4" fill="white"/>
              </svg>
            )
          },
          {
            name: 'Bilfen Schools',
            subText: 'Istanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="42" fill="#0A5C96" stroke="#E5B13A" strokeWidth="4"/>
                <path d="M50 25C36.19 25 25 36.19 25 50C25 63.81 36.19 75 50 75C63.81 75 75 63.81 75 50" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                <circle cx="50" cy="50" r="12" fill="#E5B13A"/>
              </svg>
            )
          },
          {
            name: 'Darüşşafaka Schools',
            subText: 'Istanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 8L82 25V60C82 76.5 68.5 90 50 94C31.5 90 18 76.5 18 60V25L50 8Z" fill="#1C5E3B" stroke="#F1F3F5" strokeWidth="4"/>
                <path d="M50 25 L35 55 L65 55 Z" fill="#E5B13A"/>
                <rect x="47" y="55" width="6" height="15" fill="#E5B13A"/>
                <circle cx="50" cy="22" r="3" fill="white"/>
              </svg>
            )
          }
        ]
      }
    : {
        sectionTitle: 'Gurur Duyduğumuz Ortaklarımız',
        sectionSubtitle: 'Türkiye genelinde liderlik gelişim çerçevesini uygulayan öncü eğitim kurumları.',
        partners: [
          {
            name: 'Galatasaray Lisesi',
            subText: 'İstanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 5L85 20V50C85 71.5 70.2 91 50 95C29.8 91 15 71.5 15 50V20L50 5Z" fill="#A90429" stroke="#E5B13A" strokeWidth="4"/>
                <text x="50" y="52" fill="#E5B13A" fontSize="32" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle" dominantBaseline="middle">G</text>
                <text x="50" y="68" fill="#E5B13A" fontSize="20" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle" dominantBaseline="middle">S</text>
              </svg>
            )
          },
          {
            name: 'Robert Koleji',
            subText: 'İstanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 8L82 25V60C82 76.5 68.5 90 50 94C31.5 90 18 76.5 18 60V25L50 8Z" fill="#0A2240" stroke="#F1F3F5" strokeWidth="4"/>
                <rect x="35" y="35" width="30" height="22" rx="2" fill="white" stroke="#0A2240" strokeWidth="2"/>
                <line x1="50" y1="35" x2="50" y2="57" stroke="#0A2240" strokeWidth="2"/>
                <text x="50" y="75" fill="white" fontSize="14" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" dominantBaseline="middle">1863</text>
              </svg>
            )
          },
          {
            name: 'TED Koleji',
            subText: 'Ankara',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="42" fill="#0C2340" stroke="#C5A059" strokeWidth="4"/>
                <path d="M50 22 L44 55 L56 55 Z" fill="#C5A059"/>
                <circle cx="50" cy="22" r="6" fill="#E31B23"/>
                <path d="M40 28 Q50 16 60 28" stroke="#E31B23" strokeWidth="3" fill="none"/>
                <circle cx="34" cy="48" r="2" fill="#C5A059"/>
                <circle cx="66" cy="48" r="2" fill="#C5A059"/>
                <circle cx="50" cy="72" r="2" fill="#C5A059"/>
              </svg>
            )
          },
          {
            name: 'Bahçeşehir Koleji',
            subText: 'İstanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="15" width="70" height="70" rx="16" fill="#E31B23" stroke="#F9C606" strokeWidth="4"/>
                <text x="36" y="54" fill="white" fontSize="30" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" dominantBaseline="middle">B</text>
                <text x="64" y="54" fill="#F9C606" fontSize="30" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" dominantBaseline="middle">K</text>
                <rect x="25" y="68" width="50" height="4" fill="white"/>
              </svg>
            )
          },
          {
            name: 'Bilfen Okulları',
            subText: 'İstanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="42" fill="#0A5C96" stroke="#E5B13A" strokeWidth="4"/>
                <path d="M50 25C36.19 25 25 36.19 25 50C25 63.81 36.19 75 50 75C63.81 75 75 63.81 75 50" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                <circle cx="50" cy="50" r="12" fill="#E5B13A"/>
              </svg>
            )
          },
          {
            name: 'Darüşşafaka Okulları',
            subText: 'İstanbul',
            logo: (
              <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 8L82 25V60C82 76.5 68.5 90 50 94C31.5 90 18 76.5 18 60V25L50 8Z" fill="#1C5E3B" stroke="#F1F3F5" strokeWidth="4"/>
                <path d="M50 25 L35 55 L65 55 Z" fill="#E5B13A"/>
                <rect x="47" y="55" width="6" height="15" fill="#E5B13A"/>
                <circle cx="50" cy="22" r="3" fill="white"/>
              </svg>
            )
          }
        ]
      };

  const delayClasses = ['delay-0', 'delay-[75ms]', 'delay-[150ms]', 'delay-[225ms]', 'delay-[300ms]', 'delay-[375ms]'];

  return (
    <section ref={ref} className="py-16 md:py-24 bg-[#fcfcfc] border-b border-muted overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div 
          className={`text-center space-y-4 mb-16 transition-all duration-1000 transform ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
            {content.sectionTitle}
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            {content.sectionSubtitle}
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {content.partners.map((partner, index) => {
            return (
              <a
                key={index}
                href="#"
                className={`flex flex-col items-center justify-center space-y-3 group cursor-pointer focus:outline-none transition-all duration-700 transform ${
                  hasIntersected 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-8 scale-95'
                } ${delayClasses[index]}`}
              >
                {/* Logo wrapper with grayscale filter and opacity transitions */}
                <div className="w-24 h-24 rounded-2xl bg-white border border-muted shadow-sm flex items-center justify-center grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100 group-focus:grayscale-0 group-focus:opacity-100 group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                  {partner.logo}
                </div>

                {/* Partner Metadata */}
                <div className="text-center">
                  <h4 className="font-semibold text-sm text-foreground/80 group-hover:text-primary group-active:text-primary group-focus:text-primary transition-colors">
                    {partner.name}
                  </h4>
                  <p className="text-xs text-foreground/50">
                    {partner.subText}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}

