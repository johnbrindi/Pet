"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.12,
    };

    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          
          // Original design logic: Stagger sibling cards if the parent contains multiple .fade-in elements
          const parent = entry.target.parentElement;
          if (parent) {
            const siblings = parent.querySelectorAll(".fade-in");
            if (siblings.length > 1) {
              siblings.forEach((sib, i) => {
                setTimeout(() => sib.classList.add("visible"), i * 100);
              });
            }
          }
          
          fadeObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal, .fade-in");
    revealElements.forEach((el) => fadeObserver.observe(el));

    // Handle smooth anchor scrolling with offset
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        const targetElement = document.querySelector(anchor.hash);
        if (targetElement) {
          e.preventDefault();
          const navHeight = 80; // --nav-h from original design
          const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Parallax tilt logic for cards
    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const card = target.closest(".feature-card, .puppy-card") as HTMLElement;
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const tiltX = (y / rect.height * 2).toFixed(2);
        const tiltY = (-(x / rect.width * 2)).toFixed(2);
        card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const card = target.closest(".feature-card, .puppy-card") as HTMLElement;
      if (card) {
        card.style.transform = "";
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseout", handleMouseLeave);

    return () => {
      fadeObserver.disconnect();
      document.removeEventListener("click", handleAnchorClick);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseout", handleMouseLeave);
    };
  }, []);

  return null; // Side-effect only component
}
