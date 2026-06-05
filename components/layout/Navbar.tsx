"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Our Puppies", href: "#puppies" },
    { name: "Adoption", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          <span className="logo-icon">🐾</span>
          <div className="logo-text">
            <span className="logo-main">Sheltie Paws</span>
            <span className="logo-sub">of Promise</span>
          </div>
        </a>

        <ul className={`nav-links ${isOpen ? "open" : ""}`} id="navLinks">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="nav-link"
                onClick={closeMenu}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav-cta">Find Your Sheltie</a>

        <button
          className="hamburger"
          id="hamburger"
          aria-label="Toggle menu"
          onClick={toggleMenu}
        >
          <span className={isOpen ? "rotate-45 translate-y-[7px]" : ""}></span>
          <span className={isOpen ? "opacity-0" : ""}></span>
          <span className={isOpen ? "-rotate-45 -translate-y-[7px]" : ""}></span>
        </button>
      </div>
    </nav>
  );
}