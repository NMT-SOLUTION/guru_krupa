import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import { resolveTeamMediaKey } from '../../../shared/utils/mediaPresets';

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
            <Reveal key={member.id || member.name} className="member">
              <div className="portrait">
                <ResponsiveImage
                  mediaKey={resolveTeamMediaKey(member, idx)}
                  customSrc={member.photoUrl}
                  alt={member.name}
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
