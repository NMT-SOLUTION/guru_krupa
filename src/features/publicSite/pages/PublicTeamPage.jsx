import { useOutletContext } from 'react-router-dom';
import {
  DEPARTMENTS,
  MD_NOTE,
  TEAM_DETAILS_BY_NAME,
  TEAM_STATS,
} from '../../../data/richContent';
import { Icon } from '../../../shared/components/BrandIcons';
import FeatureGrid from '../../../shared/components/FeatureGrid';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import StatsGrid from '../../../shared/components/StatsGrid';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import { resolveTeamMediaKey } from '../../../shared/utils/mediaPresets';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicTeamPage() {
  const { data, openContact } = useOutletContext();
  const { team, contact, settings } = data;

  usePageSeo({
    title: `Our Leadership Team | ${settings.fullName}`,
    description:
      'Meet the experienced leadership team and specialized operational departments driving logistics, trade, travels, and facility services at Gurukrupa Global Trading.',
  });

  return (
    <>
      <PageBanner
        eyebrow="Leadership & People"
        title="Our Team"
        subtitle="Guided by industry veterans and powered by 120+ trained dispatchers, warehouse supervisors, engineers, and commercial specialists."
        contact={contact}
        onOpenContact={openContact}
      />

      {/* 1. Workforce Stats + Leadership Profiles Grid */}
      <section className="subpage-section">
        <div className="container">
          <StatsGrid items={TEAM_STATS} tone="light" />

          <div className="gk-spacer-xl">
            <SectionHeader
              eyebrow="Executive Leadership"
              title="Meet Our Department Heads"
              subtitle="Directly accessible leaders overseeing commercial strategy, daily fleet operations, international trade, and procurement quality."
            />

            <div className="team-detail-grid">
              {team.map((member, idx) => {
                const extra =
                  TEAM_DETAILS_BY_NAME[(member.name || '').toLowerCase()] || {};
                const qualification =
                  member.qualification || extra.qualification;
                const bio = member.bio || extra.bio;
                return (
                  <Reveal key={member.id || member.name} className="team-detail-card">
                    <div className="team-detail-portrait">
                      <ResponsiveImage
                        mediaKey={resolveTeamMediaKey(member, idx)}
                        customSrc={member.photoUrl}
                        alt={member.name}
                      />
                    </div>
                    <div className="team-detail-body">
                      <div className="team-detail-head">
                        <h2>{member.name}</h2>
                        {extra.experience && (
                          <span className="gk-badge-pill">{extra.experience}</span>
                        )}
                      </div>
                      <div className="team-detail-role">{member.role}</div>
                      {qualification && (
                        <div className="team-detail-qual">{qualification}</div>
                      )}
                      {bio && <p>{bio}</p>}
                      {extra.expertise?.length > 0 && (
                        <div className="gk-tag-row">
                          {extra.expertise.map((tag) => (
                            <span key={tag} className="gk-soft-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Managing Director's Note */}
      <section className="gk-home-section gk-section-navy">
        <div className="container">
          <div className="gk-md-note-grid">
            <Reveal className="gk-md-photo">
              <ResponsiveImage
                mediaKey="team-rahul"
                alt={MD_NOTE.author}
              />
            </Reveal>
            <Reveal className="gk-md-copy">
              <span className="gk-sec-eyebrow">{MD_NOTE.eyebrow}</span>
              <h2>{MD_NOTE.title}</h2>
              <blockquote>&ldquo;{MD_NOTE.quote}&rdquo;</blockquote>
              <div className="gk-md-sign">
                <strong>{MD_NOTE.author}</strong>
                <span>{MD_NOTE.role}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Specialized Operational Departments Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Ground Strength"
            title="Six Specialized Operational Teams"
            subtitle="Every service vertical is backed by domain-trained personnel working on clear shift rosters and safety checklists."
          />
          <FeatureGrid items={DEPARTMENTS} columns={3} />

          <div className="clients-cta-box">
            <div>
              <h2>Want to Build a Career in Logistics &amp; Global Trade?</h2>
              <p>
                We are always looking for skilled fleet coordinators, warehouse
                supervisors, MEP technicians, and commercial buyers in Pune.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => openContact('Careers & Recruitment')}
            >
              Connect With HR Desk <Icon name="arrow" />
            </button>
          </div>
        </div>
      </section>

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
