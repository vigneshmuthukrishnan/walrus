import { Link } from 'react-router-dom';
import { HiLocationMarker, HiMail, HiPhone } from 'react-icons/hi';
import { company, navLinks, products } from '../data/companyData.js';
import logo from '../../logo.jpeg';

function Missing({ children }) {
  return <span className="text-white/45">{children}</span>;
}

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="stitched-border h-px" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr] lg:px-8">
        <div>
          <img src={logo} alt={company.logoAlt} className="h-14 w-32 rounded-sm bg-white object-contain p-1" />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">{company.intro}</p>
          <p className="mt-4 text-sm font-bold text-red-200">{company.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-white/80">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link className="text-sm text-white/62 transition hover:text-white" to={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-white/80">
            Products / Services
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-3">
            {products.slice(0, 7).map((product) => (
              <li className="text-sm text-white/62" key={product}>
                {product}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-white/80">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-white/62">
            <li className="flex gap-3">
              <HiLocationMarker className="mt-0.5 h-5 w-5 shrink-0 text-walrus-red" />
              <span>
                {company.addressLines.map((line) => (
                  <span className="block" key={line}>
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <HiPhone className="mt-0.5 h-5 w-5 shrink-0 text-walrus-red" />
              {company.phone ? <a href={`tel:${company.phone}`}>{company.phone}</a> : <Missing>Phone not provided</Missing>}
            </li>
            <li className="flex gap-3">
              <HiMail className="mt-0.5 h-5 w-5 shrink-0 text-walrus-red" />
              {company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : <Missing>Email not provided</Missing>}
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            {company.socialLinks.map((social) => (
              <a
                key={social.label}
                className="text-white/62 transition hover:text-white"
                href={social.url}
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/45">
        Copyright &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  );
}
