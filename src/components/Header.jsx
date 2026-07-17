import { useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { company, navLinks } from '../data/companyData.js';
import logo from '../../logo.jpeg';
import Button from './Button.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const linkClass = (isActive = false) =>
    `focus-ring rounded-md px-3 py-2 text-sm font-bold transition ${
      isActive ? 'bg-red-50 text-walrus-red' : 'text-walrus-charcoal hover:bg-zinc-100 hover:text-walrus-red'
    }`;

  function scrollToSection(sectionId) {
    const scroll = () => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(scroll, 120);
      return;
    }

    scroll();
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-walrus-ink/10 bg-white shadow-line">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="focus-ring flex min-w-0 items-center gap-3 rounded-md" onClick={() => setOpen(false)}>
          <img src={logo} alt={company.logoAlt} className="h-12 w-24 rounded-sm object-contain" />
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="font-display text-base font-extrabold text-walrus-ink">
              {company.name}
            </span>
            <span className="text-xs font-semibold text-walrus-charcoal/60">{company.tagline}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) =>
            link.sectionId ? (
              <button
                key={link.sectionId}
                type="button"
                className={linkClass(false)}
                onClick={() => scrollToSection(link.sectionId)}
              >
                {link.label}
              </button>
            ) : (
              <NavLink key={link.href} to={link.href} className={({ isActive }) => linkClass(isActive)}>
                {link.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" className="min-h-10 px-4 py-2">
            Contact
          </Button>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-walrus-ink/10 bg-white text-walrus-ink lg:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-walrus-ink/10 bg-white px-4 py-4 shadow-soft lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) =>
              link.sectionId ? (
                <button
                  key={link.sectionId}
                  type="button"
                  className={`${linkClass(false)} text-left`}
                  onClick={() => scrollToSection(link.sectionId)}
                >
                  {link.label}
                </button>
              ) : (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className={({ isActive }) => linkClass(isActive)}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ),
            )}
            <Button to="/contact" className="mt-2" onClick={() => setOpen(false)}>
              Contact Walrus
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
