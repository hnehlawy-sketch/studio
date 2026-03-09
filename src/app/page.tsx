'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const aiTechImage = PlaceHolderImages.find(p => p.id === 'ai-technology');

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

    // Trigger animations for elements already in view on load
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
          background: radial-gradient(circle at top, rgba(16, 163, 127, 0.15) 0%, rgba(0,0,0,1) 40%);
        }
        .feature-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .feature-card:hover {
          transform: translateY(-5px);
          border-color: rgba(16, 163, 127, 0.5);
          box-shadow: 0 10px 30px -10px rgba(16, 163, 127, 0.3);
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
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            نعيد صياغة المستقبل <br />
            بواسطة <span className="text-gradient">الذكاء الاصطناعي</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10 leading-relaxed">
            في AI Aman، نهتم بتطوير وتقديم الحلول التقنية المتقدمة وتطبيقات الذكاء الاصطناعي، لندمجها بسلاسة في كافة مناحي حياتك العملية واليومية.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="bg-white text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-200 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2">
              الدردشة مع Chat Aman AI
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
            <Link href="#about" className="border border-gray-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center">
              اكتشف رؤيتنا
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center fade-in">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">من نحن</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">ابتكار بلا حدود، ذكاء يخدم الإنسان.</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                نحن في <strong>AI Aman</strong> لا نكتفي بمواكبة التكنولوجيا، بل نصنعها. نحن مؤسسة متخصصة في ابتكار الحلول التقنية المعتمدة بشكل كامل على خوارزميات الذكاء الاصطناعي التوليدي والتحليلي.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                رؤيتنا تتلخص في إدخال تقنيات الذكاء الاصطناعي في كافة مناحي الحياة العملية، سواء للشركات أو الأفراد، بهدف تسهيل المهام، أتمتة العمليات المعقدة، ورفع مستوى الإنتاجية إلى أقصى حد ممكن.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold text-white">سرعة ودقة فائقة</h4>
                  <p className="text-sm text-gray-500">حلولنا مصممة لمعالجة البيانات بلمح البصر.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-3xl opacity-20 animation-pulse"></div>
              {aiTechImage && (
                <Image src={aiTechImage.imageUrl} alt={aiTechImage.description} width={1000} height={500} data-ai-hint={aiTechImage.imageHint} className="relative rounded-3xl object-cover h-[500px] w-full border border-gray-800 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" />
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">مجالات اختصاصنا</h2>
            <p className="text-gray-400 text-lg">نقدم طيفاً واسعاً من الحلول التقنية التي تغطي احتياجات العصر الرقمي الحديث.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="feature-card bg-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mb-6 border border-gray-800">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">تطوير التطبيقات الذكية</h3>
              <p className="text-gray-400 leading-relaxed">برمجة وتصميم تطبيقات تعتمد على تعلم الآلة لتوفير تجربة مستخدم استثنائية وذكية.</p>
            </div>
            <div className="feature-card bg-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mb-6 border border-gray-800">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">تحليل البيانات الضخمة</h3>
              <p className="text-gray-400 leading-relaxed">استخراج القيمة من البيانات المعقدة وتحويلها إلى قرارات استراتيجية تدعم نمو أعمالك.</p>
            </div>
            <div className="feature-card bg-card p-8 rounded-2xl">
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mb-6 border border-gray-800">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">أتمتة العمليات (RPA)</h3>
              <p className="text-gray-400 leading-relaxed">تقليل التدخل البشري في المهام الروتينية من خلال روبوتات برمجية دقيقة لا تعرف التعب.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-card"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-primary rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 fade-in">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-3xl p-8 md:p-16 text-center shadow-2xl">
            <div className="inline-block bg-white/10 text-primary font-semibold px-4 py-1 rounded-full text-sm mb-6 border border-primary/20">
              المنتج الرئيسي
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-white">
              تعرّف على <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Chat Aman AI</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
              مساعدك الذكي الشخصي. نموذج لغوي متطور صُمم ليفهمك، يساعدك في كتابة المحتوى، برمجة الأكواد، الإجابة عن أعقد الأسئلة، وإنجاز مهامك اليومية بكفاءة لم يسبق لها مثيل.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-3 group">
                ابدأ المحادثة مجاناً
                <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18"></path></svg>
              </a>
            </div>

            <div className="mt-16 mx-auto max-w-4xl bg-[#111] rounded-t-2xl border-t border-x border-gray-700 h-64 overflow-hidden relative shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-[#0a0a0a]">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="mx-auto text-xs text-gray-500 font-mono">chat.ai-aman.online</div>
              </div>
              <div className="p-6 text-left">
                <div className="flex gap-4 items-start mb-6">
                  <div className="w-8 h-8 rounded bg-gray-700 flex-shrink-0"></div>
                  <div className="bg-gray-800 rounded-2xl rounded-tl-none px-4 py-2 text-gray-300 w-3/4">مرحباً، كيف يمكنني مساعدتك في تطوير أعمالك اليوم؟</div>
                </div>
                <div className="flex gap-4 items-start flex-row-reverse mb-6">
                  <div className="w-8 h-8 rounded bg-primary flex-shrink-0"></div>
                  <div className="bg-primary/20 border border-primary/30 rounded-2xl rounded-tr-none px-4 py-2 text-white w-2/4">أحتاج مساعدة في أتمتة مهامي.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
