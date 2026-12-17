import {useEffect, useState, FormEvent} from 'react';
import {Check, HelpCircle, Send, X} from 'lucide-react';
import {BRANCH_INFO} from '../data/saicusData';
import {PageId} from './Header';

interface FloatingQuickActionsProps {
  onNavigate: (page: PageId) => void;
  isHomePage?: boolean;
}

type HelpTopic =
  | 'Membership & Pricing'
  | 'Free 1-Day Trial'
  | 'Personal Training'
  | 'Timings & Parking';

const HELP_TOPICS: HelpTopic[] = [
  'Membership & Pricing',
  'Free 1-Day Trial',
  'Personal Training',
  'Timings & Parking',
];

export function FloatingQuickActions({
  onNavigate,
  isHomePage = false,
}: FloatingQuickActionsProps) {
  const [helpOpen, setHelpOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<HelpTopic>('Membership & Pricing');
  const [question, setQuestion] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isHomePage) return;

    let intervalId: number | undefined;
    const initialTimeoutId = window.setTimeout(() => {
      setHelpOpen(true);
      intervalId = window.setInterval(() => {
        setHelpOpen(true);
      }, 15000);
    }, 8000);

    return () => {
      window.clearTimeout(initialTimeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!helpOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHelpOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [helpOpen]);

  const defaultWhatsAppMessage = `Hello ${BRANCH_INFO.name} (${BRANCH_INFO.branch}), I have a question regarding memberships and Floor 7 sessions.`;

  const helpWhatsAppMessage = `Hello ${BRANCH_INFO.name} (${BRANCH_INFO.branch}),\nName: ${name.trim() || 'Visitor'}\nPhone: ${phone.trim() || 'Not provided'}\nTopic: ${topic}\nQuestion: ${question.trim()}`;

  const handleHelpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (question.trim().length < 6) {
      setError('Please enter a short question for Saicy.');
      return;
    }
    setError('');
    const ticket = `HLP-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ticket);
  };

  const resetHelpForm = () => {
    setSubmittedRef(null);
    setQuestion('');
    setError('');
  };

  return (
    <>
      {/* Saicy Panel */}
      {helpOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="ask-help-heading"
          className="fixed bottom-36 right-4 sm:bottom-36 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm bg-white border border-zinc-300 rounded-2xl overflow-hidden text-zinc-950"
        >
          <div className="px-4 py-3 bg-zinc-950 text-white flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono text-red-400 font-semibold">
                Saicus Fitness · VIP Chowk &amp; Shankar Nagar
              </p>
              <h2
                id="ask-help-heading"
                className="font-display text-xl font-bold leading-tight"
              >
                Saicy · Help Desk
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              aria-label="Close Saicy help desk"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-red-600 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4">
            {submittedRef ? (
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950">
                    <Check className="w-4 h-4 text-red-600" />
                    <span>Help Request Logged ({submittedRef})</span>
                  </p>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    Saicy &amp; our Raipur desk team will reach out to{' '}
                    <span className="font-mono font-semibold">{phone}</span>{' '}
                    about <span className="font-medium">{topic}</span>.
                  </p>
                </div>

                <a
                  href={`https://wa.me/${BRANCH_INFO.whatsappNumber}?text=${encodeURIComponent(helpWhatsAppMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors"
                >
                  <span>Send This Question on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={resetHelpForm}
                  className="w-full px-4 py-2 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-800 hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Ask Another Question
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleHelpSubmit}
                noValidate
                className="space-y-3"
              >
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="help-name"
                      className="block text-[11px] font-medium text-zinc-700 mb-1"
                    >
                      Name
                    </label>
                    <input
                      id="help-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-2.5 py-2 rounded-lg text-xs bg-zinc-100 text-zinc-950 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="help-phone"
                      className="block text-[11px] font-medium text-zinc-700 mb-1"
                    >
                      Mobile
                    </label>
                    <input
                      id="help-phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                      className="w-full px-2.5 py-2 rounded-lg text-xs bg-zinc-100 text-zinc-950 tabular-nums focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="help-topic"
                    className="block text-[11px] font-medium text-zinc-700 mb-1"
                  >
                    Topic
                  </label>
                  <select
                    id="help-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as HelpTopic)}
                    className="w-full px-2.5 py-2 rounded-lg text-xs bg-zinc-100 text-zinc-950 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                  >
                    {HELP_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="help-question"
                    className="block text-[11px] font-medium text-zinc-700 mb-1"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="help-question"
                    rows={2}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask about plans, lockers, personal coaching, or timings..."
                    className="w-full px-2.5 py-2 rounded-lg text-xs bg-zinc-100 text-zinc-950 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Help Request</span>
                </button>

                <div className="pt-1 flex items-center justify-between text-[11px] text-zinc-600">
                  <button
                    type="button"
                    onClick={() => {
                      setHelpOpen(false);
                      onNavigate('faq');
                    }}
                    className="font-medium hover:text-red-600 underline cursor-pointer"
                  >
                    Browse FAQ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHelpOpen(false);
                      onNavigate('location');
                    }}
                    className="font-medium hover:text-red-600 underline cursor-pointer"
                  >
                    Book Free Trial
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Bottom-Right Floating Action Stack */}
      <div
        aria-label="Quick contact and help actions"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2.5 items-end"
      >
        {/* Saicy Float Icon */}
        <button
          type="button"
          onClick={() => setHelpOpen((prev) => !prev)}
          aria-expanded={helpOpen}
          aria-label="Saicy"
          title="Saicy"
          className={`group flex items-center h-12 rounded-xl transition-colors duration-150 border cursor-pointer ${
            helpOpen
              ? 'bg-red-600 text-white border-red-700'
              : 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800'
          }`}
        >
          <span className="w-12 h-12 inline-flex items-center justify-center shrink-0">
            {helpOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <HelpCircle className="w-5 h-5 text-red-400 transition-colors" />
            )}
          </span>
          <span className="hidden sm:inline-block pr-3.5 text-xs font-semibold whitespace-nowrap">
            Saicy
          </span>
        </button>

        {/* WhatsApp Float Icon */}
        <a
          href={`https://wa.me/${BRANCH_INFO.whatsappNumber}?text=${encodeURIComponent(defaultWhatsAppMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Saicus Fitness"
          title="WhatsApp"
          className="group flex items-center h-12 rounded-xl bg-red-600 text-white border border-red-700 hover:bg-red-700 transition-colors duration-150"
        >
          <span className="w-12 h-12 inline-flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-5 h-5 fill-current"
            >
              <path d="M12.03 2C6.51 2 2.04 6.46 2.04 11.98c0 1.76.46 3.48 1.33 4.99L2 22l5.16-1.35a9.95 9.95 0 0 0 4.87 1.26h.01c5.51 0 9.98-4.46 9.98-9.98C22.02 6.46 17.55 2 12.03 2Zm5.81 14.17c-.25.7-1.44 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.05.91 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.35.07.12.07.72-.18 1.42Z" />
            </svg>
          </span>
          <span className="hidden sm:inline-block pr-3.5 text-xs font-semibold whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </div>
    </>
  );
}
