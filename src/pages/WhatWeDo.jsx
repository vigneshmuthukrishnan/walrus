import {
  HiBadgeCheck,
  HiClipboardCheck,
  HiColorSwatch,
  HiOfficeBuilding,
  HiPrinter,
  HiSparkles,
  HiTruck,
  HiUsers,
} from 'react-icons/hi';
import CTASection from '../components/CTASection.jsx';
import InfoCard from '../components/InfoCard.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import {
  activities,
  company,
  customSegments,
  customizationServices,
} from '../data/companyData.js';

const activityIcons = [HiTruck, HiOfficeBuilding, HiPrinter, HiClipboardCheck];

export default function WhatWeDo() {
  usePageTitle('What We Do');

  return (
    <>
      <PageHero eyebrow="What We Do" title="Retail, wholesale, custom manufacturing, and apparel branding.">
        We serve everyday shoppers, bulk buyers, institutions, businesses, sports groups, clubs, and
        event organizers with dependable garment solutions.
      </PageHero>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Activities" title="Garment solutions shaped around different buying needs." align="center">
            {company.serving}
          </SectionHeading>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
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

      <section className="bg-walrus-mist py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading eyebrow="Custom Manufacturing" title="Specialized garment support for institutions and brands.">
              We specialize in customized garments for these customer segments.
            </SectionHeading>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {customSegments.map((segment) => (
                <div
                  key={segment}
                  className="flex items-center gap-3 rounded-lg border border-walrus-ink/10 bg-white p-4 shadow-line"
                >
                  <HiUsers className="h-5 w-5 shrink-0 text-walrus-red" />
                  <span className="text-sm font-bold text-walrus-ink">{segment}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Branding Services" title="Printing, embroidery, and personalized branding.">
              Our customization services cover multiple decoration methods.
            </SectionHeading>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {customizationServices.map((service, index) => (
                <div
                  key={service}
                  className="flex items-center gap-3 rounded-lg border border-walrus-ink/10 bg-white p-4 shadow-line"
                >
                  {index % 2 === 0 ? (
                    <HiColorSwatch className="h-5 w-5 shrink-0 text-walrus-teal" />
                  ) : (
                    <HiSparkles className="h-5 w-5 shrink-0 text-walrus-brass" />
                  )}
                  <span className="text-sm font-bold text-walrus-ink">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-walrus-ink p-8 text-white shadow-soft sm:p-10">
            <HiBadgeCheck className="h-10 w-10 text-walrus-red" />
            <h2 className="mt-5 font-display text-3xl font-extrabold">Quality Commitment</h2>
            <p className="mt-4 text-lg leading-8 text-white/72">
              Quality is the foundation of everything we do. Every garment is carefully selected and
              inspected to ensure excellent fabric quality, comfortable fitting, superior stitching,
              and long-lasting performance.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
