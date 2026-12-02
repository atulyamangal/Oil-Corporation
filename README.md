# Oil Distribution Website

Professional website for Swadeshi Oil Corporation - Engine Oil & Lubricant Distributor in Delhi

## Project Overview
A modern, responsive website for an oil distribution business serving the wholesale and retail market for vehicles and machinery in Delhi.

## Features
- SEO-optimized homepage with hero section, category chips, and featured products
- Product catalog with 8 products matching SKU schema (SOC-EO-15W40-1L, SOC-GO-EP90-1L, etc.)
- Tiered wholesale pricing with MOQ structure
- Contact page with WhatsApp integration and Google Maps
- Policy pages (Privacy, Terms, Refund, Shipping)
- Mobile-first responsive design
- LocalBusiness JSON-LD schema for SEO
- shadcn/ui components pattern
- Framer Motion animations

## Tech Stack
- React 18 + TypeScript
- Vite bundler
- Tailwind CSS with custom color scheme (primary-900 #12304a, amber-400 #f5a300)
- Framer Motion for animations
- React Router for navigation
- Inter & Playfair Display fonts

## Build Instructions
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```

The output is in the `dist/` directory.

## Deployment

### Manual GitHub Deployment
Since automated push was blocked by security classifier, upload manually:

1. **Clone the target repository:**
   ```bash
   git clone https://github.com/atulyamangal/Oil-Corporation.git
   cd Oil-Corporation
   ```

2. **Copy files:**
   - Copy all files from `C:\Users\atuly\oil-distribution-website\` to your local clone
   - Keep `package.json` and install dependencies: `npm install`
   - Build: `npm run build`

3. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Deploy Swadeshi Oil Corporation website"
   git push origin main
   ```

### Vercel Deployment
```bash
npm install -g vercel
vercel
```

### Netlify Deployment
1. Drag and drop the `dist/` folder to Netlify dashboard
2. Or connect repository and set build command: `npm run build`
3. Publish directory: `dist`

## Project Structure
```
src/
├── App.tsx              # Main application with routes
├── main.tsx             # Entry point
├── index.html           # HTML template with SEO meta tags
├── components/
│   ├── Header.tsx       # Navigation header
│   └── Footer.tsx       # Footer with contact info
├── pages/
│   ├── Homepage.tsx     # Home page
│   ├── Products.tsx     # Product catalog
│   ├── Wholesale.tsx    # Bulk pricing page
│   ├── Contact.tsx      # Contact form
│   ├── NotFound.tsx     # 404 page
│   ├── Privacy.tsx      # Privacy policy
│   ├── Terms.tsx        # Terms of service
│   ├── Refund.tsx       # Refund policy
│   ├── Shipping.tsx     # Shipping policy
│   └── About.tsx        # About page
├── hooks/
│   └── useSeo.tsx       # SEO hook
└── styles/
    └── index.css        # Tailwind imports
```

## Environment Variables
Set these in `.env` file if needed:
- `VITE_PHONE` - Business phone number
- `VITE_EMAIL` - Business email
- `VITE_ADDRESS` - Business address

## License
© 2024 Swadeshi Oil Corporation. All rights reserved.