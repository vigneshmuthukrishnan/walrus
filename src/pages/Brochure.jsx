import { HiDocumentText, HiDownload, HiEye, HiInformationCircle } from 'react-icons/hi';
import Button from '../components/Button.jsx';
import CTASection from '../components/CTASection.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { company, products } from '../data/companyData.js';

export default function Brochure() {
  usePageTitle('Brochure');
  const hasBrochure = Boolean(company.brochure);

  return (
    <>
      <PageHero eyebrow="Brochure" title="Walrus Readymades brochure.">
        View or download the company brochure when a brochure file is available.
      </PageHero>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-lg border border-walrus-ink/10 bg-walrus-mist p-8">
              <HiDocumentText className="h-12 w-12 text-walrus-red" />
              <h2 className="mt-5 font-display text-3xl font-extrabold text-walrus-ink">
                {hasBrochure ? 'Company Brochure' : 'Brochure file not available yet'}
              </h2>
              <p className="mt-4 leading-8 text-walrus-charcoal/78">
                {hasBrochure
                  ? 'The brochure is ready to view or download.'
                  : 'A brochure was not included in the provided company content. This section is prepared for a future brochure file.'}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {hasBrochure ? (
                  <>
                    <Button href={company.brochure.viewUrl} icon="none">
                      <HiEye className="h-5 w-5" /> View
                    </Button>
                    <Button href={company.brochure.downloadUrl} variant="dark" icon="none">
                      <HiDownload className="h-5 w-5" /> Download
                    </Button>
                  </>
                ) : (
                  <>
                    <Button disabled icon="none" className="cursor-not-allowed opacity-65">
                      <HiEye className="h-5 w-5" /> View Unavailable
                    </Button>
                    <Button disabled variant="dark" icon="none" className="cursor-not-allowed opacity-65">
                      <HiDownload className="h-5 w-5" /> Download Unavailable
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="rounded-lg bg-walrus-ink p-8 text-white">
              <SectionHeading eyebrow="At A Glance" title="What a future brochure can include." inverse>
                The content below is drawn from the supplied Walrus Readymades profile.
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
                  Add a brochure PDF later and update `company.brochure` in `companyData.js` to enable the buttons.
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
