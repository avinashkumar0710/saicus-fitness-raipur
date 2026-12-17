import {PageId} from '../components/Header';

interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<PageId, PageSeoEntry> = {
  home: {
    title: 'Saicus Fitness · VIP Chowk & Shankar Nagar, Raipur',
    description:
      'Saicus Fitness Raipur — 7th Floor Lalganga Currency Tower (VIP Chowk) & 2nd Floor KOAS Celesta (Shankar Nagar). Calibrated racks, group studios, sprint turf, and free 1-day trial pass.',
  },
  programs: {
    title: 'Daily Coached Programs & Class Schedule · Saicus Fitness Raipur',
    description:
      'Explore daily coached strength, 20m sprint turf conditioning, and mobility blocks at Saicus Fitness VIP Chowk & Shankar Nagar until 10:30 PM.',
  },
  plans: {
    title: 'Gym Membership Plans & INR Pricing · Saicus Fitness Raipur',
    description:
      'Compare monthly, quarterly, and annual gym memberships from ₹2,800/mo at Saicus Fitness Raipur, including Open Floor Access, Coaching Plus, and 1-on-1 personal training.',
  },
  trainers: {
    title: 'Certified Strength & Conditioning Coaches · Saicus Fitness Raipur',
    description:
      'Meet CSCS, ACE, NASM, and FRC certified strength, hypertrophy, turf conditioning, and mobility coaches at Saicus Fitness Raipur.',
  },
  progress: {
    title: 'Strength & Weight Progress Tracker · Saicus Fitness Raipur',
    description:
      'Track Squat, Bench Press, Deadlift totals, waist size, and body weight progress with shareable milestone cards at Saicus Fitness.',
  },
  challenges: {
    title: 'Monthly Gym Challenges & Benchmarks · Saicus Fitness Raipur',
    description:
      'Join 20 Sessions in 30 Days, 2,000m Prowler Sled Club, Barbell PR Streaks, and Concept2 row engine challenges at Saicus Fitness Raipur.',
  },
  timings: {
    title: 'Gym Opening Hours & Floor Rush Windows · VIP Chowk & Shankar Nagar',
    description:
      'Check daily opening hours and light, moderate, and peak rush windows for VIP Chowk (5:30 AM – 11 PM) and Shankar Nagar (5:00 AM – 11 PM).',
  },
  reviews: {
    title: 'Member Reviews (4.9★ & 4.4★) · Saicus Fitness Raipur',
    description:
      'Read verified member reviews across Saicus Fitness VIP Chowk (4.9★ across 385 reviews) and Shankar Nagar (4.4★ across 322 reviews) in Raipur.',
  },
  gallery: {
    title: 'Gym Photo Gallery · VIP Chowk & Shankar Nagar Branches',
    description:
      'Tour all 15 photos of calibrated racks, arched-window treadmills, Concept2 ergometers, Schwinn spin studio, and group stages in Raipur.',
  },
  bmi: {
    title: 'BMI & Healthy Weight Baseline Calculator · Saicus Fitness Raipur',
    description:
      'Calculate metric or imperial Body Mass Index (BMI) and healthy target weight range with our interactive tool at Saicus Fitness.',
  },
  faq: {
    title: 'Frequently Asked Questions · Saicus Fitness Raipur',
    description:
      'Answers on personal coaching, smart-locker rooms, shower towels, parking at Currency Tower VIP Chowk, daily hours, and free 1-day trial passes.',
  },
  location: {
    title: 'Branch Locations, Map & Free 1-Day Trial Pass · Saicus Fitness Raipur',
    description:
      'Find directions and book a complimentary 1-day gym trial pass for Currency Tower (VIP Chowk) or KOAS Celesta (Shankar Nagar), Raipur.',
  },
};

function setMetaContent(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

/** Syncs document title, social/meta description tags, and canonical URL for the active SPA page. */
export function applyPageSeo(page: PageId) {
  if (typeof document === 'undefined') return;
  const entry = PAGE_SEO[page] ?? PAGE_SEO.home;
  document.title = entry.title;

  setMetaContent('name', 'description', entry.description);
  setMetaContent('property', 'og:title', entry.title);
  setMetaContent('property', 'og:description', entry.description);
  setMetaContent('name', 'twitter:title', entry.title);
  setMetaContent('name', 'twitter:description', entry.description);

  const canonicalHref =
    page === 'home'
      ? `${window.location.origin}/`
      : `${window.location.origin}/#${page}`;
  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);
}
