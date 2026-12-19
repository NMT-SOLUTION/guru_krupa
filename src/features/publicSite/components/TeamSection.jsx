import { TEAM_DETAILS_BY_NAME } from '../../../data/richContent';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import { resolveTeamMediaKey } from '../../../shared/utils/mediaPresets';

export default function TeamSection({ team }) {
  return (
    <section className="gk-home-section gk-section-tinted" id="team">
      <div className="container">
        <SectionHeader
          eyebrow="Experienced Guidance"
          title="Our Leadership Team"
          subtitle="Hands-on industry leaders uniting logistics precision, commercial governance, and enterprise customer care."
          actionLabel="Meet Full Team & Departments"
          actionTo="/team"
        />

        <div className="gk-team-grid">
          {team.map((member, idx) => {
            const extra =
              TEAM_DETAILS_BY_NAME[(member.name || '').toLowerCase()] || {};
            const qual = member.qualification || extra.qualification;
            const bio = member.bio || extra.bio;
            return (
              <Reveal as="article" className="gk-team-card" key={member.id || member.name}>
                <div className="gk-team-portrait">
                  <ResponsiveImage
                    mediaKey={resolveTeamMediaKey(member, idx)}
                    customSrc={member.photoUrl}
                    alt={member.name}
                  />
                </div>
                <div className="gk-team-body">
                  <h3>{member.name}</h3>
                  <div className="gk-team-role">{member.role}</div>
                  {qual && <div className="gk-team-qual">{qual}</div>}
                  {bio && <p>{bio}</p>}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
