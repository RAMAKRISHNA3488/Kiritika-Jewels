# Photo Studio - Luxury Jewellery Landing Page

A premium, elegant, and conversion-focused landing page for a luxury jewellery brand. Built with React, Vite, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **Premium Design**: Custom "Royal Gold" and "Obsidian Black" color palette with glassmorphism and shimmer effects.
- **Responsive & Mobile-First**: Fully responsive layout with a mobile drawer menu and touch-friendly carousels.
- **Micro-Animations**: Smooth entrance animations, hover effects, and parallax scrolling using Framer Motion.
- **Performance Optimized**: Lazy loading, image preloading for LCP, and minimal bundle size.
- **SEO Ready**: Semantic HTML, meta tags, Open Graph data, and JSON-LD structured data.
- **Accessible**: Keyboard navigation support, aria-labels, and focus management.

## 🛠 Tech Stack

- **Framework**: [Vite](https://vitejs.dev/) + [React](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utils**: `clsx`, `tailwind-merge`

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- React 18 (downgraded from 19 for compatibility)

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.
2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Start the development server**:

    ```bash
    npm run dev
    ```

    The app will run at `http://localhost:5173`.

## 📦 Build & Deploy

To create a production build:

```bash
npm run build
```

The output will be in the `dist` folder. You can deploy this folder to any static hosting provider.

### Recommended Hosting

- **Vercel**:
    1.  Install Vercel CLI: `npm i -g vercel`
    2.  Run `vercel` in the project root.
    3.  Follow the prompts (Vite settings are detected automatically).

- **Cloudflare Pages**:
    1.  Connect your Git repository.
    2.  Build command: `npm run build`
    3.  Output directory: `dist`

## ⚡ Optimization & Performance

This project follows best practices for performance:

- **LCP Optimization**: The hero image is preloaded in `index.html`.
- **Font Loading**: Google Fonts are preconnected.
- **Code Splitting**: Vite automatically splits chunks.
- **Image Optimization**:
    - Use WebP/AVIF formats for production images.
    - Ensure images are properly sized (srcset).
    - Lazy load below-the-fold images (implemented in components).

## 🎨 Customization

### Colors & Fonts

Edit `tailwind.config.js` to modify the brand palette:

```javascript
theme: {
  extend: {
    colors: {
      gold: { ... },
      ivory: '...',
      // ...
    }
  }
}
```

### Content

- **Products**: Update the `products` array in `src/components/sections/BestSellers.jsx`.
- **Collections**: Update `src/components/sections/FeaturedCollections.jsx`.
- **Story**: Edit text in `src/components/sections/BrandStory.jsx`.

## 📄 License

MIT License.
