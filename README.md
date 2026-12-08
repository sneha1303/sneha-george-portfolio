# Sneha George Portfolio

Multi-page portfolio built with Next.js App Router. Pages are rendered by the server by default, with small client components for navigation, animation, smooth scrolling and the enquiry form.

## Stack
- Next.js App Router and React
- Emotion (available for component styling)
- Goober (available for lightweight styling)
- Framer Motion
- Lenis 1.3.23
- Lucide React
- Open Graph metadata, sitemap and robots rules
- EmailJS for optional client-side enquiry delivery
- WhatsApp chat link

## Run locally
```bash
npm install
cp .env.example .env.local
# Update .env.local with your contact details and EmailJS values
npm run dev
```
Open http://localhost:3000.

## EmailJS setup
Create a service and template in EmailJS. The template should use:
- `{{from_name}}`
- `{{reply_to}}`
- `{{message}}`

Add the Service ID, Template ID and Public Key to `.env.local`. These are browser-side EmailJS credentials, not Gmail passwords. For production, add the same variables in Vercel Project Settings → Environment Variables, then redeploy.

## Build
```bash
npm run build
npm run start
```

## Vercel
Import the GitHub repository into Vercel. Framework preset: Next.js. Root directory: `./`. Build command and output directory can remain at their defaults. Add the environment variables from `.env.example` in Vercel before deploying.

## SEO / rendering
The App Router pages are Server Components by default. Each route has metadata, and the project includes generated `/sitemap.xml` and `/robots.txt`. Interactive client components are limited to the menu, reveal animation, Lenis smooth scrolling and contact form.

## Add your profile photo
Create the folder `public/images` and place your photo there with the exact filename `sneha-profile.jpg`. The home page uses this image in the large portrait frame. Use a reasonably high-resolution portrait photo. If you use a different filename, update the `src` in `app/page.js`.

The header navigation follows the requested About, Projects, Skills, Experience and Contact layout. Skills and Experience link to sections on the About page. The Light mode button toggles the page theme.
