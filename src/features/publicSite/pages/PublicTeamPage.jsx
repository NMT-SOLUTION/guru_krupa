import { useOutletContext } from 'react-router-dom';
import Reveal from '../../../shared/components/Reveal';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import { resolveTeamPhoto } from '../../../shared/utils/mediaPresets';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicTeamPage() {
  const { data, openContact } = useOutletContext();
  const { team, contact, settings } = data;

  usePageSeo({
    title: `Our Leadership Team | ${settings.fullName}`,
    description:
      'Meet the experienced leadership team driving logistics, trade, operations, and strategy at Gurukrupa Global Trading.',
  });

  return (
    <>
      <PageBanner
        eyebrow="Leadership"
        title="Our Team"
        subtitle="Guided by experience, driven by commitment across logistics, trading, and enterprise services."
        contact={contact}
        onOpenContact={openContact}
      />

      <section className="subpage-section">
        <div className="container">
          <div className="team-detail-grid">
            {team.map((member, idx) => (
              <Reveal key={member.id} className="team-detail-card">
                <div className="team-detail-portrait">
                  <img
                    src={resolveTeamPhoto(member, idx)}
                    alt={member.name}
                    loading="lazy"
                  />
                </div>
                <div className="team-detail-body">
                  <h2>{member.name}</h2>
                  <div className="team-detail-role">{member.role}</div>
                  {member.qualification && (
                    <div className="team-detail-qual">
                      {member.qualification}
                    </div>
                  )}
                  {member.bio && <p>{member.bio}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
