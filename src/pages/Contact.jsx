import { useState } from 'react';
import { HiLocationMarker, HiMail, HiMap, HiPhone, HiShare } from 'react-icons/hi';
import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { company } from '../data/companyData.js';

function ContactRow({ icon: Icon, label, value, href, fallback }) {
  return (
    <div className="flex gap-4 rounded-lg border border-walrus-ink/10 bg-white p-5 shadow-line">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-red-50 text-walrus-red">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-walrus-charcoal/55">
          {label}
        </h2>
        {value ? (
          href ? (
            <a className="mt-2 block font-bold text-walrus-ink hover:text-walrus-red" href={href}>
              {value}
            </a>
          ) : (
            <div className="mt-2 font-bold text-walrus-ink">{value}</div>
          )
        ) : (
          <p className="mt-2 text-sm font-semibold text-walrus-charcoal/55">{fallback}</p>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  usePageTitle('Contact');
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Connect with Walrus Readymades.">
        Contact details are displayed exactly as provided in the company content.
      </PageHero>

      <section className="bg-walrus-mist py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="space-y-4">
            <SectionHeading eyebrow="Contact Information" title="Location and enquiry details." />
            <ContactRow
              icon={HiLocationMarker}
              label="Address"
              value={
                <span className="block leading-7">
                  {company.addressLines.map((line) => (
                    <span className="block" key={line}>
                      {line}
                    </span>
                  ))}
                </span>
              }
            />
            <ContactRow
              icon={HiPhone}
              label="Phone"
              value={company.phone}
              href={company.phone ? `tel:${company.phone}` : undefined}
              fallback="Phone number was not provided in the company content."
            />
            <ContactRow
              icon={HiMail}
              label="Email"
              value={company.email}
              href={company.email ? `mailto:${company.email}` : undefined}
              fallback="Email address was not provided in the company content."
            />
            <ContactRow
              icon={HiShare}
              label="Social Media"
              value={
                <span className="flex flex-wrap gap-3">
                  {company.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      className="rounded-full bg-red-50 px-4 py-2 text-sm text-walrus-red transition hover:bg-walrus-red hover:text-white"
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {social.label}
                    </a>
                  ))}
                </span>
              }
              fallback="Social media links were not provided in the company content."
            />
          </div>

          <form onSubmit={handleSubmit} className="rounded-lg border border-walrus-ink/10 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-3xl font-extrabold text-walrus-ink">Send an enquiry</h2>
            <p className="mt-3 text-sm leading-7 text-walrus-charcoal/70">
              This contact form is frontend-only and ready to connect to a backend later.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-bold text-walrus-ink">Name</span>
                <input className="focus-ring mt-2 w-full rounded-md border border-walrus-ink/15 px-4 py-3" name="name" required />
              </label>
              <label className="block">
                <span className="text-sm font-bold text-walrus-ink">Phone</span>
                <input className="focus-ring mt-2 w-full rounded-md border border-walrus-ink/15 px-4 py-3" name="phone" />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-bold text-walrus-ink">Email</span>
                <input className="focus-ring mt-2 w-full rounded-md border border-walrus-ink/15 px-4 py-3" type="email" name="email" required />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-bold text-walrus-ink">Message</span>
                <textarea className="focus-ring mt-2 min-h-36 w-full rounded-md border border-walrus-ink/15 px-4 py-3" name="message" required />
              </label>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit">Submit Enquiry</Button>
              {sent && <p className="text-sm font-semibold text-walrus-teal">Thanks. Your enquiry has been captured on this page.</p>}
            </div>
          </form>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-walrus-ink/10 bg-walrus-ink p-6 text-white shadow-soft sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-red-200">
                  Google Map
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold">Map placeholder</h2>
              </div>
              <HiMap className="h-12 w-12 text-walrus-red" />
            </div>
            <div className="mt-8 flex min-h-72 items-center justify-center rounded-md border border-dashed border-white/25 bg-white/8 p-6 text-center">
              <p className="max-w-lg text-sm leading-7 text-white/68">
                A Google Map embed can be added when a complete street address or map embed URL is
                provided. Current location information: {company.address}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
