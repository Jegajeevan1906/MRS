import { Link } from 'react-router-dom';
import {
  Package,
  FolderTree,
  Megaphone,
  Eye,
  Plus,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';
import MediaRenderer from '../../components/MediaRenderer';

export default function AdminOverviewPage() {
  const { products, visibleProducts, categories, ads, activeAd } = useStore();

  const stats = [
    {
      label: 'Total Products',
      value: products.length,
      sub: `${visibleProducts.length} visible on storefront`,
      icon: Package,
      to: '/mrs.admin/products',
      color: 'bg-navy-900 text-white',
    },
    {
      label: 'Total Categories',
      value: categories.length,
      sub: 'Active product categories',
      icon: FolderTree,
      to: '/mrs.admin/categories',
      color: 'bg-emerald-600 text-white',
    },
    {
      label: 'Active Advertisements',
      value: ads.filter((a) => a.isActive).length,
      sub: activeAd ? `Live: ${activeAd.name}` : 'No popup currently active',
      icon: Megaphone,
      to: '/mrs.admin/ads',
      color: 'bg-crimson-600 text-white',
    },
    {
      label: 'Featured Products',
      value: products.filter((p) => p.isFeatured && p.isVisible !== false).length,
      sub: 'Shown on homepage',
      icon: Sparkles,
      to: '/mrs.admin/products',
      color: 'bg-amber-600 text-white',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-950">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage MRS products, categories, promotional popups, and storefront settings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/mrs.admin/products"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
          >
            <Plus className="h-4 w-4" />
            Manage Products
          </Link>
          <Link
            to="/mrs.admin/ads"
            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-crimson-700"
          >
            <Megaphone className="h-4 w-4" />
            Manage Ads
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-navy-950">
                {stat.value}
              </p>
              <p className="mt-1 truncate text-xs text-slate-500">{stat.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Products & Active Ad */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-navy-950">
              Recent Catalogue Products
            </h2>
            <Link
              to="/mrs.admin/products"
              className="inline-flex items-center gap-1 text-xs font-semibold text-crimson-600 hover:underline"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {products.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-3 py-3">
                <MediaRenderer
                  src={p.images[0]}
                  alt={p.name}
                  className="h-11 w-11 shrink-0 rounded-lg bg-slate-50 object-contain p-1"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy-950">
                    {p.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {p.brand} • {p.categoryName} • SKU: {p.sku}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-navy-950">
                    {formatINR(p.price)}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                      p.isVisible !== false ? 'text-emerald-600' : 'text-slate-400'
                    }`}
                  >
                    <Eye className="h-3 w-3" />
                    {p.isVisible !== false ? 'Visible' : 'Hidden'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
          <h2 className="font-display text-base font-bold text-navy-950">
            Customer Popup Status
          </h2>
          {activeAd ? (
            <div className="mt-4 space-y-3">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                <strong>Active Popup:</strong> {activeAd.name}
              </div>
              {activeAd.imageRef && (
                <MediaRenderer
                  src={activeAd.imageRef}
                  alt={activeAd.name}
                  className="h-36 w-full rounded-lg object-cover"
                />
              )}
              <p className="text-sm font-semibold text-navy-950">{activeAd.title}</p>
              <p className="text-xs text-slate-500">
                Frequency: <span className="font-medium">{activeAd.frequency}</span>
              </p>
              <Link
                to="/mrs.admin/ads"
                className="inline-flex w-full items-center justify-center rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
              >
                Edit Advertisement
              </Link>
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <Megaphone className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2 text-sm font-semibold text-navy-950">
                No Active Advertisement
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Create and activate a promotional popup to display it on the customer homepage.
              </p>
              <Link
                to="/mrs.admin/ads"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-crimson-600 px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-700"
              >
                <Plus className="h-3.5 w-3.5" />
                Create Advertisement
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

