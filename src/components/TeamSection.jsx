import { TEAM_MEMBERS } from '../data/siteData';
import Reveal from './Reveal';

export default function TeamSection() {
  return (
    <section id="team" className="team-section">
      <div className="container">
        <Reveal className="title">
          <h2>Our Leadership Team</h2>
          <p>Guided by experience, driven by commitment</p>
        </Reveal>

        <div className="team">
          {TEAM_MEMBERS.map((member) => (
            <Reveal key={member.id} className="member">
              <div className="portrait">
                <img src={member.photo} alt={member.name} loading="lazy" />
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
