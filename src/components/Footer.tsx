import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { FacebookIcon } from "@/components/social_media_icon/facebook";
import { InstagramIcon } from "@/components/social_media_icon/instagram";
import { LinkedInIcon } from "@/components/social_media_icon/linkedin";
import { navigation, socialLinks, studio } from "@/data/site";

const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <Link className="footer-brand" href="/" aria-label={`${studio.name} home`}>
            <BrandMark />
            <span>Form <span>&</span> Field</span>
          </Link>
          <p>Thoughtful spaces, shaped around people.</p>
        </div>

        <div className="footer-column">
          <span className="footer-label">Explore</span>
          <nav aria-label="Footer navigation" className="footer-links">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-column footer-contact">
          <span className="footer-label">Call or message</span>
          <a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a>
          <a href={studio.whatsappUrl} rel="noopener noreferrer" target="_blank">
            WhatsApp chat <span aria-hidden="true">↗</span>
          </a>
          <span>{studio.location}</span>
          <div className="footer-social-group">
            <span className="footer-label">Follow the studio</span>
            <div className="footer-social-links">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <a
                    aria-label={`${social.label} (demo profile)`}
                    className="footer-social-link"
                    href={social.href}
                    key={social.platform}
                    rel="noopener noreferrer"
                    target="_blank"
                    title={`${social.label} (demo profile)`}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
            <span className="footer-social-note">Sample profile links</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© Form & Field Studio</span>
        <a href="https://prashantparmar.com/" rel="noopener noreferrer" target="_blank">
          Image credit: Prashant Parmar Architect · reference only
        </a>
      </div>
    </footer>
  );
}
