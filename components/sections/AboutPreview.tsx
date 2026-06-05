export default function AboutPreview() {
  return (
    <section className="about-preview" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-images reveal">
            <div className="about-img-main">
              <img src="https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=600&q=80" alt="Happy Sheltie" loading="lazy" />
            </div>
            <div className="about-img-secondary">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80" alt="Sheltie family" loading="lazy" />
              <div className="about-badge">
                <span className="badge-num">12+</span>
                <span className="badge-label">Years of Love</span>
              </div>
            </div>
          </div>
          <div className="about-content reveal">
            <p className="section-eyebrow">Our Story</p>
            <h2 className="section-title">More Than a Breeder —<br /><em>A Promise to Every Dog</em></h2>
            <p className="about-text">At <strong>Sheltie Paws of Promise</strong>, we believe every Shetland Sheepdog deserves a chance at a beautiful life. Our home-raised puppies grow up surrounded by love, socialization, and the gentlest care — preparing them to be the most devoted companions you'll ever know.</p>
            <p className="about-text">We don't just breed dogs. We nurture souls, honour promises, and welcome you into our extended family from the very first hello.</p>
            <a href="#process" className="btn btn-secondary">Our Adoption Process</a>
          </div>
        </div>
      </div>
    </section>
  );
}