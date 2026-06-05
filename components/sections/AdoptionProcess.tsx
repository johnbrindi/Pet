export default function AdoptionProcess() {
  const steps = [
    {
      num: "01",
      title: "Reach Out",
      desc: "Contact us via email, WhatsApp, or our website form to express your interest in one of our Shelties. No commitment needed at this stage — just a conversation.",
    },
    {
      num: "02",
      title: "Meet & Match",
      desc: "We schedule a virtual or in-person visit so you can meet the puppy. We help match the right personality to your lifestyle and family.",
    },
    {
      num: "03",
      title: "Secure Your Pup",
      desc: "A deposit holds your chosen puppy. We send regular photo and video updates as they grow while you prepare your home for their arrival.",
    },
    {
      num: "04",
      title: "Welcome Home",
      desc: "On pickup day, your puppy comes with health records, food, a comfort blanket, and our full support as you begin this beautiful chapter.",
    },
  ];

  return (
    <section className="process-section" id="process">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">How It Works</p>
          <h2 className="section-title">Your Journey to a<br /><em>New Best Friend</em></h2>
        </div>
        <div className="process-timeline">
          {steps.map((step, i) => (
            <div key={step.num} className="process-step reveal" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="step-number">{step.num}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {i < steps.length - 1 && <div className="process-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}