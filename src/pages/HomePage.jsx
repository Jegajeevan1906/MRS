import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Headphones,
  Wrench,
  MapPin,
  ExternalLink,
  Mail,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { BRANDS } from '../data/brands';
import { SHOWROOMS, BUSINESS_INFO } from '../data/stores';
import { useStore } from '../context/StoreContext';
import SectionHeading from '../components/SectionHeading';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import AdPopupModal from '../components/AdPopupModal';
import { useToast } from '../context/ToastContext';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Award,
    title: 'Established Retail Experience',
    description:
      'Serving Kumbakonam households with electronics and home appliances (Est. 1944 — pending verification).',
    badge: 'Heritage (Verify)',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Branded Products',
    description:
      'Proposed retail commitment to authentic electronics and appliances sourced through authorised channels.',
    badge: 'Proposed Content',
  },
  {
    icon: Headphones,
    title: 'Dedicated Customer Assistance',
    description:
      'In-store guidance across both Kumbakonam showrooms to help families choose the right appliance.',
    badge: 'Proposed Content',
  },
  {
    icon: Wrench,
    title: 'After-Sales Support Guidance',
    description:
      'Assistance with brand installation coordination and post-purchase service queries.',
    badge: 'Proposed Content',
  },
];

export default function HomePage() {
  const { showToast } = useToast();
  const { visibleProducts, categories } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const featuredProducts = visibleProducts.filter((p) => p.isFeatured);
  const dealProducts = visibleProducts.filter((p) => p.isDeal);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast('Demo subscription saved locally. No backend email list connected.', 'info');
    setNewsletterEmail('');
  };

  return (
    <div>
      <AdPopupModal />
      {/* B. Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="Modern Indian living room with 4K Smart TV and Split AC"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300 backdrop-blur">
              <MapPin className="h-3.5 w-3.5" />
              Modern Radio Service • Kumbakonam, Tamil Nadu
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Your Home. Your Comfort. Our Trust.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Welcome to <strong className="font-semibold text-white">Modern Radio Service (MRS)</strong> — your trusted destination in Kumbakonam for televisions, refrigerators, washing machines, air conditioners, and everyday home appliances.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-crimson-700"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                Explore Categories
              </a>
            </div>

            <p className="mt-6 text-xs text-slate-400">
              Note: Product prices and availability shown on this storefront are sample demo data.
            </p>
          </div>
        </div>
      </section>

      {/* C. Shop by Category */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <SectionHeading
          title="Shop by Category"
          subtitle="Browse essential electronics and home appliances across 8 core categories"
          actionLabel="View All Products"
          actionTo="/products"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* D. Featured Products */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            title="Featured Products"
            subtitle="Sample electronics & appliance showcase (Demo pricing for preview)"
            actionLabel="Browse Full Catalogue"
            actionTo="/products"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Deals of the Day (Swiper Carousel) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-crimson-50 px-2.5 py-0.5 text-xs font-semibold text-crimson-700">
              <Sparkles className="h-3.5 w-3.5" />
              Sample Demo Pricing
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-950 sm:text-3xl">
              Deals of the Day
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Promotional sample offers for demonstration — contact MRS showrooms for live in-store pricing.
            </p>
          </div>
          <Link
            to="/offers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-600 hover:text-crimson-700"
          >
            All Sample Offers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="mrs-swiper pb-12"
        >
          {dealProducts.map((product) => (
            <SwiperSlide key={product.id} className="h-auto">
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* F. Shop by Brand */}
      <section className="border-y border-slate-100 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            title="Shop by Brand"
            subtitle="Sample brand portfolio — click any brand to filter catalogue items"
            actionLabel="Explore All Brands"
            actionTo="/brands"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {BRANDS.map((brand) => (
              <Link
                key={brand.id}
                to={`/products?brand=${encodeURIComponent(brand.name)}`}
                className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-5 text-center transition-all hover:-translate-y-0.5 hover:border-navy-900 hover:shadow-md"
              >
                <span className="font-display text-base font-bold tracking-tight text-navy-950 group-hover:text-crimson-600">
                  {brand.name}
                </span>
                <span className="mt-1 text-[11px] text-slate-400">Sample Category</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* G. Why Choose MRS? */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <SectionHeading
          title="Why Choose MRS?"
          subtitle="Proposed website content highlighting Modern Radio Service's retail values"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900/5 text-navy-900">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* H. Showroom Section */}
      <section className="border-t border-slate-100 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            title="Visit Our Kumbakonam Showrooms"
            subtitle="Two referenced Modern Radio Service locations serving Kumbakonam, Tamil Nadu"
            actionLabel="Showroom Details"
            actionTo="/stores"
          />
          <div className="grid gap-6 md:grid-cols-2">
            {SHOWROOMS.map((store) => (
              <div
                key={store.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-crimson-50 text-crimson-600">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-navy-950">
                          {store.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">{store.status}</p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium text-slate-800">{store.area}</p>
                  <p className="mt-1 text-xs text-slate-500">{store.addressNote}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                  >
                    Send Showroom Enquiry
                  </Link>
                  {store.justdialUrl && (
                    <a
                      href={store.justdialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-navy-900 hover:text-navy-900"
                    >
                      View Justdial Listing
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. Customer Support Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Need Help Choosing the Right Appliance?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Reach out to Modern Radio Service via our enquiry page or visit our Big Street and Kumbeswarar South Street showrooms in Kumbakonam.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-slate-100"
            >
              <MessageSquare className="h-4 w-4 text-crimson-600" />
              Contact &amp; Enquiry
            </Link>
            <a
              href={BUSINESS_INFO.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Official Website
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* J. Newsletter Subscription (Frontend Demo Only) */}
      <section className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-crimson-600">
              <Mail className="h-3.5 w-3.5" />
              Newsletter (Frontend Demo)
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-navy-950">
              Stay Updated on Appliance Launches &amp; Seasonal Showcases
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Demo form only — no external mailing list is connected.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for demo newsletter"
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

