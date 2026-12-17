import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

type FaqCategory = 'All' | 'Training' | 'Amenities' | 'Branch Logistics';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
  detailNote: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'personal-training',
    category: 'Training',
    question: 'Do you offer personal training?',
    answer:
      'Yes. Certified 1-on-1 personal coaching is available on the 7th floor throughout our 5:30 AM – 11:00 PM schedule. Our 1-on-1 Personal Coaching plan includes 16 private sessions per month, bar-path and biomechanics form checks, monthly InBody composition assessments, and tailored nutrition protocols.',
    detailNote: 'Available across Strength, Hypertrophy & Fat-Loss tracks',
  },
  {
    id: 'locker-rooms',
    category: 'Amenities',
    question: 'Are there locker rooms?',
    answer:
      'Yes. The Mobility & Locker Recovery Suite on Floor 7 features dedicated men’s and women’s changing rooms equipped with digital smart-lockers, vanity mirrors, and sanitized rainfall shower stalls so you can train comfortably before work or late in the evening.',
    detailNote: 'Digital smart-lockers & private shower suites included',
  },
  {
    id: 'towels',
    category: 'Amenities',
    question: 'Do you provide towels?',
    answer:
      'Yes. Clean cotton workout towels and sanitized post-shower bath towels are available at the 7th-floor reception desk for members and trial pass visitors, alongside dedicated surface-sanitizing wipe stations across the barbell racks and cardio deck.',
    detailNote: 'Fresh workout & shower towels issued at Floor 7 reception',
  },
  {
    id: 'hours-vip-chowk',
    category: 'Branch Logistics',
    question: 'What are the opening hours at VIP Chowk and Shankar Nagar?',
    answer:
      'VIP Chowk (7th Floor, Lalganga Currency Tower) operates Mon–Sat 5:30 AM – 11:00 PM and Sunday 7:00 AM – 11:00 PM. Shankar Nagar (2nd Floor, KOAS Celesta) opens Mon–Sat 5:00 AM – 11:00 PM and Sunday 8:00 AM – 2:00 PM.',
    detailNote: 'Both Raipur branches open from early morning until 11:00 PM Mon–Sat',
  },
  {
    id: 'parking-access',
    category: 'Branch Logistics',
    question: 'Is parking available at Currency Tower & KOAS Celesta?',
    answer:
      'Yes. Two-wheeler and four-wheeler parking is available at Lalganga Currency Tower opposite Babylon Tower (VIP Chowk) as well as dedicated on-site parking at KOAS Celesta near Arogya Hospital (Shankar Nagar).',
    detailNote: 'On-site parking at both Currency Tower & KOAS Celesta',
  },
  {
    id: 'classes-amenities',
    category: 'Training',
    question: 'What group studios and wellness amenities do the branches offer?',
    answer:
      'Founded in 2017 as Saicus House of Wellness, the ~20,000 sq. ft. VIP Chowk flagship features imported strength equipment, a posing room, smart-lockers, and 20m turf, while the ~12,000 sq. ft. Shankar Nagar club features Pilates, Yoga, Zumba & Bollywood dance studios, Spinning, oxygen-cooled ventilation, nutrition counseling, and a juice/protein cafe-bar.',
    detailNote: 'Strength, CrossFit, Yoga, Pilates, Zumba, Spinning & Juice Bar',
  },
  {
    id: 'branch-contacts',
    category: 'Branch Logistics',
    question: 'How can I call or contact VIP Chowk or Shankar Nagar reception?',
    answer:
      'For VIP Chowk (Currency Tower), call or WhatsApp +91 70002 74845. For Shankar Nagar (KOAS Celesta), call +91 98260 32901, +91 70003 13680, or +91 96172 41561. You can also visit saicusfitness.com.',
    detailNote: 'Direct front-desk lines for both Raipur branches',
  },
  {
    id: 'trial-visit',
    category: 'Training',
    question: 'Can I take a trial workout before choosing a membership?',
    answer:
      'Yes. You can generate a complimentary 1-day trial pass on the Location page for either VIP Chowk or Shankar Nagar to tour the strength floor, cardio deck, or group studios before picking a plan.',
    detailNote: 'Available for both VIP Chowk & Shankar Nagar branches',
  },
];

const CATEGORIES: FaqCategory[] = [
  'All',
  'Training',
  'Amenities',
  'Branch Logistics',
];

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openIds, setOpenIds] = useState<string[]>([
    'personal-training',
    'locker-rooms',
    'towels',
  ]);

  const visibleItems =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section className="py-12 sm:py-16" aria-labelledby="faq-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              Frequently Asked Questions
            </p>
            <h1
              id="faq-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              Quick Answers Before Your First 7th-Floor Session
            </h1>
          </div>

          <div
            role="group"
            aria-label="Filter FAQ by topic"
            className="flex flex-wrap items-center gap-1.5 self-start"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          {visibleItems.map((item, idx) => {
            const isOpen = openIds.includes(item.id);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border shadow-xs overflow-hidden transition-colors ${
                  isOpen
                    ? 'border-red-200 bg-zinc-50/70'
                    : 'border-zinc-200 bg-white'
                }`}
              >
                <h2>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-6 hover:bg-zinc-50 transition-colors duration-150 cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                      <span
                        className={`font-display text-2xl font-bold tabular-nums shrink-0 ${
                          isOpen ? 'text-red-600' : 'text-zinc-300'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-2xl sm:text-3xl font-bold text-zinc-950">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-150 text-red-600 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h2>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-6 sm:pl-16 max-w-3xl space-y-2.5"
                  >
                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {item.answer}
                    </p>
                    <p className="text-xs font-mono font-semibold text-red-600">
                      {item.category} · {item.detailNote}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
