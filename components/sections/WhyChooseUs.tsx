export default function WhyChooseUs() {
  const features = [
    {
      icon: "🏡",
      title: "Home Raised",
      desc: "Every puppy is born and raised in our home — fully socialised, loved, and handled daily from birth.",
    },
    {
      icon: "💉",
      title: "Health Guaranteed",
      desc: "All our Shelties come vet-checked, vaccinated, dewormed, and with full health records included.",
    },
    {
      icon: "🏅",
      title: "Trusted Breeder",
      desc: "Over a decade of ethical breeding with hundreds of happy families across the country as proof.",
    },
    {
      icon: "❤️",
      title: "Lifelong Support",
      desc: "Our relationship doesn't end at adoption — we're here to help and answer questions for life.",
    },
  ];

  return (
    <section className="why-us">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">Why Choose Us</p>
          <h2 className="section-title">The Sheltie Paws Difference</h2>
        </div>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card reveal" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}