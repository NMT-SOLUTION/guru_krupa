import Reveal from '../../../shared/components/Reveal';
import { resolveTeamPhoto } from '../../../shared/utils/mediaPresets';

export default function TeamSection({ team }) {
  return (
    <section id="team" className="team-section">
      <div className="container">
        <Reveal className="title">
          <h2>Our Leadership Team</h2>
          <p>Guided by experience, driven by commitment</p>
        </Reveal>

        <div className="team">
          {team.map((member, idx) => (
            <Reveal key={member.id} className="member">
              <div className="portrait">
                <img
                  src={resolveTeamPhoto(member, idx)}
                  alt={member.name}
                  loading="lazy"
                />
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
