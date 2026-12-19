import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  MessageSquare,
  Menu,
  X,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useStore } from '../context/StoreContext';
import MediaRenderer from './MediaRenderer';
import { formatINR } from '../utils/formatters';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Products', to: '/products' },
  { label: 'Televisions', to: '/category/televisions' },
  { label: 'Refrigerators', to: '/category/refrigerators' },
  { label: 'Washing Machines', to: '/category/washing-machines' },
  { label: 'Air Conditioners', to: '/category/air-conditioners' },
  { label: 'Kitchen Appliances', to: '/category/kitchen-appliances' },
  { label: 'Fans', to: '/category/fans' },
  { label: 'Brands', to: '/brands' },
  { label: 'Offers', to: '/offers' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { visibleProducts } = useStore();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountPopoverOpen, setAccountPopoverOpen] = useState(false);
  const searchContainerRef = useRef(null);

  const searchResults =
    searchQuery.trim().length >= 2
      ? visibleProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5)
      : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      {/* Main Header Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-6 sm:px-4 sm:py-3">
        {/* Left: Mobile Menu + Brand Identity */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-navy-950 transition-colors hover:bg-slate-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 font-display text-sm font-extrabold tracking-tight text-white shadow-sm sm:h-10 sm:w-10 sm:text-base">
              MRS
            </div>
            <div className="min-w-0 leading-tight">
              <span className="block truncate font-display text-sm font-bold tracking-tight text-navy-950 sm:text-lg">
                Modern Radio Service
              </span>
              <span className="flex items-center gap-1 truncate text-[10px] font-medium text-slate-500 sm:text-[11px]">
                <MapPin className="h-3 w-3 shrink-0 text-crimson-600" />
                Kumbakonam, Tamil Nadu
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Search Bar (Desktop & Tablet) */}
        <div ref={searchContainerRef} className="relative hidden flex-1 max-w-xl md:block">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search TVs, Refrigerators, ACs, Brands..."
              aria-label="Search products"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-24 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-900 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Search
            </button>
          </form>

          {/* Instant Search Dropdown */}
          {searchFocused && searchQuery.trim().length >= 2 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                  {searchResults.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setSearchFocused(false)}
                        className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-slate-50"
                      >
                        <MediaRenderer
                          src={product.images[0]}
                          alt={product.name}
                          className="h-10 w-10 rounded bg-slate-50 object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-navy-950">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {product.brand} • {product.categoryName}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-navy-900">
                          {formatINR(product.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="bg-slate-50 px-4 py-2 text-center">
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="text-xs font-semibold text-crimson-600 hover:underline"
                    >
                      View all results for &ldquo;{searchQuery.trim()}&rdquo;
                    </button>
                  </li>
                </ul>
              ) : (
                <div className="px-4 py-4 text-center text-sm text-slate-500">
                  No sample products matched &ldquo;{searchQuery.trim()}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Contact / WhatsApp Enquiry CTA */}
          <Link
            to="/contact"
            className="hidden items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 xl:inline-flex"
          >
            <MessageSquare className="h-4 w-4 text-emerald-700" />
            <span>Enquiry / WhatsApp</span>
          </Link>

          {/* Account Placeholder */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setAccountPopoverOpen((prev) => !prev)}
              aria-label="Account placeholder"
              className="flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950"
            >
              <User className="h-5 w-5" />
              <span className="hidden text-xs font-medium lg:inline">Account</span>
            </button>
            {accountPopoverOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-3.5 text-xs shadow-xl">
                <p className="font-semibold text-navy-950">Customer Account (Placeholder)</p>
                <p className="mt-1 text-slate-600">
                  Sign-in and order tracking will be enabled when backend authentication is connected.
                </p>
                <button
                  type="button"
                  onClick={() => setAccountPopoverOpen(false)}
                  className="mt-2.5 w-full rounded-md bg-slate-100 py-1.5 font-semibold text-slate-700 hover:bg-slate-200"
                >
                  Close
                </button>
              </div>
            )}
          </div>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950"
          >
            <Heart className="h-5 w-5" />
            <span className="hidden text-xs font-medium lg:inline">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-crimson-600 px-1 text-[10px] font-bold text-white lg:static">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative flex h-10 items-center gap-1.5 rounded-lg bg-navy-900 px-3 text-white transition-colors hover:bg-navy-800"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden text-xs font-semibold sm:inline">Cart</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-crimson-600 px-1.5 text-[11px] font-bold text-white">
              {itemCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar with Live Results */}
      <div className="relative border-t border-slate-100 px-3 py-2 md:hidden">
        <form onSubmit={handleSearchSubmit} className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchFocused(true);
            }}
            placeholder="Search appliances, TVs, brands..."
            aria-label="Search products on mobile"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-16 text-base text-slate-900 focus:border-navy-900 focus:bg-white focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="absolute right-1.5 rounded bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white"
          >
            Go
          </button>
        </form>

        {searchFocused && searchQuery.trim().length >= 2 && (
          <div className="absolute left-3 right-3 top-full z-50 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            {searchResults.length > 0 ? (
              <ul className="divide-y divide-slate-100">
                {searchResults.map((product) => (
                  <li key={product.id}>
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setSearchFocused(false)}
                      className="flex items-center gap-3 px-3 py-2.5 active:bg-slate-50"
                    >
                      <MediaRenderer
                        src={product.images[0]}
                        alt={product.name}
                        className="h-10 w-10 shrink-0 rounded bg-slate-50 object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-navy-950">
                          {product.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {product.brand} • {product.categoryName}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-navy-900">
                        {formatINR(product.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-3 text-center text-xs text-slate-500">
                No sample products matched &ldquo;{searchQuery.trim()}&rdquo;.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Secondary Desktop Navigation */}
      <nav
        aria-label="Main categories"
        className="hidden border-t border-slate-100 bg-slate-50/80 lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <ul className="flex items-center gap-1 overflow-x-auto py-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-navy-900 text-white'
                        : 'text-slate-700 hover:bg-slate-200/70 hover:text-navy-950'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer rendered via Portal to avoid header backdrop-blur containing block */}
      {mobileMenuOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[100] flex lg:hidden"
          >
            <div
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-10 flex h-[100dvh] w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded bg-navy-900 font-display text-xs font-bold text-white">
                    MRS
                  </span>
                  <span className="font-display text-sm font-bold text-navy-950">
                    Modern Radio Service
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-1">
                  {NAV_LINKS.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                            isActive
                              ? 'bg-navy-900 text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="h-4 w-4 opacity-50" />
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-2 border-t border-slate-200 pt-4">
                  <Link
                    to="/stores"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2.5 text-sm font-semibold text-navy-950"
                  >
                    <MapPin className="h-4 w-4 text-crimson-600" />
                    Kumbakonam Showrooms
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-navy-950"
                  >
                    <span className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-crimson-600" />
                      Wishlist
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">
                      {wishlistCount}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}

