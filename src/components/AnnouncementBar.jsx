import { Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function AnnouncementBar() {
  const { settings } = useStore();
  if (settings.showAnnouncementBar === false) return null;

  return (
    <div className="bg-navy-950 px-4 py-2 text-xs text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-crimson-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            <Tag className="h-3 w-3" />
            Demo
          </span>
          <p className="font-medium">{settings.announcementText}</p>
        </div>
        <div className="hidden items-center gap-4 text-slate-300 sm:flex">
          <Link to="/stores" className="hover:text-white">
            2 Kumbakonam Showrooms
          </Link>
          <span aria-hidden="true">•</span>
          <Link to="/offers" className="font-semibold text-amber-300 hover:text-amber-200">
            View Sample Offers
          </Link>
        </div>
      </div>
    </div>
  );
}

