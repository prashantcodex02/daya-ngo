import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function RevealText({ children, className = '', style = {}, as: Component = 'p' }) {
  const textRef = useRef(null);
  const splitRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    // Timeout ensures web fonts are loaded and DOM is painted before splitting
    const timer = setTimeout(() => {
      splitRef.current = new SplitType(textRef.current, { types: 'lines, words' });
      ScrollTrigger.refresh();

      if (splitRef.current.lines) {
        // Set lines to overflow hidden so words can slide up from underneath
        gsap.set(splitRef.current.lines, { overflow: 'hidden' });

        splitRef.current.lines.forEach((line, i) => {
          const words = line.querySelectorAll('.word');
          gsap.set(words, { y: '120%' });

          gsap.to(words, {
            y: '0%',
            duration: 1.2,
            ease: 'power4.out',
            delay: i * 0.15, // stagger line by line
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 90%',
            }
          });
        });
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (splitRef.current) {
        splitRef.current.revert();
      }
    };
  }, []);

  return (
    <Component ref={textRef} className={className} style={style}>
      {children}
    </Component>
  );
}
