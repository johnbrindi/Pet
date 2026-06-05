'use client';

import { useEffect } from 'react';

export function useReveal() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal, .fade-in');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    reveals.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      reveals.forEach((element) => {
        observer.unobserve(element);
      });
      observer.disconnect();
    };
  }, []);
}