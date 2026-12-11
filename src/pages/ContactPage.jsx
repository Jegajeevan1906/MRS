import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, MapPin, ExternalLink, Info } from 'lucide-react';
import { SHOWROOMS, BUSINESS_INFO } from '../data/stores';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();
  const productParam = searchParams.get('product') || '';

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    showroom: SHOWROOMS[0].name,
    subject: productParam ? `Enquiry: ${productParam}` : '',
    message: productParam
      ? `Hello MRS team, I would like to check availability and showroom pricing for ${productParam}.`
      : '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (productParam) {
      setFormData((prev) => ({
        ...prev,
        subject: `Enquiry: ${productParam}`,
        message: `Hello MRS team, I would like to check availability and showroom pricing for ${productParam}.`,
      }));
    }
  }, [productParam]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Frontend enquiry preview recorded (no backend connected).', 'info');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mb-8 border-b border-slate-200 pb-5">
        <h1 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Contact &amp; Product Enquiry
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Get in touch with Modern Radio Service (MRS), Kumbakonam for product availability, showroom visits, or appliance enquiries.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-navy-950">
              Send an Enquiry (Frontend Demo)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              This form demonstrates the enquiry flow and does not transmit data to a live server yet.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-900">
                <p className="font-bold">Enquiry Preview Recorded</p>
                <p className="mt-1">
                  Thank you, <strong>{formData.name || 'Customer'}</strong>. Once backend integration is enabled, this enquiry for <strong>{formData.showroom}</strong> will be routed directly to MRS staff.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Phone or Email *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData({ ...formData, contact: e.target.value })
                      }
                      placeholder="Your phone number or email"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Preferred Showroom
                  </label>
                  <select
                    value={formData.showroom}
                    onChange={(e) =>
                      setFormData({ ...formData, showroom: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-navy-900 focus:outline-none"
                  >
                    {SHOWROOMS.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Product or showroom enquiry"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us which appliance or brand you are looking for..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-900 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  <Send className="h-4 w-4" />
                  Submit Enquiry (Demo)
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Showroom & Verified Links Sidebar */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="font-display text-lg font-bold text-navy-950">
              Showroom Locations
            </h2>
            <div className="mt-4 space-y-4">
              {SHOWROOMS.map((store) => (
                <div
                  key={store.id}
                  className="rounded-xl border border-slate-200 bg-white p-4"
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

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 p-3.5 text-xs text-sky-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
              <p>{BUSINESS_INFO.contactNote}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={BUSINESS_INFO.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
              >
                Official Website
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={BUSINESS_INFO.justdialListing}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-950 hover:bg-slate-100"
              >
                Justdial Listing
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

