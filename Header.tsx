
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NavLinks: React.FC<{mobile?: boolean; onLinkClick?: () => void}> = ({ mobile = false, onLinkClick }) => {
  const linkClass = "text-gray-300 hover:text-white transition-colors duration-300 px-3 py-2 rounded-md text-base font-medium";
  const activeLinkClass = "text-white bg-brand-gray";

  return (
    <div className={mobile ? "flex flex-col space-y-2 px-2 pt-2 pb-3" : "hidden md:flex md:items-center md:space-x-4"}>
      <NavLink to="/" className={({ isActive }) => isActive ? `${linkClass} ${activeLinkClass}` : linkClass} onClick={onLinkClick}>Home</NavLink>
      <NavLink to="/services" className={({ isActive }) => isActive ? `${linkClass} ${activeLinkClass}` : linkClass} onClick={onLinkClick}>Services</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? `${linkClass} ${activeLinkClass}` : linkClass} onClick={onLinkClick}>About & FAQ</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? `${linkClass} ${activeLinkClass}` : linkClass} onClick={onLinkClick}>Contact</NavLink>
    </div>
  );
};


const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="bg-brand-dark/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-white tracking-wider">
                    Gilbert's Mobile Detailing
                </h1>
            </Link>
          </div>
          <NavLinks />
          <div className="hidden md:block">
            <Link to="/contact" className="bg-brand-blue text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-md">
                Get a Quote
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-gray focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <NavLinks mobile onLinkClick={handleLinkClick} />
            <div className="px-2 pt-2 pb-3">
              <Link to="/contact" onClick={handleLinkClick} className="block text-center w-full bg-brand-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-md">
                  Get a Quote
              </Link>
            </div>
        </div>
      )}
    </header>
  );
};

export default Header;
