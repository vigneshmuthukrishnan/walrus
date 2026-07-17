import { HiBadgeCheck, HiEye, HiFlag, HiHeart } from 'react-icons/hi';
import CTASection from '../components/CTASection.jsx';
import InfoCard from '../components/InfoCard.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { company, missionPoints, values } from '../data/companyData.js';
import garmentsShowroom from '../assets/garments-showroom.jpg';

export default function About() {
  usePageTitle('About Company');

  return (
    <>
      <PageHero eyebrow="About Company" title="Wholesale and retail garments from Tirupur, India.">
        {company.intro} {company.about}
      </PageHero>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeading eyebrow="Company Profile" title={company.name}>
            {company.missionText}
          </SectionHeading>
          <div className="rounded-lg border border-walrus-ink/10 bg-walrus-mist p-8 shadow-line">
            <img
              src={garmentsShowroom}
              alt="Organized readymade garment display showing shirts, denim, and colorful apparel"
              className="mb-7 aspect-[16/9] w-full rounded-md object-cover"
            />
            <p className="text-lg leading-8 text-walrus-charcoal/80">{company.serving}</p>
            <p className="mt-6 text-lg font-bold leading-8 text-walrus-ink">
              We believe that every customer deserves outstanding products, fair pricing, and
              exceptional service.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-walrus-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard icon={HiEye} title="Our Vision" tone="red">
              {company.vision}
            </InfoCard>
            <InfoCard icon={HiFlag} title="Our Mission" tone="teal">
              <ul className="space-y-3">
                {missionPoints.map((point) => (
                  <li className="flex gap-3" key={point}>
                    <HiBadgeCheck className="mt-1 h-5 w-5 shrink-0 text-walrus-red" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Values" title="The standards behind every garment." align="center">
            {company.promise}
          </SectionHeading>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={value}
                className="rounded-lg border border-walrus-ink/10 bg-white p-6 text-center shadow-line"
              >
                <HiHeart
                  className={`mx-auto h-7 w-7 ${
                    index % 2 === 0 ? 'text-walrus-red' : 'text-walrus-teal'
                  }`}
                />
                <h3 className="mt-4 font-display text-lg font-bold text-walrus-ink">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
