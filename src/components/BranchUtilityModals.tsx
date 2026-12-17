import {useEffect, useState, FormEvent} from 'react';
import {Check, Copy, ExternalLink, Smartphone, Share2, X} from 'lucide-react';
import {BRANCH_INFO, BRANCH_LOCATIONS} from '../data/saicusData';

interface ModalProps {
  activeModal: 'phone' | 'share' | null;
  onClose: () => void;
}

export function BranchUtilityModals({activeModal, onClose}: ModalProps) {
  const [phoneInput, setPhoneInput] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [phoneSentTo, setPhoneSentTo] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleSendToPhone = (e: FormEvent) => {
    e.preventDefault();
    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      setPhoneError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setPhoneError('');
    setPhoneSentTo(phoneInput.trim());
  };

  const smsPayload = `${BRANCH_INFO.name} (Raipur Branches)\n1) ${BRANCH_LOCATIONS[0].name}: ${BRANCH_LOCATIONS[0].address} (${BRANCH_LOCATIONS[0].phoneNumbers[0]})\n2) ${BRANCH_LOCATIONS[1].name}: ${BRANCH_LOCATIONS[1].address} (${BRANCH_LOCATIONS[1].phoneNumbers[0]})\nDirections: ${BRANCH_INFO.mapsUrl}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="branch-utility-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-zinc-300 rounded-2xl overflow-hidden text-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 bg-red-600" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 pb-2">
            <div>
              <p className="text-xs font-mono text-red-600 font-semibold">
                {BRANCH_INFO.brandTitle} · Est. {BRANCH_INFO.established}
              </p>
              <h2
                id="branch-utility-modal-title"
                className="font-display text-2xl font-bold text-zinc-950 mt-0.5"
              >
                {activeModal === 'phone'
                  ? 'Send Branch Card to Phone'
                  : 'Share Saicus Fitness Raipur Branches'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 hover:bg-zinc-900 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {activeModal === 'phone' ? (
            <div className="mt-4 space-y-5">
              <p className="text-sm text-zinc-600 leading-relaxed">
                Receive both VIP Chowk (Currency Tower) &amp; Shankar Nagar
                (KOAS Celesta) addresses, phone lines, and Plus Code{' '}
                <span className="font-mono text-red-600 font-semibold">
                  {BRANCH_INFO.plusCode}
                </span>{' '}
                directly on your mobile.
              </p>

              {phoneSentTo ? (
                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2">
                  <div className="flex items-center gap-2 text-zinc-950 text-sm font-semibold">
                    <Check className="w-4 h-4 text-red-600" />
                    <span>Directions prepared for {phoneSentTo}</span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    You can also open the exact location directly on WhatsApp below.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <a
                      href={`https://wa.me/${phoneSentTo.replace(/\D/g, '').length === 10 ? '91' + phoneSentTo.replace(/\D/g, '') : phoneSentTo.replace(/\D/g, '')}?text=${encodeURIComponent(smsPayload)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors"
                    >
                      <span>Open in WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setPhoneSentTo(null);
                        setPhoneInput('');
                      }}
                      className="px-3 py-2 rounded-lg text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 cursor-pointer"
                    >
                      Change Number
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSendToPhone} className="space-y-3" noValidate>
                  <div>
                    <label
                      htmlFor="send-phone-input"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Mobile Number (WhatsApp / SMS)
                    </label>
                    <input
                      id="send-phone-input"
                      type="tel"
                      inputMode="tel"
                      placeholder="+91 98261 00000"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none tabular-nums"
                    />
                    {phoneError && (
                      <p className="text-xs text-red-600 mt-1.5" role="alert">
                        {phoneError}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Send Location Card</span>
                  </button>
                </form>
              )}

              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="text-xs text-zinc-500">
                  Prefer quick clipboard?
                </span>
                <button
                  type="button"
                  onClick={() => copyText('sms', smsPayload)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  {copiedKey === 'sms' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-red-600" />
                      <span>Copied Details</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-red-600" />
                      <span>Copy SMS Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="space-y-2.5">
                {BRANCH_LOCATIONS.map((b) => (
                  <div
                    key={b.id}
                    className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1"
                  >
                    <p className="text-xs font-semibold text-zinc-950">
                      {b.name} ·{' '}
                      <span className="font-mono text-red-600">
                        {b.phoneNumbers[0]}
                      </span>
                    </p>
                    <p className="text-xs text-zinc-600">{b.address}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'address',
                      BRANCH_LOCATIONS.map(
                        (b) => `${b.name}: ${b.address} (${b.phoneNumbers[0]})`,
                      ).join('\n'),
                    )
                  }
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm bg-zinc-50 border border-zinc-200 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <span className="text-zinc-800">
                    Copy Both Branch Addresses &amp; Phones
                  </span>
                  {copiedKey === 'address' ? (
                    <span className="inline-flex items-center gap-1 text-xs text-red-600 font-medium">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-4 h-4 text-red-600" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyText('pluscode', BRANCH_INFO.plusCode)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm bg-zinc-50 border border-zinc-200 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <span className="text-zinc-800">
                    Copy Plus Code (
                    <span className="font-mono text-red-600">6MQH+8J</span>)
                  </span>
                  {copiedKey === 'pluscode' ? (
                    <span className="inline-flex items-center gap-1 text-xs text-red-600 font-medium">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-4 h-4 text-red-600" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyText('url', window.location.href)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm bg-zinc-50 border border-zinc-200 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <span className="text-zinc-800 inline-flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-red-600" />
                    <span>Copy Branch Page Link</span>
                  </span>
                  {copiedKey === 'url' ? (
                    <span className="inline-flex items-center gap-1 text-xs text-red-600 font-medium">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-4 h-4 text-red-600" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
