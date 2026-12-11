import { Link } from 'react-router-dom';
import { MapPin, ExternalLink, ShieldCheck, Globe } from 'lucide-react';
import { BUSINESS_INFO, SHOWROOMS } from '../data/stores';
import { useStore } from '../context/StoreContext';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { categories, settings } = useStore();
  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white font-display text-sm font-extrabold text-navy-950">
                MRS
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-xs text-slate-400">
                  {BUSINESS_INFO.city}, {BUSINESS_INFO.state}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Electronics and home appliances retailer in Kumbakonam, Tamil Nadu.{' '}
              {BUSINESS_INFO.establishedYearNote}.
            </p>
            <div className="mt-4 space-y-2 text-xs">
              <a
                href={BUSINESS_INFO.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <Globe className="h-3.5 w-3.5 text-sky-400" />
                modernradioservice.com
                <ExternalLink className="h-3 w-3" />
              </a>
              <br />
              <a
                href={BUSINESS_INFO.justdialListing}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Justdial Business Listing
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white">
                  About MRS
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white">
                  All Products (Sample)
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-white">
                  Brands
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-white">
                  Sample Offers
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-white">
                  Showroom Locations
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/category/${cat.slug}`} className="hover:text-white">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Locations & Support */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Showroom Locations
            </h4>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-400">
              {SHOWROOMS.map((store) => (
                <li key={store.id} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson-500" />
                  <div>
                    <p className="font-semibold text-slate-200">{store.name}</p>
                    <p>{store.area}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-lg border border-slate-800 bg-navy-900/60 p-3 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">Social Media (Placeholders)</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {['Facebook', 'Instagram', 'YouTube'].map((social) => (
                  <span
                    key={social}
                    className="rounded border border-slate-700 px-2 py-0.5 text-[11px] text-slate-300"
                  >
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Disclaimer Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} Modern Radio Service (MRS), Kumbakonam. Frontend demonstration platform.
          </p>
          <p className="text-slate-500">
            {settings.demoNoticeText}
          </p>
        </div>
      </div>
    </footer>
  );
}
