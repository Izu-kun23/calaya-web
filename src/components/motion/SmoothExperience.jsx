'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Sitewide scrolling and scroll motion. Pages opt in with data attributes:
 *   data-lines         headline whose lines rise into view
 *   data-reveal        block that fades in from a soft blur, staggered with its neighbours
 *   data-roll-digit    digit strip from RollingNumber
 *   data-scatter       section whose data-scatter-item children appear as it scrolls
 */
export default function SmoothExperience() {
  const pathname = usePathname();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return undefined;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true });
    lenisRef.current = lenis;
    const tick = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    lenisRef.current?.resize();

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-lines]').forEach((heading) => {
        SplitText.create(heading, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: (split) => gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.09,
            ease: 'expo.out',
            scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
          }),
        });
      });

      const blocks = gsap.utils.toArray('[data-reveal]');
      if (blocks.length) {
        gsap.set(blocks, { opacity: 0, y: 36, filter: 'blur(10px)' });
        ScrollTrigger.batch(blocks, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => gsap.to(batch, {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.1, ease: 'power3.out', clearProps: 'filter,transform',
          }),
        });
      }

      gsap.utils.toArray('[data-roll-digit]').forEach((strip, index) => {
        gsap.fromTo(strip, { y: 0, yPercent: 0 }, {
          yPercent: -100 * (strip.children.length - 1) / strip.children.length,
          duration: 1.8,
          delay: (index % 3) * 0.12,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: strip.parentElement, start: 'top 92%', once: true },
        });
      });

      gsap.matchMedia().add('(min-width: 1024px)', () => {
        gsap.utils.toArray('[data-scatter]').forEach((section) => {
          gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 35%', end: 'bottom bottom', scrub: 0.8 } })
            .from(section.querySelectorAll('[data-scatter-item]'), {
              opacity: 0, scale: 0.55, y: 140, duration: 1, stagger: 0.45, ease: 'power2.out',
            });
        });
      });

      // Pages that have not been marked up yet keep a simple fade.
      gsap.utils.toArray('main > div:not(.home-page) section').forEach((section) => {
        const targets = Array.from(section.querySelectorAll('h1, h2, h3, p, article')).slice(0, 6);
        if (!targets.length) return;
        gsap.from(targets, {
          y: 22, opacity: 0, duration: 0.75, stagger: 0.06, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 84%', once: true },
        });
      });
    });

    ScrollTrigger.refresh();
    return () => context.revert();
  }, [pathname]);

  return null;
}
