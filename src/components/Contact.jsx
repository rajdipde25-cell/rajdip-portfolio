import { profile } from '../data.js';

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-panel">
        <h2>Let&apos;s work together.</h2>
        <div className="contact-actions">
          <a className="primary-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="secondary-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
}
