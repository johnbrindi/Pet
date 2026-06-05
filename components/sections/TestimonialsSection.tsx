export default function TestimonialsSection() {
  const testimonials = [
    {
      text: "We brought home Stella three years ago and she has been an absolute blessing. The care and support from Sheltie Paws before and after adoption was beyond anything we expected. We truly felt like family.",
      name: "Sarah M.",
      loc: "Austin, TX",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    },
    {
      text: "From the very first message, I knew this was the right breeder. The puppies are so well-socialized and healthy. Our boy Finn settled in on day one — it was like he was always meant to be ours.",
      name: "Marcus L.",
      loc: "Denver, CO",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    },
    {
      text: "I've had dogs my whole life, but nothing prepared me for the love a Sheltie brings. Sheltie Paws matched us perfectly — our girl Amber is gentle, smart, and hilarious. Cannot recommend them enough.",
      name: "Jennifer K.",
      loc: "Nashville, TN",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    },
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">Happy Families</p>
          <h2 className="section-title">Stories That Warm Our Hearts</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="testimonial-card reveal" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <img src={testimonial.img} alt={testimonial.name} loading="lazy" />
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.loc}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}