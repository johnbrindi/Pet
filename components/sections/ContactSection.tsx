"use client";

export default function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="section-title">Let's Find Your Perfect<br /><em>Sheltie Companion</em></h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Connect With Us</h3>
            <p>Whether you have a question, want to schedule a visit, or are ready to bring your Sheltie home — we'd love to hear from you.</p>
            <div className="contact-methods">
              <a href="mailto:sheltiepawspromise787@gmail.com" className="contact-method">
                <span className="contact-icon">✉️</span>
                <div>
                  <strong>Email Us</strong>
                  <span>sheltiepawspromise787@gmail.com</span>
                </div>
              </a>
              <a href="https://wa.me/14424166435" target="_blank" className="contact-method">
                <span className="contact-icon">💬</span>
                <div>
                  <strong>WhatsApp</strong>
                  <span>+1 (442) 416-6435</span>
                </div>
              </a>
              <a href="https://www.facebook.com/share/18D8wSSSEy/" target="_blank" className="contact-method">
                <span className="contact-icon">📘</span>
                <div>
                  <strong>Facebook</strong>
                  <span>Visit Our Page</span>
                </div>
              </a>
            </div>
          </div>
          <div className="contact-form-wrap reveal">
            <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="e.g. Sarah Johnson" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="yourname@email.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone (Optional)</label>
                <input type="tel" id="phone" placeholder="+1 (555) 000-0000" />
              </div>
              <div className="form-group">
                <label htmlFor="interest">I'm Interested In</label>
                <select id="interest" defaultValue="">
                  <option value="" disabled>Select a puppy or general enquiry</option>
                  <option>Luna (Female, 8 Weeks)</option>
                  <option>Copper (Male, 10 Weeks)</option>
                  <option>Blaze (Male, 12 Weeks)</option>
                  <option>Scout (Male, 8 Weeks)</option>
                  <option>Joining the Waitlist</option>
                  <option>General Enquiry</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" rows={5} placeholder="Tell us a little about yourself and your home..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">Send Message 🐾</button>
              <p className="form-note">We typically respond within 24 hours.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}