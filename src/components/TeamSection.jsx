import { TEAM_MEMBERS } from '../data/siteData';
import Reveal from './Reveal';

export default function TeamSection() {
  return (
    <section id="team">
      <div className="container">
        <Reveal className="title">
          <h2>Our Leadership Team</h2>
          <p>Guided by experience, driven by commitment</p>
        </Reveal>

        <div className="team">
          {TEAM_MEMBERS.map((member) => (
            <Reveal key={member.name} className="member">
              <div className="avatar">
                <span>{member.initials}</span>
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
