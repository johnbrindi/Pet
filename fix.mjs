import fs from 'fs';

const globalsCSS = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 80px;
    font-size: 16px;
  }
  body {
    @apply font-sans bg-cream-DEFAULT text-text-main leading-[1.7] overflow-x-hidden;
  }
  h1, h2, h3, h4 {
    @apply font-serif leading-[1.2] text-brown-DEFAULT;
  }
  em {
    @apply font-serif italic text-gold-dark;
  }
  input, select, textarea {
    color: var(--text-main);
  }
}

@layer utilities {
  .section-eyebrow {
    @apply uppercase tracking-[0.2em] font-semibold text-green-DEFAULT text-[0.75rem] font-sans mb-3;
  }
  .section-title {
    @apply mb-5 text-[clamp(2rem,4vw,3rem)] font-semibold font-serif text-brown-DEFAULT;
  }
  .section-desc {
    @apply text-text-light text-[1.1rem] max-w-[560px] mx-auto;
  }
  .btn {
    @apply inline-flex items-center justify-center gap-2 px-[2rem] py-[0.85rem] rounded-full font-sans font-medium text-[0.95rem] transition-all duration-[0.35s] ease-[cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap;
  }
  .btn-primary {
    @apply bg-gold-DEFAULT text-brown-dark shadow-[0_4px_20px_rgba(230,194,122,0.4)] hover:bg-gold-dark hover:-translate-y-[2px] hover:shadow-[0_8px_28px_rgba(230,194,122,0.5)];
  }
  .btn-secondary {
    @apply bg-brown-DEFAULT text-white shadow-sm hover:bg-brown-dark hover:-translate-y-[2px] hover:shadow-md;
  }
  .btn-ghost {
    @apply bg-white/15 text-white border-[1.5px] border-white/50 backdrop-blur-[4px] hover:bg-white/25 hover:border-white hover:-translate-y-[2px];
  }
  .btn-outline {
    @apply bg-transparent text-brown-DEFAULT border-[1.5px] border-gold-DEFAULT hover:bg-gold-light;
  }
  .btn-sm {
    @apply px-[1.4rem] py-[0.6rem] text-[0.875rem];
  }
}`;

fs.writeFileSync('app/globals.css', globalsCSS, 'utf-8');
console.log('Globals written successfully in UTF-8');
