import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MediaRenderer from './MediaRenderer';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-slate-50 p-4">
        <MediaRenderer
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 items-center justify-between gap-2 border-t border-slate-100 p-2.5 sm:p-3.5">
        <div className="min-w-0">
          <h3 className="truncate font-display text-sm font-semibold text-navy-950 group-hover:text-crimson-600 sm:text-base">
            {category.name}
          </h3>
          <p className="truncate text-xs text-slate-500">{category.tagline}</p>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crimson-600" />
      </div>
    </Link>
  );
}

