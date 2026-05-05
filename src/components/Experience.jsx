import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience, missions } from '../data.js';

gsap.registerPlugin(ScrollTrigger);

function TiltCard({ children, className = '' }) {
  const ref = useRef(null);

  const onMove = (event) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(element, {
      rotateY: x * 10,
      rotateX: -y * 10,
      transformPerspective: 900,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const onLeave = () => {
    gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.55, ease: 'power3.out' });
  };

  return (
    <article className={`tilt-card ${className}`} ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </article>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-reveal',
        { opacity: 0, y: 54 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className="section work-section" ref={sectionRef}>
      <div className="section-heading work-reveal">
        <p className="eyebrow">Field files</p>
        <h2>Work that turns insight into operating discipline.</h2>
      </div>

      <div className="experience-list">
        {experience.map((item) => (
          <TiltCard key={`${item.company}-${item.role}`} className="experience-card work-reveal">
            <div className="card-topline">
              <span>{item.accent}</span>
              <time>{item.period}</time>
            </div>
            <h3>{item.role}</h3>
            <p className="company">{item.company}</p>
            <ul>
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </TiltCard>
        ))}
      </div>

      <div className="mission-grid">
        {missions.map((mission) => (
          <TiltCard key={mission.id} className="mission-card work-reveal">
            <div className="mission-id">{mission.id}</div>
            <p className="mission-meta">{mission.meta}</p>
            <h3>{mission.name}</h3>
            <p>{mission.description}</p>
            <div className="tag-row">
              {mission.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
