import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  PROJECT_TYPES,
  buildWhatsAppUrl,
} from '../data/business';

interface ConsultationSectionProps {
  selectedProjectType: string;
  onProjectTypeChange: (value: string) => void;
}

export default function ConsultationSection({
  selectedProjectType,
  onProjectTypeChange,
}: ConsultationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    // Reset confirmation if user edits inquiry details
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, phone, selectedProjectType, notes]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError('');
    const waUrl = buildWhatsAppUrl({
      name: trimmedName,
      phone: phone.trim(),
      projectType: selectedProjectType,
      notes,
    });
    setSubmittedUrl(waUrl);

    // Open WhatsApp cleanly via anchor click (no window.open popup blocking)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#241f1a] bg-[#12100e] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Verified Location & Direct Contact Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#c8a977]">
              Book Free Consultation
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f2ece2] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Speak directly with {BUSINESS_INFO.name}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a99e8f] sm:text-[15px]">
              Share your construction or interior requirements and continue straight on
              WhatsApp, or reach the office in Villivakkam by phone.
            </p>

            <div className="mt-8 space-y-6 rounded-lg border border-[#2c2620] bg-[#161412] p-6 sm:p-7">
              <div>
                <p className="font-display text-lg font-semibold text-[#f2ece2]">
                  {BUSINESS_INFO.name}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#a99e8f]">
                  <span>{BUSINESS_INFO.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#ede6da]">
                    <Star className="h-3.5 w-3.5 fill-[#c8a977] text-[#c8a977]" />
                    <span className="tabular-nums font-medium">{BUSINESS_INFO.rating}</span>
                    <span className="text-[#9e9384] tabular-nums">
                      ({BUSINESS_INFO.reviewLabel})
                    </span>
                  </span>
                </div>
              </div>

              <div className="space-y-4 border-t border-[#26211c] pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8a977]" />
                  <div>
                    <p className="leading-relaxed text-[#ede6da]">{BUSINESS_INFO.address}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs">
                      <a
                        href={BUSINESS_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#dfc395] transition-colors hover:text-[#f8f3ea]"
                      >
                        <span>Directions</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#a99e8f] transition-colors hover:text-[#f2ece2]"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="h-3 w-3 text-[#4db6ac]" />
                            <span>Address copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#c8a977]" />
                  <a
                    href={BUSINESS_INFO.phoneTel}
                    className="tabular-nums font-medium text-[#ede6da] transition-colors hover:text-[#dfc395]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#c8a977]" />
                  <span className="text-[#d8cfc2]">{BUSINESS_INFO.hours}</span>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#3c342b] bg-[#1c1916] px-5 py-3 text-sm font-semibold text-[#f2ece2] transition-colors hover:border-[#c8a977] hover:text-[#dfc395]"
                >
                  <Phone className="h-4 w-4 text-[#c8a977]" />
                  <span className="tabular-nums">Call Now · {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* WhatsApp Lead Capture Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#2c2620] bg-[#161412] p-6 sm:p-8 lg:p-10"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#26211c] pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#f2ece2]">
                    Request a consultation on WhatsApp
                  </h3>
                  <p className="mt-1 text-xs text-[#9e9384]">
                    Pre-fills your inquiry message to{' '}
                    <span className="tabular-nums text-[#d8cfc2]">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </p>
                </div>
                <MessageCircle className="h-6 w-6 shrink-0 text-[#2e9f99]" />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-xs font-medium text-[#d8cfc2]"
                  >
                    Your name
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-md border border-[#322b24] bg-[#0f0e0d] px-4 py-3 text-sm text-[#f2ece2] placeholder-[#6e655a] transition-colors focus:border-[#c8a977] focus:outline-none focus:ring-1 focus:ring-[#c8a977]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-phone"
                    className="block text-xs font-medium text-[#d8cfc2]"
                  >
                    Phone number
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98400 00000"
                    className="mt-2 w-full rounded-md border border-[#322b24] bg-[#0f0e0d] px-4 py-3 text-sm tabular-nums text-[#f2ece2] placeholder-[#6e655a] transition-colors focus:border-[#c8a977] focus:outline-none focus:ring-1 focus:ring-[#c8a977]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="lead-project-type"
                  className="block text-xs font-medium text-[#d8cfc2]"
                >
                  Project type
                </label>
                <select
                  id="lead-project-type"
                  value={selectedProjectType}
                  onChange={(e) => onProjectTypeChange(e.target.value)}
                  className="mt-2 w-full rounded-md border border-[#322b24] bg-[#0f0e0d] px-4 py-3 text-sm text-[#f2ece2] transition-colors focus:border-[#c8a977] focus:outline-none focus:ring-1 focus:ring-[#c8a977]"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#151311] text-[#f2ece2]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="lead-notes"
                  className="block text-xs font-medium text-[#d8cfc2]"
                >
                  Site location or brief requirements (optional)
                </label>
                <textarea
                  id="lead-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share plot size, apartment configuration, or preferred finish ideas"
                  className="mt-2 w-full resize-none rounded-md border border-[#322b24] bg-[#0f0e0d] px-4 py-3 text-sm text-[#f2ece2] placeholder-[#6e655a] transition-colors focus:border-[#c8a977] focus:outline-none focus:ring-1 focus:ring-[#c8a977]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-md border border-red-500/40 bg-red-950/35 px-4 py-2.5 text-xs font-medium text-red-200"
                >
                  {error}
                </p>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="brass-glow-cta inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#c8a977] px-6 py-3.5 text-sm font-semibold text-[#12100d] transition-colors hover:bg-[#dfc395] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Inquiry on WhatsApp</span>
                </button>
                <span className="text-xs text-[#8f8476]">
                  No sign-up needed · Opens WhatsApp directly
                </span>
              </div>

              {submittedUrl && (
                <div className="mt-6 rounded-md border border-[#2e7d82]/50 bg-[#122425]/45 p-4">
                  <p className="text-sm font-medium text-[#ede6da]">
                    Your inquiry is ready to send on WhatsApp.
                  </p>
                  <p className="mt-1 text-xs text-[#b5c9ca]">
                    If WhatsApp did not open automatically, click the button below.
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#2e7d82] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#38949a]"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
