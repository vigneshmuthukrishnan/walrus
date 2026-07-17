import Button from './Button.jsx';
import { company } from '../data/companyData.js';

export default function CTASection() {
  return (
    <section className="bg-walrus-ink py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-red-200">
            {company.tagline}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            Ready-stock apparel and custom garment solutions.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/72">
            Serving individual shoppers, retailers, distributors, schools, companies, sports clubs,
            and event organizers with quality, trust, and value.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/contact">Contact Walrus</Button>
          <Button to="/products" variant="light">
            View Products
          </Button>
        </div>
      </div>
    </section>
  );
}
