import { useEffect, useState } from 'react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ANKITA_EMAIL = 'ankiyad4567@gmail.com';

const SERVICE_OPTIONS = [
  'BI Dashboards',
  'Automated Reporting',
  'Data Storytelling',
  'KPI Architecture',
  'Data Auditing',
];

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState('BI Dashboards');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ANKITA_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-xl rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
              Ankita · Reporting Analyst
            </p>
            <h2
              id="contact-modal-title"
              className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white"
            >
              Let&rsquo;s Work Together
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact dialog"
            className="cursor-pointer rounded-full border border-[#D7E2EA]/25 p-2.5 text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D7E2EA]/30 bg-white/5">
              <Check className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold uppercase text-white">
                Inquiry Prepared
              </h3>
              <p className="text-sm text-[#D7E2EA]/75 max-w-md mx-auto leading-relaxed">
                Thanks, {name}. Your {selectedService.toLowerCase()} inquiry for Ankita
                is ready. You can also reach out directly at{' '}
                <a
                  href={`mailto:${ANKITA_EMAIL}`}
                  className="text-white underline underline-offset-4"
                >
                  {ANKITA_EMAIL}
                </a>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="cursor-pointer rounded-full border border-[#D7E2EA] px-8 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
            >
              Back to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2">
                Scope
              </span>
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => (
                  <button
                    key={service}
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs uppercase tracking-wider transition-colors duration-200 border ${
                      selectedService === service
                        ? 'bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA] font-semibold'
                        : 'bg-transparent text-[#D7E2EA]/80 border-[#D7E2EA]/25 hover:border-[#D7E2EA]/60'
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5">
                Reporting Brief
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your data sources, reporting cadence, or dashboard goals..."
                className="w-full rounded-xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none resize-none"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cursor-pointer inline-flex items-center gap-2 text-xs tracking-wider text-[#D7E2EA]/80 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied {ANKITA_EMAIL}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {ANKITA_EMAIL}
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${ANKITA_EMAIL}`}
                  aria-label={`Email Ankita at ${ANKITA_EMAIL}`}
                  className="inline-flex items-center text-[#D7E2EA]/70 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <button
                type="submit"
                className="contact-btn cursor-pointer inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02]"
              >
                <Send className="w-4 h-4" />
                Send Brief
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
