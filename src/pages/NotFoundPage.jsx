import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-display text-5xl font-extrabold text-navy-900">404</p>
      <h1 className="mt-3 font-display text-2xl font-bold text-navy-950">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you are looking for does not exist on the MRS storefront.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-slate-50"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}

