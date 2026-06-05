"use client";

import { useState } from "react";

export default function PuppiesSection() {
  const [filter, setFilter] = useState("all");

  const puppies = [
    {
      name: "Luna",
      status: "available",
      age: "8 Weeks",
      gender: "Female",
      color: "Sable & White",
      desc: "Sweet, curious Luna loves cuddles and is first to greet every visitor with her fluffy tail wagging.",
      img: "https://images.unsplash.com/photo-1583512603806-077998240c7a?w=500&q=80",
    },
    {
      name: "Copper",
      status: "available",
      age: "10 Weeks",
      gender: "Male",
      color: "Mahogany Sable",
      desc: "Bold and playful Copper is a natural explorer who thrives with active families and loves long walks.",
      img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&q=80",
    },
    {
      name: "Daisy",
      status: "reserved",
      age: "9 Weeks",
      gender: "Female",
      color: "Tri-Color",
      desc: "Gentle Daisy has a serene temperament — perfect for families with children or a quiet companion home.",
      img: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&q=80",
    },
    {
      name: "Blaze",
      status: "available",
      age: "12 Weeks",
      gender: "Male",
      color: "Blue Merle",
      desc: "Striking blue-merle Blaze has the most expressive eyes you'll ever see and loves agility play.",
      img: "https://images.unsplash.com/photo-1534361960057-19f4434a5d72?w=500&q=80",
    },
    {
      name: "Rosie",
      status: "sold",
      age: "11 Weeks",
      gender: "Female",
      color: "Sable & White",
      desc: "Rosie found her forever family in Dallas, TX. She is living her best life full of belly rubs!",
      img: "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=500&q=80",
    },
    {
      name: "Scout",
      status: "available",
      age: "8 Weeks",
      gender: "Male",
      color: "Golden Sable",
      desc: "Fearless and fun, Scout is the first to investigate anything new — a perfect companion for adventures.",
      img: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=500&q=80",
    },
  ];

  const filteredPuppies = filter === "all" ? puppies : puppies.filter(p => p.status === filter);

  return (
    <section className="puppies-section" id="puppies">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">Available Now</p>
          <h2 className="section-title">Meet Our Puppies</h2>
          <p className="section-desc">Each of our Shelties has a unique personality and is waiting for their forever home. Could yours be next?</p>
        </div>
        <div className="filter-bar reveal">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter("all")}>All</button>
          <button className={`filter-btn ${filter === 'available' ? 'active' : ''}`} onClick={() => setFilter("available")}>Available</button>
          <button className={`filter-btn ${filter === 'reserved' ? 'active' : ''}`} onClick={() => setFilter("reserved")}>Reserved</button>
          <button className={`filter-btn ${filter === 'sold' ? 'active' : ''}`} onClick={() => setFilter("sold")}>Sold</button>
        </div>
        <div className="puppies-grid" id="puppiesGrid">
          {filteredPuppies.map((puppy, i) => (
            <div key={puppy.name} className="puppy-card reveal">
              <div className="puppy-img-wrap">
                <img src={puppy.img} alt={puppy.name} loading="lazy" />
                <span className={`status-badge ${puppy.status}`}>
                  {puppy.status === 'sold' ? 'Rehomed ✓' : puppy.status.charAt(0).toUpperCase() + puppy.status.slice(1)}
                </span>
              </div>
              <div className="puppy-info">
                <h3 className="puppy-name">{puppy.name}</h3>
                <div className="puppy-meta">
                  <span>🐾 {puppy.age}</span>
                  <span>{puppy.gender === 'Female' ? '♀' : '♂'} {puppy.gender}</span>
                  <span>{puppy.color}</span>
                </div>
                <p className="puppy-desc">{puppy.desc}</p>
                <a href="#contact" className={`btn btn-sm ${puppy.status === 'available' ? 'btn-primary' : 'btn-outline'} ${puppy.status === 'sold' ? 'disabled' : ''}`}>
                  {puppy.status === 'available' ? `Enquire About ${puppy.name}` : puppy.status === 'reserved' ? 'Join Waitlist' : 'Found Her Home'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}