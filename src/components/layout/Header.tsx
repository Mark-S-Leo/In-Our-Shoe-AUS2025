import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from '../ui/ThemeToggle';
import Button from '../ui/Button';
import DraggableSidebar from './DraggableSidebar';

const Header = () => {
  const { t } = useTranslation('navigation');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Sticky header on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('main.home'), href: '#home' },
    { name: t('main.about'), href: '#about' },
    { name: t('main.team'), href: '#team' },
    { name: t('main.events'), href: '#events' },
    { name: t('main.contact'), href: '#contact' },
  ];

  // Track which section is currently in view
  const [activeSection, setActiveSection] = useState('home');
  useEffect(() => {
    const sectionIds = navLinks.map(link => link.href.replace('#', ''));
    const handleScroll = () => {
      let current = 'home';
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            current = sectionIds[i];
            break;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  // Smooth scroll handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const yOffset = -70; // offset for sticky header
      const y = (target as HTMLElement).getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
    if (isSidebarOpen) {
      setTimeout(() => mobileMenuButtonRef.current?.focus(), 0);
    }
  };

  return (
    <>
      {/* Draggable Sidebar for Mobile/Tablet */}
      <DraggableSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'shadow-lg backdrop-blur' : 'shadow-sm'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--color-bg-alt)' : 'var(--color-bg)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container-responsive">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Mobile Menu Button */}
            <button
              ref={mobileMenuButtonRef}
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-xl transition-all duration-200 mr-4 flex items-center justify-center"
              aria-expanded={isSidebarOpen}
              aria-label={isSidebarOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')}
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center relative">
                <span
                  className={`h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isSidebarOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
                  }`}
                />
                <span
                  className={`h-0.5 w-6 bg-current transition-all duration-300 ${
                    isSidebarOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`h-0.5 w-6 bg-current transform transition-all duration-300 ${
                    isSidebarOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
                  }`}
                />
              </div>
            </button>

            {/* Logo */}
            <Link
              to=""
              className="flex items-center space-x-3 group absolute left-1/2 transform -translate-x-1/2 lg:relative lg:left-auto lg:transform-none"
            >
              <div
                className="w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 overflow-hidden"
                style={{ backgroundColor: 'var(--color-bg-alt)' }}
              >
                <img
                  src="/assets/logo.PNG"
                  alt="In Our Shoes Logo"
                  className="object-contain w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="hidden lg:block">
                <h1
                  className="text-xl md:text-2xl font-bold transition-colors duration-300"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  InOurShoes
                </h1>
                <p
                  className="text-xs md:text-sm font-medium"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  See the World Through New Eyes
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8" aria-label="Main navigation">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3 py-2 text-sm font-medium transition-all duration-200 relative group`}
                    style={{
                      color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 rounded-full transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <div className="hidden lg:block">
                <LanguageToggle />
              </div>
              <ThemeToggle />
              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-2"
                  style={{ color: 'var(--color-primary)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
