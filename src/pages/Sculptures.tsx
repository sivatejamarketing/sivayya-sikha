import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import {
  SCULPTURES,
  SCULPTURE_CATEGORIES,
  type SculptureCategory,
} from '../data/sculptures';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SculptureCard from '../components/SculptureCard';

export default function Sculptures() {
  useDocumentTitle(
    'Sculptures Collection | ALA – The Art of Sculpture',
    'Browse curated marble, stone, bronze, traditional, modern, and custom sculptures by ALA.'
  );

  const [activeCategory, setActiveCategory] = useState<'All' | SculptureCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSculptures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCULPTURES.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#171717] text-[#F2EEE5] pt-20 min-h-screen">
      {/* Page Header */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 border-b border-[#B69A70]/20">
        <div className="max-w-[1360px] mx-auto">
          <p className="text-xs tracking-[0.24em] uppercase text-[#B69A70]">
            ALA Catalogue
          </p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-medium text-[#FFFFFF]">
            Sculpture Collection
          </h1>
          <p className="mt-4 text-base text-[#F2EEE5]/75 max-w-2xl leading-relaxed">
            Explore marble, stone, bronze, traditional, modern, and bespoke commission studies.
            Select any work to view museum specifications, dimensions, and private enquiry options.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-8 px-6 lg:px-10 border-b border-[#F2EEE5]/10 bg-[#1B1917]">
        <div className="max-w-[1360px] mx-auto flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Interactive Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter sculptures by category"
              className="flex items-center gap-2 flex-wrap"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'All'}
                onClick={() => setActiveCategory('All')}
                className={`px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === 'All'
                    ? 'bg-[#B69A70] text-[#171717] font-semibold'
                    : 'bg-[#221F1D] text-[#F2EEE5]/80 hover:text-[#FFFFFF] border border-[#F2EEE5]/10'
                }`}
              >
                All Works
              </button>

              {SCULPTURE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === category
                      ? 'bg-[#B69A70] text-[#171717] font-semibold'
                      : 'bg-[#221F1D] text-[#F2EEE5]/80 hover:text-[#FFFFFF] border border-[#F2EEE5]/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#B69A70] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or material..."
                aria-label="Search sculptures"
                className="w-full pl-10 pr-9 py-2.5 bg-[#171717] border border-[#B69A70]/30 text-sm text-[#F2EEE5] placeholder:text-[#F2EEE5]/45 focus:border-[#B69A70] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#F2EEE5]/60 hover:text-[#B69A70] p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#F2EEE5]/60">
            <span className="tabular-nums">
              Showing {filteredSculptures.length} of {SCULPTURES.length} catalogued works
            </span>
            {(activeCategory !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[#B69A70] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Collection Grid */}
      <section className="py-16 lg:py-24 px-6 lg:px-10">
        <div className="max-w-[1360px] mx-auto">
          {filteredSculptures.length === 0 ? (
            <div className="py-20 text-center border border-[#B69A70]/20 bg-[#201E1C] px-6">
              <p className="font-serif text-3xl text-[#FFFFFF]">No Matching Sculptures Found</p>
              <p className="mt-3 text-sm text-[#F2EEE5]/70 max-w-md mx-auto">
                Try adjusting your search term or selecting a different sculpture category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-6 py-3 bg-[#B69A70] text-[#171717] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#CBB38C] transition-colors cursor-pointer"
              >
                Show All Sculptures
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSculptures.map((sculpture) => (
                <SculptureCard key={sculpture.id} sculpture={sculpture} tone="dark" />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
