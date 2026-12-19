import { Icon } from '../../../shared/components/BrandIcons';
import { toEmailHref, toPhoneHref } from '../../../shared/utils/formatters';
import SocialLinks from './SocialLinks';

export default function TopBar({ contact }) {
  return (
    <div className="topbar">
      <div className="container">
        <div className="info">
          <a href={toPhoneHref(contact.phone)}>
            <span>
              <Icon name="phone" />
              {contact.phone}
            </span>
          </a>
          <a href={toEmailHref(contact.email)}>
            <span className="mail">
              <Icon name="mail" />
              {contact.email}
            </span>
          </a>
          <span className="loc">
            <Icon name="pin" />
            {contact.location}
          </span>
        </div>
        <SocialLinks links={contact.socialLinks} />
      </div>
    </div>
  );
}
