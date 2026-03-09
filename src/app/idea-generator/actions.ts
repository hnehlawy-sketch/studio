'use server';

import {
  generateAISolutionIdeas,
  type AISolutionIdeaGeneratorOutput,
} from '@/ai/flows/ai-solution-idea-generator';

export async function generateIdeasAction(
  prevState: {
    solutionIdeas?: AISolutionIdeaGeneratorOutput['solutionIdeas'];
    error?: string;
  },
  formData: FormData
): Promise<{
  solutionIdeas?: AISolutionIdeaGeneratorOutput['solutionIdeas'];
  error?: string;
}> {
  const industry = formData.get('industry') as string;
  const problemStatement = formData.get('problemStatement') as string;

  try {
    const result = await generateAISolutionIdeas({
      industry: industry || undefined,
      problemStatement: problemStatement || undefined,
    });

    if (!result.solutionIdeas || result.solutionIdeas.length === 0) {
      return {
        error:
          'لم نتمكن من توليد أفكار. يرجى محاولة تعديل المدخلات الخاصة بك.',
      };
    }

    return { solutionIdeas: result.solutionIdeas };
  } catch (e) {
    console.error(e);
    return {
      error:
        'حدث خطأ غير متوقع أثناء توليد الأفكار. يرجى المحاولة مرة أخرى لاحقًا.',
    };
  }
}
