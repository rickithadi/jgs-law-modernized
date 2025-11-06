import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface FooterProps {
  siteName: string;
  text: string;
  links: Array<{ text: string; href: string; internal: boolean }>;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  socialLinks: Array<{ text: string; href: string; internal: boolean }>;
  html: string;
}

const Footer: React.FC<FooterProps> = ({
  siteName,
  text,
  links,
  contactInfo,
  socialLinks,
  html,
}) => {
  return (
    <footer className="bg-brand-1 text-brand-2 px-4 sm:px-8 py-8 sm:py-12">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">{siteName}</h3>
          <p className="text-brand-3">{text}</p>
        </div>
        <div className="space-y-4">
          <h4 className="text-xl font-bold">Contact</h4>
          <div className="space-y-2">
            <p>{contactInfo.phone}</p>
            <p>{contactInfo.email}</p>
            <p>{contactInfo.address}</p>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-xl font-bold">Links</h4>
          <div className="space-y-2">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="hover:text-brand-3 transition-colors"
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-brand-3 pt-4 text-center text-sm">
        <p dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </footer>
  );
}

export default Footer;