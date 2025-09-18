'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function MobileMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = useTranslations('');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleMenu}
        className="text-gray-700 hover:text-m2p-green focus:outline-none focus:text-m2p-green p-2"
        aria-label="Menu"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {isMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 md:hidden z-50">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t shadow-lg">
            <a 
              href="#about" 
              onClick={closeMenu}
              className="text-gray-700 hover:text-green-500 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              {t('nav.about')}
            </a>
            <a
              href="#organization" 
              onClick={closeMenu}
              className="text-gray-700 hover:text-green-500 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              {t('organization.title')}
            </a>
            <a
              href="#services" 
              onClick={closeMenu}
              className="text-gray-700 hover:text-green-500 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              {t('nav.services')}
            </a>
            <a 
              href="#stats" 
              onClick={closeMenu}
              className="text-gray-700 hover:text-green-500 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              {t('nav.stats')}
            </a>
            <a
              href="#contact" 
              onClick={closeMenu}
              className="text-gray-700 hover:text-green-500 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
            >
              {t('nav.contact')}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
