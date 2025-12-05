# BluapeDev Platform Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```

   Then edit `.env.local` and add:
   - Your Resend API key (get it from https://resend.com/api-keys)
   - Your contact email address

3. **Update Calendly link:**
   - Open `app/book-consultation/page.tsx`
   - Replace the `data-url` with your Calendly booking link
   - Example: `https://calendly.com/your-username/30min`

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   Open http://localhost:3000 to view the site.

## Customization

### Update Your Content

1. **Services**: Edit `lib/data/services.ts` to modify service offerings
2. **Portfolio**: Replace placeholder projects in `lib/data/portfolio.ts` with your real projects
3. **Testimonials**: Update `lib/data/testimonials.ts` with actual client feedback
4. **FAQs**: Customize questions in `lib/data/faqs.ts`

### Update Branding

1. **Company Name**: Search for "BluapeDev" across the project and replace with your brand name
2. **Logo**: Update the text logo in `components/Header.tsx` (line 22) or add an image
3. **Colors**: Modify colors in `app/globals.css` if you want a different color scheme
4. **Footer**: Update social links and contact info in `components/Footer.tsx`

### Add Real Portfolio Images

Replace the emoji placeholders with real images:
1. Add images to the `public/` directory
2. Update `thumbnail` paths in `lib/data/portfolio.ts`
3. Update the portfolio page to use `<Image>` components from `next/image`

## Environment Variables

Required for production:

```bash
RESEND_API_KEY=       # Get from https://resend.com
CONTACT_EMAIL=        # Where service requests will be sent
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Any platform supporting Node.js

## Pages Overview

- `/` - Home page with hero, services overview, portfolio preview
- `/services` - Detailed services page with comparison table
- `/portfolio` - Full portfolio showcase
- `/faq` - FAQ with search and filtering
- `/request-service` - Multi-step service request form
- `/book-consultation` - Calendly booking integration

## Testing Form Submissions

With Resend test domain:
1. Use `onboarding@resend.dev` as the sender in `app/api/submit-request/route.ts`
2. Test emails will appear in your Resend dashboard
3. For production, verify your domain in Resend and update sender email

## Next Steps

1. Add your Resend API key and test form submissions
2. Add your Calendly link
3. Replace placeholder content with your real projects and testimonials
4. Customize colors and branding to match your style
5. Deploy to production

## Support

For questions or issues, refer to:
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS v4: https://tailwindcss.com/docs
- Resend: https://resend.com/docs
- Calendly: https://help.calendly.com
