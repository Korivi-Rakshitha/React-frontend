# NEONKICKS Frontend

A modern, responsive e-commerce product listing page built with Next.js, featuring Server-Side Rendering (SSR), SEO optimization, and mobile-first design.

## Features

- ✅ **Server-Side Rendering (SSR)**: Products are fetched server-side for better performance and SEO
- ✅ **Responsive Design**: Fully responsive for desktop, tablet, and mobile devices
- ✅ **SEO Optimized**: Includes meta tags, schema markup, proper H1/H2 tags, and semantic HTML
- ✅ **Backend API Integration**: Connects to local backend API for product data
- ✅ **Clean Code Structure**: Organized components with proper naming conventions
- ✅ **Minimal Dependencies**: Uses only Next.js and React (no unnecessary packages)

## Tech Stack

- **Next.js 14**: React framework with SSR support
- **React 18**: UI library (compatible with Next.js 14)
- **CSS Modules**: Scoped styling for components

## Prerequisites

- Node.js 18+ installed
- Backend server running on port 5000 (see backend README)

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

Create a `.env.local` file (optional):
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── components/          # React components
│   ├── Header.js
│   ├── FilterBar.js
│   ├── ProductGrid.js
│   ├── ProductCard.js
│   └── Footer.js
├── pages/              # Next.js pages (SSR)
│   ├── _app.js
│   └── index.js
├── styles/             # CSS modules
│   ├── globals.css
│   ├── Home.module.css
│   ├── Header.module.css
│   ├── FilterBar.module.css
│   ├── ProductGrid.module.css
│   ├── ProductCard.module.css
│   └── Footer.module.css
├── public/            # Static assets
├── next.config.js     # Next.js configuration
└── package.json       # Dependencies
```

## Features Breakdown

### Header
- NEONKICKS logo
- Navigation links (Shop, New Arrivals, Brands, Contact)
- Search bar
- User account, cart, and bag icons

### Filter Bar
- Category filters (All Products, Bags & Backpacks, Accessories, Footwear, Under $100, Size M)
- Active filter highlighting
- Clear all filters option

### Product Grid
- Responsive grid layout
- Product cards with images, labels (NEW, BEST SELLER, SALE), prices, and ratings
- Load More Products button
- Results count display

### Footer
- Company information
- Shop links
- Help & Support links
- Newsletter subscription
- Social media icons
- Copyright notice

## SEO Features

- **Page Title**: Descriptive title for search engines
- **Meta Description**: Relevant description for search results
- **H1/H2 Tags**: Proper heading hierarchy
- **Schema Markup**: JSON-LD structured data for Store schema
- **Image Alt Text**: All images have descriptive alt attributes
- **Semantic HTML**: Proper use of semantic elements

## Responsive Breakpoints

- **Desktop**: 1024px and above (4 columns)
- **Tablet**: 768px - 1023px (3 columns)
- **Mobile**: Below 768px (2 columns)
- **Small Mobile**: Below 480px (2 columns, smaller spacing)

## Deployment

### Netlify

1. Push your code to a GitHub repository
2. Connect the repository to Netlify
3. Netlify will automatically detect Next.js and use the `netlify.toml` configuration
4. Set environment variable `NEXT_PUBLIC_API_URL` to your backend URL
5. The site will be deployed automatically

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

