import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Bot, BrainCircuit, Code, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <BrainCircuit className="h-10 w-10" />,
    title: 'حلول تعلم الآلة',
    description: 'نماذج مخصصة لتحليل البيانات والتنبؤ بالنتائج المستقبلية.',
  },
  {
    icon: <Search className="h-10 w-10" />,
    title: 'معالجة اللغات الطبيعية',
    description: 'فهم وتحليل وتوليد اللغة البشرية لمهام مثل الترجمة والتلخيص.',
  },
  {
    icon: <Code className="h-10 w-10" />,
    title: 'تطبيقات مخصصة',
    description:
      'بناء تطبيقات ذكاء اصطناعي متكاملة مصممة خصيصًا لتلبية احتياجات عملك.',
  },
];

const chatAmanAiImage = PlaceHolderImages.find(p => p.id === 'chat-aman-ai-showcase');

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative flex h-[calc(100vh-5rem)] w-full flex-col items-center justify-center overflow-hidden bg-background">
        <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute h-96 w-96 rounded-full bg-primary/50 -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute h-96 w-96 rounded-full bg-accent/50 translate-x-1/2 translate-y-1/2 bottom-0 right-0 blur-3xl"></div>
        </div>
        <div className="container z-10 mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight text-transparent md:text-7xl bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x bg-[200%_auto]">
            Aman AI Solutions
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            نهتم بتطوير وتقديم الحلول التقنية والتطبيقات الخاصة بالذكاء الصناعي
            وإدخاله في كافة مناحي الحياة العملية.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/idea-generator">
                اكتشف حلول الذكاء الاصطناعي <ArrowRight className="mr-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">تواصل معنا</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold">ماذا نقدم؟</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/70">
              حلول ذكاء اصطناعي مبتكرة لتمكين أعمالك ودفعها نحو المستقبل.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              >
                <CardHeader className="items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-foreground/70">
                  {feature.description}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="chat-app" className="py-20 md:py-32 bg-card">
         <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
              <Bot className="h-5 w-5 mr-2" /> تطبيقنا المميز
            </div>
            <h2 className="font-headline text-4xl font-bold">
              نقدم لكم Chat Aman AI
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              جرّب مستقبل المحادثة مع مساعدنا الذكي. احصل على إجابات فورية،
              أفكار إبداعية، والمزيد.
            </p>
            <Button asChild size="lg" className="mt-8">
              <a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer">
                جرب الآن <ArrowRight className="mr-2 h-5 w-5" />
              </a>
            </Button>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            {chatAmanAiImage && (
              <Image
                src={chatAmanAiImage.imageUrl}
                alt="Chat Aman AI application screenshot"
                width={600}
                height={450}
                className="rounded-lg shadow-2xl shadow-primary/20"
                data-ai-hint={chatAmanAiImage.imageHint}
              />
            )}
          </div>
        </div>
      </section>

      <section id="idea-generator" className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl font-bold">
            هل لديك فكرة أو مشكلة؟
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/70">
            استخدم أداتنا لتوليد أفكار حلول الذكاء الاصطناعي التي يمكن أن تحدث
            ثورة في عملك. أدخل مجالك أو المشكلة التي تواجهها واحصل على
            اقتراحات مبتكرة على الفور.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/idea-generator">
              جرّب مولد الأفكار <ArrowRight className="mr-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

declare module 'react' {
  interface CSSProperties {
    '--gradient-angle'?: string;
  }
}
