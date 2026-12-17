import {useState} from 'react';
import {Check} from 'lucide-react';
import {FACILITY_ZONES, FacilityZone} from '../data/saicusData';
import {ResilientImage} from './ResilientImage';

export function FacilitySection() {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    FACILITY_ZONES[0].id,
  );

  const activeIndex = Math.max(
    0,
    FACILITY_ZONES.findIndex((z) => z.id === selectedZoneId),
  );
  const activeZone: FacilityZone = FACILITY_ZONES[activeIndex] ?? FACILITY_ZONES[0];

  return (
    <section className="py-12 sm:py-16" aria-labelledby="facility-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              Floor 7 Architecture
            </p>
            <h2
              id="facility-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              Four Purpose-Built Training Zones
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
            9,800 sq ft across the 7th floor of Lalganga Currency Tower with
            acoustic rubber, skyline light, and climate control until 11:00 PM.
          </p>
        </div>

        {/* Interactive Zone Selector Tabs */}
        <div
          role="tablist"
          aria-label="Facility training zones"
          className="flex flex-wrap items-center gap-1.5 mb-8"
        >
          {FACILITY_ZONES.map((zone) => {
            const isSelected = zone.id === activeZone.id;
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedZoneId(zone.id)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                    : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {zone.index}. {zone.title}
              </button>
            );
          })}
        </div>

        {/* Active Zone Feature Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch mb-10 bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px]">
            <ResilientImage
              src={activeZone.image}
              alt={activeZone.alt}
              fallbackTitle={activeZone.title}
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/15 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white tabular-nums">
              <span>{activeZone.areaSqFt}</span>
              <span aria-hidden="true">·</span>
              <span>Capacity: {activeZone.capacity}</span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-2">
                <span className="font-semibold text-red-600">
                  Zone {activeZone.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeZone.subtitle}</span>
              </div>
              <h3 className="font-display text-3xl font-bold text-zinc-950 text-balance">
                {activeZone.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3">
                {activeZone.description}
              </p>
            </div>

            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
              <p className="text-xs font-mono text-zinc-500 mb-3">
                Installed Floor Specifications
              </p>
              <ul className="space-y-2.5">
                {activeZone.equipment.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-800"
                  >
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5 text-red-600"
                      strokeWidth={2.25}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Asymmetric 4-Zone Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FACILITY_ZONES.map((zone, idx) => {
            const isSelected = zone.id === activeZone.id;
            const spanClass =
              idx === 0 || idx === 3 ? 'md:col-span-2' : 'md:col-span-1';
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setSelectedZoneId(zone.id)}
                className={`${spanClass} group text-left rounded-2xl overflow-hidden transition-colors duration-150 cursor-pointer flex flex-col ${
                  isSelected
                    ? 'bg-zinc-950 text-white shadow-md'
                    : 'bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-950 shadow-xs'
                }`}
              >
                <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                  <ResilientImage
                    src={zone.image}
                    alt={zone.alt}
                    fallbackTitle={zone.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white tabular-nums">
                    <span>Zone {zone.index}</span>
                    <span>{zone.areaSqFt}</span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h4
                      className={`font-display text-2xl font-bold transition-colors ${
                        isSelected
                          ? 'text-white'
                          : 'text-zinc-950 group-hover:text-red-600'
                      }`}
                    >
                      {zone.title}
                    </h4>
                    <p
                      className={`text-xs font-mono mt-1 ${
                        isSelected ? 'text-zinc-300' : 'text-zinc-500'
                      }`}
                    >
                      {zone.subtitle} · {zone.capacity}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
