import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {BranchId, GALLERY_ITEMS, GalleryItem} from '../data/saicusData';
import {ResilientImage} from './ResilientImage';
import {FacilitySection} from './FacilitySection';

type ZoneFilter =
  | 'All'
  | 'Strength Floor'
  | 'Cardio Deck'
  | 'Turf Track'
  | 'Recovery & Coaching';

const ZONE_FILTERS: ZoneFilter[] = [
  'All',
  'Strength Floor',
  'Cardio Deck',
  'Turf Track',
  'Recovery & Coaching',
];

export function GalleryPage() {
  const [branchFilter, setBranchFilter] = useState<'All' | BranchId>('All');
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] = GALLERY_ITEMS.filter((item) => {
    const matchBranch = branchFilter === 'All' || item.branch === branchFilter;
    const matchZone = zoneFilter === 'All' || item.zone === zoneFilter;
    return matchBranch && matchZone;
  });

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto =
    lightboxIndex !== null ? (visibleItems[lightboxIndex] ?? null) : null;

  return (
    <>
      <section className="py-12 sm:py-16" aria-labelledby="gallery-heading">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
                VIP Chowk &amp; Shankar Nagar · Raipur
              </p>
              <h1
                id="gallery-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
              >
                Facility &amp; Equipment Gallery
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3">
                Explore original photos from both our VIP Chowk (7th Floor Currency Tower) and Shankar Nagar (2nd Floor KOAS Celesta) gyms.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2 self-start">
              <div
                role="group"
                aria-label="Filter gallery by branch"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(['All', 'VIP Chowk', 'Shankar Nagar'] as const).map((branch) => {
                  const active = branchFilter === branch;
                  return (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => {
                        setBranchFilter(branch);
                        setLightboxIndex(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-red-600 text-white font-semibold shadow-xs'
                          : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      }`}
                    >
                      {branch === 'All' ? 'All Branches' : branch}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Filter gallery by zone"
                className="flex flex-wrap items-center gap-1.5"
              >
                {ZONE_FILTERS.map((zone) => {
                  const active = zoneFilter === zone;
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => {
                        setZoneFilter(zone);
                        setLightboxIndex(null);
                      }}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                          : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      }`}
                    >
                      {zone}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group text-left bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs hover:bg-zinc-950 hover:border-zinc-950 hover:text-white transition-colors cursor-pointer flex flex-col ${
                  idx === 0 && visibleItems.length >= 4 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="relative h-60 sm:h-72 w-full overflow-hidden">
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/15 to-transparent" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white text-zinc-900 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <Expand className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
                    <span className="text-red-400 font-semibold">
                      {item.zone}
                    </span>
                    <span>{item.dimensions}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-display text-2xl font-bold text-zinc-950 group-hover:text-white transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm text-zinc-600 group-hover:text-zinc-300 mt-1.5 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#DFDFE5] border-t border-zinc-300/70">
        <FacilitySection />
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-zinc-950 aspect-video max-h-[65vh] w-full">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white text-zinc-900 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-red-600 font-semibold">
                  {activePhoto.branch} · {activePhoto.zone} · {activePhoto.dimensions}
                </p>
                <h3 className="font-display text-2xl font-bold text-zinc-950 mt-0.5">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-zinc-600 mt-1">
                  {activePhoto.caption}
                </p>
              </div>
              {visibleItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length,
                      )
                    }
                    aria-label="Previous photo"
                    className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-900 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next photo"
                    className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-900 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
