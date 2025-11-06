import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: Array<string>;
  navigation: Array<{
    html: string;
    links: Array<{
      text: string;
      href: string;
    }>;
  }>;
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="navbar container mx-auto py-4">
        <div className="navbar-start">
          <Link to="/" className="text-brand-1 font-bold text-2xl">
            {siteName}
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          {navigation[0].links.map((link, index) => (
            <NavLink
              key={index}
              to={link.href}
              className={({ isActive }) =>
                `px-4 py-2 rounded-md hover:bg-brand-3 transition-colors ${
                  isActive ? 'bg-brand-3' : ''
                }`
              }
            >
              {link.text}
            </NavLink>
          ))}
        </div>
        <div className="navbar-end">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
            >
              {navigation[0].links.map((link, index) => (
                <li key={index}>
                  <a href={link.href}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;