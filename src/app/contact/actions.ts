'use server';

// This is a server action. It runs on the server, not in the browser.
export async function submitContactForm(formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  // --- Placeholder for Email Sending Logic ---
  // To send an email, you need to use an email service provider.
  // This requires secret credentials that cannot be stored in the frontend code.
  //
  // A developer can integrate a service like Nodemailer, SendGrid, or Resend here.
  // For now, we will log the form data to the server console to show it's working.

  console.log('=== New Contact Form Submission ===');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);
  console.log('=================================');
  
  // In a real application, you would return success or failure
  // based on the result of the email sending operation.
  // We will simulate success.
  return { success: true };
}
