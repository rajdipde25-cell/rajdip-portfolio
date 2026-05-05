import { skills } from '../data.js';

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading">
        <p className="eyebrow">Capability web</p>
        <h2>Tools, domains, and working strengths.</h2>
      </div>
      <div className="skills-cloud">
        {skills.map((skill, index) => (
          <span key={skill} style={{ '--i': index }}>
            {skill}
          </span>
        ))}
      </div>
      <div className="responsibility-band">
        <p>
          Member, Branding & Media Cell (S.M.A.R.T.), IMI Kolkata. Coordinated execution
          for 60+ flagship events and institute initiatives.
        </p>
        <p>
          Branding & Visual Content Lead, ISDSI Conference 2025. Owned visual content and
          stakeholder communication for consistent event messaging.
        </p>
      </div>
    </section>
  );
}
