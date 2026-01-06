# Google Maps Address Autocomplete Setup

The booking form now includes address autocomplete functionality using Google Places API.

## Setup Steps

1. **Get a Google Maps API Key**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the following APIs:
     - Places API
     - Maps JavaScript API (optional, but recommended)

2. **Create API Key**
   - Go to "Credentials" in the Google Cloud Console
   - Click "Create Credentials" → "API Key"
   - Copy your API key

3. **Restrict Your API Key (Recommended)**
   - Click on your API key to edit it
   - Under "API restrictions", select "Restrict key"
   - Choose "Places API" and "Maps JavaScript API"
   - Under "Application restrictions", you can restrict by HTTP referrer for web apps

4. **Add API Key to Environment Variables**
   - Create or update `.env.local` file in the root directory
   - Add your Google Maps API key:
     ```
     NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
     ```

5. **Restart Development Server**
   - Stop your dev server (Ctrl+C)
   - Run `npm run dev` again

## Features

- **Date Validation**: Date pickers now prevent selecting dates before today
- **Address Autocomplete**: Location field provides smart address suggestions as you type
- **Valid Addresses**: Only real, validated addresses from Google Places are suggested

## Testing

1. Go to the booking form
2. Try selecting a date - past dates should be disabled
3. Start typing an address in the location field - you should see suggestions appear
4. Select a suggestion to auto-fill the complete address

## Troubleshooting

- If autocomplete doesn't work, check the browser console for errors
- Verify your API key is correct in `.env.local`
- Make sure the Places API is enabled in Google Cloud Console
- Check that your API key has the correct restrictions/permissions
- Restart your development server after adding/changing the API key

## Cost

Google Maps Platform offers a free tier:
- $200 free credit per month
- Places API: $17 per 1,000 requests (after free tier)
- Most small websites stay within the free tier

