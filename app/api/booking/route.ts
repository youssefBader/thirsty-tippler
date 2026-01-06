import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      eventType,
      eventDate,
      eventTime,
      guestCount,
      location,
      specialRequests,
    } = body;

    // Validate required fields
    if (!name || !email || !phone || !eventType || !eventDate || !guestCount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const emailContent = `
New Booking Request

Contact Information:
Name: ${name}
Email: ${email}
Phone: ${phone}

Event Details:
Event Type: ${eventType}
Event Date: ${eventDate}
Event Time: ${eventTime || 'Not specified'}
Expected Guest Count: ${guestCount}
Location: ${location || 'Not specified'}

Special Requests:
${specialRequests || 'None'}

---
This email was sent from the Thirsty Tippler booking form.
Reply directly to this email to respond to ${name} at ${email}
    `.trim();

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #5c4a3a;">New Booking Request</h2>
        
        <div style="background-color: #f5f1eb; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #5c4a3a; margin-top: 0;">Contact Information</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
        </div>

        <div style="background-color: #f5f1eb; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #5c4a3a; margin-top: 0;">Event Details</h3>
          <p><strong>Event Type:</strong> ${eventType}</p>
          <p><strong>Event Date:</strong> ${eventDate}</p>
          <p><strong>Event Time:</strong> ${eventTime || 'Not specified'}</p>
          <p><strong>Expected Guest Count:</strong> ${guestCount}</p>
          <p><strong>Location:</strong> ${location || 'Not specified'}</p>
        </div>

        ${specialRequests ? `
        <div style="margin: 20px 0;">
          <h3 style="color: #5c4a3a;">Special Requests:</h3>
          <p style="white-space: pre-wrap; background-color: #f9f9f9; padding: 15px; border-radius: 4px;">${specialRequests}</p>
        </div>
        ` : ''}

        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">
          This email was sent from the Thirsty Tippler booking form.<br>
          Reply directly to this email to respond to ${name} at ${email}
        </p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: 'Thirsty Tippler Booking Form <onboarding@resend.dev>', // Update with your verified domain
      to: ['info@thirstytippler.com'],
      subject: `New Booking Request from ${name} - ${eventType} on ${eventDate}`,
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

