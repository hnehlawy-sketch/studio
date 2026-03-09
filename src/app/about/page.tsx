import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BrainCircuit, Eye, Target } from 'lucide-react';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'علي الأحمد',
    role: 'المؤسس والرئيس التنفيذي',
    image: PlaceHolderImages.find(p => p.id === 'team-member-1'),
  },
  {
    name: 'فاطمة الزهراء',
    role: 'رئيسة قسم أبحاث الذكاء الاصطناعي',
    image: PlaceHolderImages.find(p => p.id === 'team-member-2'),
  },
  {
    name: 'خالد المصري',
    role: 'كبير مهندسي تعلم الآلة',
    image: PlaceHolderImages.find(p => p.id === 'team-member-3'),
  },
  {
    name: 'نور الشام',
    role: 'مديرة تطوير المنتجات',
    image: PlaceHolderImages.find(p => p.id === 'team-member-4'),
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight md:text-6xl">
            نصنع مستقبل التكنولوجيا
          </h1>
          <p className="mt-6 text-lg text-foreground/80 md:text-xl">
            في AI Aman، نحن مطورون للحلول التقنية لِنَكون سبّاقين في عالم
            التكنولوجيا. مهمتنا هي دمج أحدث التقنيات، بما في ذلك حلول الذكاء
            الاصطناعي من شركاء عالميين، لخدمة عملائنا في سوريا وحول العالم.
          </p>
        </div>
      </div>

      <div className="bg-card py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            <div>
              <h2 className="text-base font-semibold leading-7 text-primary">
                فلسفتنا
              </h2>
              <p className="font-headline mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                القيم التي تقودنا
              </p>
              <p className="mt-6 text-base leading-7 text-foreground/70">
                نحن نؤمن بأن التكنولوجيا يجب أن تخدم الإنسانية. قيمنا الأساسية
                هي الابتكار والنزاهة والتميز، وهي توجه كل ما نقوم به.
              </p>
            </div>
            <dl className="col-span-2 grid grid-cols-1 gap-x-8 gap-y-16 text-base leading-7 sm:grid-cols-2 lg:gap-y-20">
              <div className="relative pl-9">
                <dt className="inline font-semibold text-foreground">
                  <Target className="absolute left-1 top-1 h-5 w-5 text-primary" />
                  مهمتنا
                </dt>
                <dd className="inline text-foreground/70">
                  : تمكين الشركات والأفراد من خلال حلول تقنية قوية وبديهية.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline font-semibold text-foreground">
                  <Eye className="absolute left-1 top-1 h-5 w-5 text-primary" />
                  رؤيتنا
                </dt>
                <dd className="inline text-foreground/70">
                  : أن نكون روادًا في دمج أحدث الحلول التكنولوجية في الحياة
                  اليومية، لجعلها أكثر كفاءة وإبداعًا.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline font-semibold text-foreground">
                  <BrainCircuit className="absolute left-1 top-1 h-5 w-5 text-primary" />
                  نهجنا
                </dt>
                <dd className="inline text-foreground/70">
                  : الجمع بين الحلول المبتكرة والتصميم الذي يركز على الإنسان
                  لإنشاء خدمات ليست فقط ذكية ولكنها أيضًا سهلة الاستخدام.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              تعرف على فريقنا
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground/70">
              العقول المبدعة التي تقف وراء ابتكاراتنا. فريقنا من الخبراء متحمس
              لتحويل الأفكار إلى واقع.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <Avatar className="mx-auto h-32 w-32 border-4 border-primary/50">
                   {member.image && (
                    <AvatarImage
                      src={member.image.imageUrl}
                      alt={member.name}
                      data-ai-hint={member.image.imageHint}
                    />
                  )}
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="mt-6 text-xl font-semibold leading-7 tracking-tight text-foreground">
                  {member.name}
                </h3>
                <p className="text-sm leading-6 text-primary">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
