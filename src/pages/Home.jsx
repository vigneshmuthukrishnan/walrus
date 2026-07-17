import {
  HiBadgeCheck,
  HiClipboardCheck,
  HiCollection,
  HiEye,
  HiFlag,
  HiHeart,
  HiSparkles,
  HiTruck,
  HiUsers,
} from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import CTASection from '../components/CTASection.jsx';
import InfoCard from '../components/InfoCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import {
  activities,
  company,
  missionPoints,
  productNote,
  products,
  reasons,
  values,
} from '../data/companyData.js';
import garmentsShowroom from '../assets/garments-showroom.jpg';
import wholesaleHero from '../assets/wholesale-hero.jpg';

const activityIcons = [HiCollection, HiUsers, HiSparkles, HiClipboardCheck];
const reasonIcons = [HiBadgeCheck, HiCollection, HiTruck, HiUsers];

export default function Home() {
  usePageTitle('');

  function scrollToWhatWeDo() {
    document.getElementById('what-we-do')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <section id="home" className="relative min-h-[720px] overflow-hidden bg-walrus-ink pt-20 text-white">
        <img
          src={wholesaleHero}
          alt="Wholesale readymade garment showroom with bulk folded apparel and dress racks"
          className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/58 to-black/22"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-walrus-red/10" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[640px] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-rise">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.24em] text-red-200">
              {company.location} garment destination
            </p>
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              {company.name}
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-semibold text-white/90">
              {company.tagline}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
              {company.intro} {company.about}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/products">Explore Products</Button>
              <Button variant="light" onClick={scrollToWhatWeDo} className="bg-white/92">
                What We Do
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white/75">
              <span className="rounded-full bg-white/12 px-4 py-2 backdrop-blur">Wholesale</span>
              <span className="rounded-full bg-white/12 px-4 py-2 backdrop-blur">Retail</span>
              <span className="rounded-full bg-white/12 px-4 py-2 backdrop-blur">Ready Stock</span>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-walrus-ink/10 bg-white py-4">
        <div className="flex w-max animate-marquee gap-4 whitespace-nowrap">
          {[...products, ...products].map((product, index) => (
            <span
              key={`${product}-${index}`}
              className="rounded-full border border-walrus-ink/10 px-4 py-2 text-sm font-bold text-walrus-charcoal/70"
            >
              {product}
            </span>
          ))}
        </div>
      </section>

      <section id="about-company" className="relative z-0 scroll-mt-24 bg-white py-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="About Company" title="Quality apparel for families, retailers, institutions, and events.">
              {company.intro} {company.about}
            </SectionHeading>
            <img
              src={garmentsShowroom}
              alt="Folded shirts, jeans, and colorful apparel displayed for wholesale and retail buyers"
              className="mt-8 aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
            />
          </div>
          <div className="grid content-start gap-5">
            <InfoCard icon={HiFlag} title="Our Mission" tone="red">
              <p>{company.missionText}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {missionPoints.slice(0, 3).map((point) => (
                  <li className="flex gap-2" key={point}>
                    <HiBadgeCheck className="mt-1 h-4 w-4 shrink-0 text-walrus-red" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>
            <div className="grid items-start gap-5 sm:grid-cols-2">
              <InfoCard icon={HiEye} title="Our Vision" tone="teal">
                {company.vision}
              </InfoCard>
              <InfoCard icon={HiHeart} title="Our Values" tone="brass">
                <div className="flex flex-wrap gap-2">
                  {values.map((value) => (
                    <span key={value} className="rounded-full bg-walrus-mist px-3 py-1 text-xs font-bold">
                      {value}
                    </span>
                  ))}
                </div>
              </InfoCard>
            </div>
          </div>
        </div>
      </section>

      <section id="what-we-do" className="relative z-10 scroll-mt-28 border-t border-walrus-ink/10 bg-walrus-mist py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-walrus-mist px-4 py-3">
            <SectionHeading eyebrow="What We Do" title="Wholesale, retail, custom manufacturing, and garment branding." align="center">
              {company.serving}
            </SectionHeading>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activities.map((activity, index) => (
              <InfoCard
                key={activity.title}
                icon={activityIcons[index]}
                title={activity.title}
                tone={index % 2 === 0 ? 'red' : 'teal'}
              >
                {activity.description}
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Products / Services" title="A broad collection for every age and preference.">
              {productNote}
            </SectionHeading>
            <Button to="/products" variant="dark" className="w-full md:w-auto">
              View All Products
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <Link
                to="/products"
                key={product}
                className="group rounded-lg border border-walrus-ink/10 bg-white p-5 shadow-line transition hover:-translate-y-1 hover:border-walrus-red/40 hover:shadow-soft"
              >
                <span className="block h-1 w-12 rounded-full bg-walrus-red transition group-hover:w-20" />
                <h3 className="mt-5 font-display text-lg font-bold text-walrus-ink">{product}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why Choose Us" title="Built around ready stock, reliable quality, and professional service." align="center">
            {company.promise}
          </SectionHeading>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => (
              <InfoCard
                key={reason}
                icon={reasonIcons[index % reasonIcons.length]}
                title={reason}
                tone={index % 3 === 0 ? 'red' : index % 3 === 1 ? 'teal' : 'brass'}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-walrus-red py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-white/70">Brochure</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
              Company brochure information is ready for a future file.
            </h2>
          </div>
          <Button to="/brochure" variant="light">
            Brochure Section
          </Button>
        </div>
      </section>

      <CTASection />
    </>
  );
}
