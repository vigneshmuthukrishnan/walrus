import { HiDocumentText, HiDownload, HiEye, HiInformationCircle } from 'react-icons/hi';
import Button from '../components/Button.jsx';
import CTASection from '../components/CTASection.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { company, products } from '../data/companyData.js';

export default function Brochure() {
  usePageTitle('Brochure');
  const catalogs = company.catalogs ?? [];

  return (
    <>
      <PageHero eyebrow="Brochure" title="Walrus Readymades catalogs.">
        View or download the available Walrus Readymades catalogs.
      </PageHero>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-lg border border-walrus-ink/10 bg-walrus-mist p-8">
              <HiDocumentText className="h-12 w-12 text-walrus-red" />
              <h2 className="mt-5 font-display text-3xl font-extrabold text-walrus-ink">
                Product Catalogs
              </h2>
              <p className="mt-4 leading-8 text-walrus-charcoal/78">
                Browse the catalog files added for men, women, and kids collections.
              </p>
              <div className="mt-7 grid gap-4">
                {catalogs.map((catalog) => (
                  <div
                    key={catalog.file}
                    className="rounded-lg border border-walrus-ink/10 bg-white p-5 shadow-line"
                  >
                    <h3 className="font-display text-xl font-bold text-walrus-ink">
                      {catalog.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button href={catalog.file} target="_blank" rel="noreferrer" icon="none">
                        <HiEye className="h-5 w-5" /> View
                      </Button>
                      <Button href={catalog.file} download variant="dark" icon="none">
                        <HiDownload className="h-5 w-5" /> Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-walrus-ink p-8 text-white">
              <SectionHeading eyebrow="At A Glance" title="Catalog categories and garment range." inverse>
                The catalog section is connected to the PDF files in the public folder.
              </SectionHeading>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {products.slice(0, 10).map((product) => (
                  <div key={product} className="rounded-md bg-white/8 p-4 text-sm font-bold text-white/78">
                    {product}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-3 rounded-md bg-white/8 p-4">
                <HiInformationCircle className="mt-1 h-5 w-5 shrink-0 text-red-200" />
                <p className="text-sm leading-7 text-white/70">
                  Replace the PDF files in `public` with updated catalogs anytime and keep the same filenames.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
