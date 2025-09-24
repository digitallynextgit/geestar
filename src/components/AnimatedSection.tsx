'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn';
  delay?: number;
  className?: string;
}

export default function AnimatedSection({ 
  children, 
  animation = 'fadeInUp', 
  delay = 0,
  className = '' 
}: AnimatedSectionProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Set initial state based on animation type
    const initialState = {
      fadeInUp: { y: 50, opacity: 0 },
      fadeInLeft: { x: -50, opacity: 0 },
      fadeInRight: { x: 50, opacity: 0 },
      scaleIn: { scale: 0.8, opacity: 0 }
    };

    const finalState = {
      fadeInUp: { y: 0, opacity: 1 },
      fadeInLeft: { x: 0, opacity: 1 },
      fadeInRight: { x: 0, opacity: 1 },
      scaleIn: { scale: 1, opacity: 1 }
    };

    // Set initial state
    gsap.set(element, initialState[animation]);

    // Create scroll trigger animation
    gsap.to(element, {
      ...finalState[animation],
      duration: 0.8,
      delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [animation, delay]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}