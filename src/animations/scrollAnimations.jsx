import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function ScrollAnimations() {
  const { pathname } = useLocation();
  const isInitialLoad = useRef(true);
  const animationsInitialized = useRef(false);

  useEffect(() => {
    // Scroll to top on initial load and route change
    if (isInitialLoad.current) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const ctx = gsap.context(() => {
      // Reset ScrollTriggers on route change
      ScrollTrigger.getAll().forEach(t => t.kill());

      // Force refresh ScrollTrigger
      ScrollTrigger.refresh();

      // Hero section animations - only on initial load of home page
      const isFirstVisitToHome = pathname === '/' && !animationsInitialized.current;
      if (isFirstVisitToHome) {
        animationsInitialized.current = true;
        gsap.fromTo(
          '.nexora-home',
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power3.out' }
        );

        gsap.utils.toArray('[data-hero-section] [data-reveal]').forEach((element, index) => {
          gsap.fromTo(
            element,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              delay: index * 0.1,
              stagger: 0.05,
            }
          );
        });
      } else if (pathname !== '/') {
        // Reset initial load flag when leaving home page
        animationsInitialized.current = false;
      }

      // Section scroll reveal animations
      gsap.utils.toArray('.scroll-reveal').forEach((section) => {
        gsap.set(section, { opacity: 0, y: 50 });
        gsap.fromTo(
          section,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            }
          }
        );
      });

      // Fade and slide upward
      gsap.utils.toArray('[data-reveal="up"]').forEach((element) => {
        gsap.set(element, { y: 85, opacity: 0 });
        gsap.fromTo(
          element,
          { y: 85, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            }
          }
        );
      });

      // Slide in from left
      gsap.utils.toArray('[data-reveal="left"]').forEach((element) => {
        gsap.set(element, { x: -90, opacity: 0 });
        gsap.fromTo(
          element,
          { x: -90, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              once: true,
            }
          }
        );
      });

      // Slide in from right
      gsap.utils.toArray('[data-reveal="right"]').forEach((element) => {
        gsap.set(element, { x: 90, opacity: 0 });
        gsap.fromTo(
          element,
          { x: 90, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              once: true,
            }
          }
        );
      });

      // Staggered item reveals within sections
      gsap.utils.toArray('.home-services .service-card, .home-projects .project-card').forEach((card) => {
        gsap.set(card, { y: 30, opacity: 0 });
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            }
          }
        );
      });

      // Cinematic image scale
      gsap.utils.toArray('[data-reveal="zoom"]').forEach((element) => {
        gsap.set(element, { scale: 1.12, opacity: 0.5 });
        gsap.fromTo(
          element,
          { scale: 1.12, opacity: 0.5 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              once: true,
            }
          }
        );
      });

      // Clip-path reveal
      gsap.utils.toArray('[data-reveal="clip"]').forEach((element) => {
        gsap.set(element, { clipPath: 'inset(0 0 100% 0)' });
        gsap.fromTo(
          element,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.25,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              once: true,
            }
          }
        );
      });

      // Scroll-controlled parallax
      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        gsap.to(element, {
          yPercent: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });
      });
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [pathname]);

  return null;
}

export default ScrollAnimations;