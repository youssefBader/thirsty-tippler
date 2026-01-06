# Email Setup Instructions

The contact and booking forms are now configured to send emails to `info@thirstytippler.com`.

## Setup Steps

1. **Create a Resend account**
   - Go to https://resend.com
   - Sign up for a free account
   - Navigate to API Keys section

2. **Get your API Key**
   - Create a new API key in Resend dashboard
   - Copy the API key (starts with `re_`)

3. **Configure Environment Variable**
   - Create a `.env.local` file in the root directory
   - Add your Resend API key:
     ```
     RESEND_API_KEY=re_your_api_key_here
     ```

4. **Verify Your Domain (Optional but Recommended)**
   - In Resend dashboard, go to Domains
   - Add and verify your domain (thirstytippler.com)
   - Update the `from` email in the API routes to use your verified domain:
     - `app/api/contact/route.ts` - Change `onboarding@resend.dev` to `noreply@thirstytippler.com`
     - `app/api/booking/route.ts` - Change `onboarding@resend.dev` to `noreply@thirstytippler.com`

5. **Test the Forms**
   - Start your development server: `npm run dev`
   - Submit a test message through the contact form
   - Submit a test booking request
   - Check `info@thirstytippler.com` inbox for the emails

## Email Configuration

- **Contact Form**: Sends to `info@thirstytippler.com` with subject "New Contact Form Submission from [Name]"
- **Booking Form**: Sends to `info@thirstytippler.com` with subject "New Booking Request from [Name] - [Event Type] on [Date]"

Both emails include:
- All form field data
- HTML formatted email
- Reply-to set to the customer's email address

## Troubleshooting

- If emails aren't sending, check the browser console and server logs for errors
- Verify your API key is correct in `.env.local`
- Make sure `.env.local` is in the root directory (same level as `package.json`)
- Restart your development server after adding/changing environment variables

