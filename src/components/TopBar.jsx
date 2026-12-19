import { COMPANY } from '../data/siteData';
import { Icon } from './Icons';
import SocialLinks from './SocialLinks';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="info">
          <a href={COMPANY.phoneHref}>
            <span>
              <Icon name="phone" />
              {COMPANY.phone}
            </span>
          </a>
          <a href={COMPANY.emailHref}>
            <span className="mail">
              <Icon name="mail" />
              {COMPANY.email}
            </span>
          </a>
          <span className="loc">
            <Icon name="pin" />
            {COMPANY.location}
          </span>
        </div>
        <SocialLinks />
      </div>
    </div>
  );
}
