import { Link } from 'react-router-dom';
import { MapPin, ExternalLink, ShieldCheck, Building2 } from 'lucide-react';
import { BUSINESS_INFO, SHOWROOMS } from '../data/stores';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <div className="border-b border-slate-200 pb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/5 px-3 py-1 text-xs font-semibold text-navy-900">
          <Building2 className="h-3.5 w-3.5" />
          About Modern Radio Service
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
          Modern Radio Service (MRS) — Kumbakonam
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Modern Radio Service (MRS) is an electronics and home appliances retailer located in Kumbakonam, Tamil Nadu, serving households across two showroom locations.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-navy-950">
            Business Background
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li>
              <strong>Business Name:</strong> {BUSINESS_INFO.name} ({BUSINESS_INFO.shortName})
            </li>
            <li>
              <strong>Category:</strong> Electronics &amp; Home Appliances Retail
            </li>
            <li>
              <strong>Location:</strong> {BUSINESS_INFO.city}, {BUSINESS_INFO.state}
            </li>
            <li>
              <strong>Heritage Note:</strong> {BUSINESS_INFO.establishedYearNote}
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              Visit Official Website
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={BUSINESS_INFO.justdialListing}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-950 hover:bg-slate-50"
            >
              Justdial Listing
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center gap-2 text-navy-950">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="font-display text-lg font-bold">
              Referenced Showroom Locations
            </h2>
          </div>
          <div className="mt-4 space-y-4">
            {SHOWROOMS.map((store) => (
              <div
                key={store.id}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson-600" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-navy-950">
                      {store.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">{store.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/stores"
            className="mt-5 inline-block text-xs font-semibold text-crimson-600 hover:underline"
          >
            View Showroom Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

