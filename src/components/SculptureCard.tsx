import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { SculptureItem } from '../data/sculptures';
import ArtworkImage from './ArtworkImage';

interface SculptureCardProps {
  sculpture: SculptureItem;
  tone?: 'dark' | 'light';
}

export default function SculptureCard({ sculpture, tone = 'dark' }: SculptureCardProps) {
  const isDark = tone === 'dark';

  return (
    <article
      className={`group flex flex-col h-full border transition-colors duration-300 ${
        isDark
          ? 'bg-[#201E1C] border-[#B69A70]/20 hover:border-[#B69A70]/60'
          : 'bg-[#FFFFFF] border-[#654B3B]/15 hover:border-[#B69A70]'
      }`}
    >
      <Link
        to={`/sculptures/${sculpture.id}`}
        className="block aspect-[3/4] w-full overflow-hidden bg-[#171717]"
        aria-label={`View details for ${sculpture.title}`}
      >
        <ArtworkImage
          src={sculpture.image}
          alt={`${sculpture.title} — ${sculpture.material}`}
          fallbackTitle={sculpture.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-col flex-1 p-6">
        <div
          className={`flex items-center gap-2 text-xs tracking-[0.12em] ${
            isDark ? 'text-[#B69A70]' : 'text-[#654B3B]'
          }`}
        >
          <span>{sculpture.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{sculpture.accessionNumber}</span>
        </div>

        <h3
          className={`mt-2.5 font-serif text-2xl font-medium leading-snug ${
            isDark ? 'text-[#FFFFFF]' : 'text-[#171717]'
          }`}
        >
          <Link
            to={`/sculptures/${sculpture.id}`}
            className="hover:text-[#B69A70] transition-colors"
          >
            {sculpture.title}
          </Link>
        </h3>

        <p
          className={`mt-2.5 text-sm leading-relaxed flex-1 ${
            isDark ? 'text-[#F2EEE5]/75' : 'text-[#171717]/75'
          }`}
        >
          {sculpture.shortDescription}
        </p>

        <div
          className={`mt-6 pt-4 border-t flex items-center justify-between gap-4 ${
            isDark ? 'border-[#F2EEE5]/10' : 'border-[#654B3B]/15'
          }`}
        >
          <span
            className={`text-xs truncate ${
              isDark ? 'text-[#F2EEE5]/55' : 'text-[#654B3B]/80'
            }`}
          >
            {sculpture.dimensions}
          </span>

          <Link
            to={`/sculptures/${sculpture.id}`}
            className={`inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-medium whitespace-nowrap shrink-0 transition-colors ${
              isDark
                ? 'text-[#B69A70] hover:text-[#FFFFFF]'
                : 'text-[#654B3B] hover:text-[#171717]'
            }`}
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
