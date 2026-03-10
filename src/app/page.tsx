'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChatMockup } from '@/components/chat-mockup';
import {
  Wallet,
  Landmark,
  Stethoscope,
  Scale,
  Store,
  ArrowLeft,
} from 'lucide-react';

const aiTechImage = PlaceHolderImages.find(p => p.id === 'ai-technology');
const futureProjects = [
  {
    name: 'Aman Wallet Crypto',
    description: 'محفظة رقمية آمنة لتداول وإدارة العملات المشفرة بسهولة.',
    icon: Wallet,
  },
  {
    name: 'Aman Wallet Pay',
    description: 'نظام دفع إلكتروني متكامل يسهل عمليات الشراء والتحويلات المالية.',
    icon: Landmark,
  },
  {
    name: 'Dr. Aman',
    description: 'منصة طبية تقدم استشارات وخدمات صحية عن بعد باستخدام أحدث التقنيات.',
    icon: Stethoscope,
  },
  {
    name: 'Aman Lawyer',
    description: 'مساعد قانوني ذكي يقدم استشارات ومعلومات قانونية موثوقة.',
    icon: Scale,
  },
  {
    name: 'Aman Store',
    description: 'منصة تجارة إلكترونية ذكية توفر تجربة تسوق فريدة وشخصية.',
    icon: Store,
  },
];

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
      observer.observe(element);
    });

    const timeoutId = setTimeout(() => {
      document.querySelectorAll('.fade-in').forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          element.classList.add('visible');
        }
      });
    }, 100);

    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        .bg-gradient-subtle {
          background: radial-gradient(circle at top, hsl(var(--primary) / 0.05) 0%, hsl(var(--background)) 40%);
        }
        .feature-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid hsl(var(--border));
        }
        .feature-card:hover {
          transform: translateY(-5px);
          border-color: hsl(var(--primary) / 0.5);
          box-shadow: 0 10px 30px -10px hsl(var(--primary) / 0.2);
        }
        .animation-pulse {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          50% {
            opacity: .3;
          }
        }
      `}</style>
      <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-subtle min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center fade-in">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 flex flex-col items-center gap-2">
            <span>نصنع مستقبل التكنولوجيا</span>
            <span className="text-gradient">في سوريا والعالم</span>
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-muted-foreground mb-10 leading-relaxed">
            نحن مطورون للحلول التقنية، ونسعى لنكون سبّاقين في عالم
            التكنولوجيا من خلال dمج أحدث الابتكارات لخدمة مجتمعنا.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-all transform hover:scale-105 shadow-[0_0_20px_hsl(var(--primary)/0.3)] flex items-center justify-center gap-2">
              الدردشة مع Chat Aman AI
              <ArrowLeft className="w-5 h-5" />
            </a>
            <Link href="#about" className="border border-input text-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center">
              اكتشف رؤيتنا
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center fade-in">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">من نحن</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">ابتكار بلا حدود، لغدٍ أفضل.</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                في <strong>Aman</strong>، نحن لا نكتفي بمواكبة التكنولوجيا،
                بل نسعى لتطويعها وتطويرها. نحن مؤسسة متخصصة في ابتكار الحلول
                التقنية عبر دمج أحدث التقنيات العالمية من شركاء موثوقين.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                رؤيتنا تتلخص في إدخال الحلول التكنولوجية المتطورة في كافة
                مناحي الحياة العملية، سواء للشركات أو الأفراد في سوريا
                والعالم، بهدف تسهيل المهام، أتمتة العمليات المعقدة، ورفع مستوى
                الإنتاجية.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold text-foreground">حلول مبتكرة وسريعة</h4>
                  <p className="text-sm text-muted-foreground/80">نصمم حلولنا لمعالجة التحديات بلمح البصر.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-3xl opacity-20 animation-pulse"></div>
              {aiTechImage && (
                <Image src={aiTechImage.imageUrl} alt={aiTechImage.description} width={1000} height={500} data-ai-hint={aiTechImage.imageHint} className="relative rounded-3xl object-cover h-[500px] w-full border border-border shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" />
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">مجالات اختصاصنا</h2>
            <p className="text-muted-foreground text-lg">نقدم طيفاً واسعاً من الحلول التقنية التي تغطي احتياجات العصر الرقمي الحديث.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="feature-card bg-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center mb-6 border border-border">
                <svg className="w-7 h-7 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">تطوير التطبيقات الذكية</h3>
              <p className="text-muted-foreground leading-relaxed">برمجة وتصميم تطبيقات تعتمد على أحدث التقنيات لتوفير تجربة مستخدم استثنائية وذكية.</p>
            </div>
            <div className="feature-card bg-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center mb-6 border border-border">
                <svg className="w-7 h-7 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">تحليل البيانات الضخمة</h3>
              <p className="text-muted-foreground leading-relaxed">استخراج القيمة من البيانات المعقدة وتحويلها إلى قرارات استراتيجية تدعم نمو أعمالك.</p>
            </div>
            <div className="feature-card bg-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center mb-6 border border-border">
                <svg className="w-7 h-7 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">أتمتة العمليات (RPA)</h3>
              <p className="text-muted-foreground leading-relaxed">تقليل التدخل البشري في المهام الروتينية من خلال روبوتات برمجية دقيقة لا تعرف التعب.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-primary rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 fade-in">
          <div className="bg-gradient-to-b from-muted to-background border border-border rounded-3xl p-8 md:p-16 text-center shadow-2xl">
            <div className="inline-block bg-primary/10 text-primary font-semibold px-4 py-1 rounded-full text-sm mb-6 border border-primary/20">
              المنتج الرئيسي
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-foreground">
              تعرّف على <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">Chat Aman AI</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              مساعدك الذكي الشخصي. نموذج لغوي متطور صُمم ليفهمك، يساعدك في كتابة المحتوى، برمجة الأكواد، الإجابة عن أعقد الأسئلة، وإنجاز مهامك اليومية بكفاءة لم يسبق لها مثيل.
            </p>
            <a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="inline-block">
              <ChatMockup />
            </a>
          </div>
        </div>
      </section>
      
      <section id="future-projects" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">مشاريعنا المستقبلية</h2>
            <p className="text-muted-foreground text-lg">نحن نعمل باستمرار على تطوير حلول مبتكرة لتلبية احتياجات المستقبل.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {futureProjects.map((project) => (
              <div key={project.name} className="feature-card bg-card p-8 rounded-2xl text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6 border border-border mx-auto">
                  <project.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{project.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

    