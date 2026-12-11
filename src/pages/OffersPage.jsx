import { Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function OffersPage() {
  const { visibleProducts } = useStore();
  const dealProducts = visibleProducts.filter((p) => p.isDeal);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <div className="mb-8 rounded-2xl bg-navy-900 p-6 text-white sm:p-10">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-crimson-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          <Sparkles className="h-3.5 w-3.5" />
          Demo Offers Showcase
        </div>
        <h1 className="mt-3 font-display text-2xl font-bold sm:text-4xl">
          Sample Deals &amp; Seasonal Highlights
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          All discounts and promotional prices displayed on this page are sample demonstration figures. Please check with Modern Radio Service showrooms in Kumbakonam for active in-store offers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {dealProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

