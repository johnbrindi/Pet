export default function Carousel() {
  const images = [
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80",
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",
    "https://images.unsplash.com/photo-1583512603806-077998240c7a?w=400&q=80",
    "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=400&q=80",
    { url: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80" },
    { url: "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400&q=80" },
    { url: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&q=80" },
    { url: "https://images.unsplash.com/photo-1534361960057-19f4434a5d72?w=400&q=80" },
  ];

  const imageUrls = images.map(img => typeof img === 'string' ? img : img.url);

  return (
    <section className="carousel-section">
      <div className="carousel-track-wrapper">
        <div className="carousel-track" id="carouselTrack">
          {[...imageUrls, ...imageUrls].map((url, i) => (
            <div key={i} className="carousel-item">
              <img src={url} alt="Sheltie" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}