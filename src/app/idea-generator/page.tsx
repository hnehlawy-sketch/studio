'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateIdeasAction } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Loader2, ServerCrash, Sparkles } from 'lucide-react';
import type { AISolutionIdeaGeneratorOutput } from '@/ai/flows/ai-solution-idea-generator';

const initialState: {
  solutionIdeas?: AISolutionIdeaGeneratorOutput['solutionIdeas'];
  error?: string;
} = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          جاري التوليد...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          ولّد الأفكار
        </>
      )}
    </Button>
  );
}

export default function IdeaGeneratorPage() {
  const [state, formAction] = useActionState(generateIdeasAction, initialState);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <Lightbulb className="mx-auto h-12 w-12 text-primary" />
        <h1 className="font-headline mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          مولد أفكار الحلول بالذكاء الاصطناعي
        </h1>
        <p className="mt-6 text-lg text-foreground/80">
          أطلق العنان لقوة الذكاء الاصطناعي لعملك. صف مجالك أو مشكلتك، ودعنا
          نقترح عليك حلولاً مبتكرة.
        </p>
      </div>

      <Card className="mt-12">
        <form action={formAction}>
          <CardHeader>
            <CardTitle>أخبرنا عن احتياجاتك</CardTitle>
            <CardDescription>
              كلما زادت التفاصيل، كانت الأفكار أفضل.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="industry">مجال العمل (اختياري)</Label>
              <Input
                id="industry"
                name="industry"
                placeholder="مثال: الرعاية الصحية، التجزئة، التمويل"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="problemStatement">
                وصف المشكلة (اختياري)
              </Label>
              <Textarea
                id="problemStatement"
                name="problemStatement"
                placeholder="صف التحدي الذي تواجهه أو العملية التي ترغب في تحسينها..."
                rows={4}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col">
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.error && (
        <Alert variant="destructive" className="mt-8">
          <ServerCrash className="h-4 w-4" />
          <AlertTitle>حدث خطأ</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.solutionIdeas && (
        <div className="mt-12">
          <h2 className="mb-6 text-center font-headline text-3xl font-bold">
            الأفكار المقترحة
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {state.solutionIdeas.map((idea, index) => (
              <AccordionItem
                value={`item-${index}`}
                key={index}
                className="rounded-lg border-b-0 bg-card"
              >
                <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                  {idea.title}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <p className="mb-4 text-foreground/80">{idea.description}</p>
                  <div className="mb-4">
                    <h4 className="mb-2 font-semibold">التقنيات المستخدمة:</h4>
                    <div className="flex flex-wrap gap-2">
                      {idea.aiTechnologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-2 font-semibold">الفوائد المحتملة:</h4>
                    <ul className="list-inside list-disc space-y-1 text-foreground/80">
                      {idea.potentialBenefits.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
