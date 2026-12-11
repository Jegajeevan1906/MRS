import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRANDS } from '../data/brands';

export default function BrandsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <div className="mb-8 border-b border-slate-200 pb-5">
        <h1 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Featured Brands (Sample Directory)
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Sample brand categories showcased on the MRS frontend. Contact our Kumbakonam showrooms to confirm current authorised brand stock.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BRANDS.map((brand) => (
          <Link
            key={brand.id}
            to={`/products?brand=${encodeURIComponent(brand.name)}`}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-navy-900 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold text-navy-950 group-hover:text-crimson-600">
                  {brand.name}
                </h2>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                  Sample Listing
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{brand.focus}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 group-hover:text-crimson-600">
              View {brand.name} Sample Products
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

