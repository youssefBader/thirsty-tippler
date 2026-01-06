import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, eventType, eventDate, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const emailContent = `
New Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Event Type: ${eventType || 'Not specified'}
Event Date: ${eventDate || 'Not specified'}

Message:
${message}

---
This email was sent from the Thirsty Tippler contact form.
Reply directly to this email to respond to ${name} at ${email}
    `.trim();

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #5c4a3a;">New Contact Form Submission</h2>
        <div style="background-color: #f5f1eb; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Event Type:</strong> ${eventType || 'Not specified'}</p>
          <p><strong>Event Date:</strong> ${eventDate || 'Not specified'}</p>
        </div>
        <div style="margin: 20px 0;">
          <h3 style="color: #5c4a3a;">Message:</h3>
          <p style="white-space: pre-wrap; background-color: #f9f9f9; padding: 15px; border-radius: 4px;">${message}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">
          This email was sent from the Thirsty Tippler contact form.<br>
          Reply directly to this email to respond to ${name} at ${email}
        </p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: 'Thirsty Tippler Contact Form <onboarding@resend.dev>', // Update with your verified domain
      to: ['info@thirstytippler.com'],
      subject: `New Contact Form Submission from ${name}`,
      text: emailContent,
      html: htmlContent,
      replyTo: email,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Failed to send email', details: error },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

