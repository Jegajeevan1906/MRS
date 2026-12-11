import { Link } from 'react-router-dom';
import { MapPin, ExternalLink, AlertCircle, MessageSquare } from 'lucide-react';
import { SHOWROOMS, BUSINESS_INFO } from '../data/stores';

export default function StoresPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mb-8 border-b border-slate-200 pb-5">
        <h1 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          MRS Showroom Locations — Kumbakonam
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Two referenced Modern Radio Service retail locations in Kumbakonam, Tamil Nadu.
        </p>
      </div>

      <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          <strong>Verification Notice:</strong> Exact door numbers, store timings, map coordinates, and telephone numbers are omitted until verified directly with MRS management.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {SHOWROOMS.map((store) => (
          <div
            key={store.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-50 text-crimson-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-navy-950">
                    {store.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-500">{store.status}</p>
                </div>
              </div>

              <div className="mt-5 rounded-lg bg-slate-50 p-4">
                <p className="text-sm font-semibold text-navy-950">{store.area}</p>
                <p className="mt-1 text-xs text-slate-500">{store.addressNote}</p>
              </div>

              <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                {store.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Send Store Enquiry
              </Link>
              {store.justdialUrl && (
                <a
                  href={store.justdialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-navy-950 hover:bg-slate-50"
                >
                  Justdial Listing
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={BUSINESS_INFO.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Official Website
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

