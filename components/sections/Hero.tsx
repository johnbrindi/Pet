"use client";

import { useEffect, useState } from "react";

const slides = [
  "https://images.unsplash.com/photo-1583512603806-077998240c7a?w=1600&q=80",
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1600&q=80",
  "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=1600&q=80",
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-slider" id="heroSlider">
        {slides.map((url, i) => (
          <div
            key={url}
            className={`hero-slide ${i === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${url})` }}
          ></div>
        ))}
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <p className="hero-eyebrow reveal">Shetland Sheepdog Breeders</p>
        <h1 className="hero-title reveal">Where Every Paw<br /><em>Finds Its Promise</em></h1>
        <p className="hero-tagline reveal">Rehoming Shelties with love and compassion — raising healthy, beautiful, home-raised puppies ready to fill your life with joy.</p>
        <div className="hero-btns reveal">
          <a href="#puppies" className="btn btn-primary">View Our Puppies</a>
          <a href="#contact" className="btn btn-ghost">Contact Us</a>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
      <div className="hero-dots" id="heroDots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
}