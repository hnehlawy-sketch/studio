'use server';

import { Resend } from 'resend';

export async function submitContactForm(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return { success: false, error: 'The server is not configured to send emails.' };
  }
  
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      // هام: يجب تغيير هذا البريد إلى نطاق قمت بتثبيته في Resend
      from: 'Aman Contact Form <onboarding@resend.dev>',
      to: 'info@ai-aman.online',
      subject: `رسالة جديدة من ${name}`,
      reply_to: email,
      html: `
        <h1>رسالة جديدة من نموذج التواصل</h1>
        <p><strong>الاسم:</strong> ${name}</p>
        <p><strong>البريد الإلكتروني:</strong> ${email}</p>
        <hr>
        <p><strong>الرسالة:</strong></p>
        <p>${message}</p>
      `
    });

    return { success: true };
  } catch (error) {
    console.error('Error sending email with Resend:', error);
    return { success: false, error: 'حدث خطأ أثناء محاولة إرسال الرسالة.' };
  }
}
