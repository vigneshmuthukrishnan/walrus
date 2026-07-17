import {
  HiAdjustments,
  HiColorSwatch,
  HiCollection,
  HiSparkles,
  HiTag,
} from 'react-icons/hi';
import CTASection from '../components/CTASection.jsx';
import InfoCard from '../components/InfoCard.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { productNote, products } from '../data/companyData.js';

const productIcons = [HiTag, HiCollection, HiColorSwatch, HiAdjustments, HiSparkles];

export default function Products() {
  usePageTitle('Products / Services');

  return (
    <>
      <PageHero eyebrow="Products / Services" title="Comprehensive readymade garment collections.">
        {productNote}
      </PageHero>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Products" title="Garments for men, women, boys, girls, and children.">
            Walrus Readymades offers a comprehensive range of garments across everyday, ethnic,
            sports, nightwear, and customized apparel categories.
          </SectionHeading>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <InfoCard
                key={product}
                icon={productIcons[index % productIcons.length]}
                title={product}
                tone={index % 4 === 0 ? 'red' : index % 4 === 1 ? 'teal' : index % 4 === 2 ? 'brass' : 'ink'}
              >
                Available as part of the Walrus Readymades apparel range.
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-walrus-mist py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-lg border border-walrus-ink/10 bg-white p-8 shadow-line lg:col-span-2">
            <h2 className="font-display text-3xl font-extrabold text-walrus-ink">
              Wholesale and retail buying support.
            </h2>
            <p className="mt-4 text-lg leading-8 text-walrus-charcoal/78">
              Whether you are purchasing for your family, running a retail outlet, supplying
              uniforms, or organizing a large event, Walrus Readymades has the inventory and
              expertise to meet your needs.
            </p>
          </div>
          <div className="rounded-lg bg-walrus-red p-8 text-white shadow-soft">
            <h3 className="font-display text-2xl font-extrabold">Fit, fabric, and finish.</h3>
            <p className="mt-4 leading-7 text-white/78">
              Every garment is selected and inspected for fabric quality, comfortable fitting,
              superior stitching, and long-lasting performance.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
