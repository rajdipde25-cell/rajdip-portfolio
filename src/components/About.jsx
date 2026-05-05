import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { certifications, education } from '../data.js';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reveal',
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="section-heading reveal">
        <p className="eyebrow">Profile scan</p>
        <h2>Where strategy meets execution.</h2>
      </div>
      <div className="about-grid">
        <article className="about-story reveal">
          <p>
            I work at the intersection of e-commerce, category operations, customer experience,
            and data-backed execution. My work has focused on catalogue accuracy, assortment
            planning, SKU analysis, competitor benchmarking, pricing, and post-purchase issue
            resolution.
          </p>
          <p>
            The theme across my projects is simple: speed gets attention, but systems create
            trust. I like building the operating rhythm behind better conversion, stronger
            availability, and cleaner customer journeys.
          </p>
        </article>

        <div className="info-stack">
          <article className="info-panel reveal">
            <h3>Education</h3>
            {education.map((item) => <p key={item}>{item}</p>)}
          </article>
          <article className="info-panel reveal">
            <h3>Certifications</h3>
            {certifications.map((item) => <p key={item}>{item}</p>)}
          </article>
        </div>
      </div>
    </section>
  );
}
