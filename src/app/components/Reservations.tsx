import { useState, useMemo, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Users,
  Clock,
  Sparkles,
  MapPin,
  Check,
  Mail,
  Phone,
  User,
  Sun,
  Home,
  Loader2,
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: 'indoor' | 'outdoor';
  notes: string;
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  seating: 'indoor',
  notes: '',
};

const timeSlots = [
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
];

function formatDisplayDate(isoDate: string) {
  if (!isoDate) return '';
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatDisplayTime(time24: string) {
  if (!time24) return '';
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export default function Reservations() {
  const formId = useId();
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmationId, setConfirmationId] = useState('');
  const [submittedDetails, setSubmittedDetails] = useState<FormData | null>(null);

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const updateField = useCallback(
    <K extends keyof FormData>(key: K, value: FormData[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    },
    []
  );

  const validate = useCallback((): boolean => {
    const next: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) next.name = 'Please enter your name';
    if (!formData.email.trim()) {
      next.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Enter a valid email address';
    }
    if (!formData.phone.trim()) next.phone = 'Phone number is required';
    if (!formData.date) next.date = 'Please select a date';
    else if (formData.date < minDate) next.date = 'Date cannot be in the past';
    if (!formData.time) next.time = 'Please select a time';

    setErrors(next);
    return Object.keys(next).length === 0;
  }, [formData, minDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate network — replace with API when backend exists
    await new Promise((resolve) => setTimeout(resolve, 1400));

    const ref = `NC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setSubmittedDetails({ ...formData });
    setConfirmationId(ref);
    setShowSuccess(true);
    setIsSubmitting(false);
    setFormData(initialForm);
  };

  const closeSuccess = () => {
    setShowSuccess(false);
    setSubmittedDetails(null);
  };

  const labelClass = 'flex items-center gap-2 text-[#3E2723] font-semibold mb-2 text-sm tracking-wide';
  const inputClass =
    'reservation-input w-full px-4 py-3.5 min-h-[48px] rounded-xl border border-[#D4AF37]/25 bg-white text-[#3E2723] placeholder:text-[#656D4A] shadow-inner shadow-[#3E2723]/[0.03] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] disabled:opacity-60';
  const errorClass = 'mt-1.5 text-xs text-[#8B4513] font-medium';

  return (
    <section
      className="relative py-20 md:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#F5EFE7] via-[#FAF6F1] to-[#E7DCC8]/50 scroll-mt-24 md:scroll-mt-28"
      id="reservations"
      aria-labelledby={`${formId}-heading`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(212, 175, 55, 0.12) 0%, transparent 55%), radial-gradient(ellipse 40% 30% at 100% 100%, rgba(62, 39, 35, 0.04) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <header className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles className="text-[#D4AF37]" size={20} aria-hidden />
            <span className="text-[#4E342E] tracking-[0.3em] uppercase text-sm font-semibold">
              Reservations
            </span>
            <Sparkles className="text-[#D4AF37]" size={20} aria-hidden />
          </motion.div>
          <motion.h2
            id={`${formId}-heading`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#3E2723] mb-4 font-['Playfair_Display']"
          >
            Book Your Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-[#4E342E] max-w-2xl mx-auto leading-relaxed"
          >
            Reserve your table and let us create an unforgettable dining experience
          </motion.p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="glass-luxury rounded-3xl p-5 sm:p-6 md:p-8 shadow-xl order-2 lg:order-1"
          >
            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6" noValidate>
              <div>
                <label htmlFor={`${formId}-name`} className={labelClass}>
                  <User size={16} className="text-[#D4AF37]" aria-hidden />
                  Full Name
                </label>
                <input
                  id={`${formId}-name`}
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputClass}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                />
                {errors.name && (
                  <p id={`${formId}-name-error`} className={errorClass} role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${formId}-email`} className={labelClass}>
                    <Mail size={16} className="text-[#D4AF37]" aria-hidden />
                    Email
                  </label>
                  <input
                    id={`${formId}-email`}
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={inputClass}
                    placeholder="you@email.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className={errorClass} role="alert">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor={`${formId}-phone`} className={labelClass}>
                    <Phone size={16} className="text-[#D4AF37]" aria-hidden />
                    Phone
                  </label>
                  <input
                    id={`${formId}-phone`}
                    type="tel"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className={inputClass}
                    placeholder="+1 234 567 890"
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <p className={errorClass} role="alert">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${formId}-date`} className={labelClass}>
                    <Calendar size={16} className="text-[#D4AF37]" aria-hidden />
                    Date
                  </label>
                  <input
                    id={`${formId}-date`}
                    type="date"
                    required
                    min={minDate}
                    value={formData.date}
                    onChange={(e) => updateField('date', e.target.value)}
                    className={`${inputClass} reservation-date`}
                    aria-invalid={!!errors.date}
                  />
                  {errors.date && <p className={errorClass} role="alert">{errors.date}</p>}
                </div>
                <div>
                  <label htmlFor={`${formId}-time`} className={labelClass}>
                    <Clock size={16} className="text-[#D4AF37]" aria-hidden />
                    Time
                  </label>
                  <input
                    id={`${formId}-time`}
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => updateField('time', e.target.value)}
                    className={`${inputClass} reservation-time`}
                    aria-invalid={!!errors.time}
                  />
                  {errors.time && <p className={errorClass} role="alert">{errors.time}</p>}
                </div>
              </div>

              {/* Quick time slots */}
              <div>
                <p className="text-xs text-[#656D4A] mb-2 font-medium uppercase tracking-wider">
                  Popular times
                </p>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => updateField('time', slot)}
                      className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        formData.time === slot
                          ? 'bg-[#3E2723] text-[#FAF6F1] shadow-md ring-2 ring-[#D4AF37]/30'
                          : 'bg-white text-[#3E2723] border border-[#E7DCC8] hover:border-[#D4AF37]/50 hover:bg-[#F5EFE7]'
                      }`}
                    >
                      {formatDisplayTime(slot)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor={`${formId}-guests`} className={labelClass}>
                  <Users size={16} className="text-[#D4AF37]" aria-hidden />
                  Number of Guests
                </label>
                <select
                  id={`${formId}-guests`}
                  value={formData.guests}
                  onChange={(e) => updateField('guests', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={String(num)}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className={labelClass}>
                  <MapPin size={16} className="text-[#D4AF37]" aria-hidden />
                  Seating Preference
                </legend>
                <div className="grid grid-cols-2 gap-3 mt-1">
                  {(
                    [
                      { value: 'indoor' as const, label: 'Indoor', icon: Home },
                      { value: 'outdoor' as const, label: 'Outdoor', icon: Sun },
                    ] as const
                  ).map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => updateField('seating', value)}
                      aria-pressed={formData.seating === value}
                      className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-medium transition-all duration-300 min-h-[52px] ${
                        formData.seating === value
                          ? 'bg-[#3E2723] text-[#FAF6F1] shadow-lg ring-2 ring-[#D4AF37]/35 scale-[1.02]'
                          : 'bg-white text-[#3E2723] border border-[#E7DCC8] hover:border-[#D4AF37]/50 hover:bg-[#F5EFE7] hover:shadow-md'
                      }`}
                    >
                      <Icon size={18} aria-hidden />
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor={`${formId}-notes`} className={labelClass}>
                  Special Notes
                  <span className="text-[#656D4A] font-normal normal-case tracking-normal">
                    (optional)
                  </span>
                </label>
                <textarea
                  id={`${formId}-notes`}
                  value={formData.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  className={`${inputClass} resize-none min-h-[96px]`}
                  rows={3}
                  placeholder="Allergies, celebrations, window seating…"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={!isSubmitting ? { scale: 1.02, y: -2 } : undefined}
                whileTap={!isSubmitting ? { scale: 0.98 } : undefined}
                className="w-full px-8 py-4 min-h-[52px] bg-gradient-to-r from-[#3E2723] to-[#4E342E] text-[#FAF6F1] rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 ring-2 ring-[#D4AF37]/25 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={22} className="animate-spin" aria-hidden />
                    Securing your table…
                  </>
                ) : (
                  'Reserve Table'
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 md:space-y-6 order-1 lg:order-2"
          >
            <div className="glass-luxury-dark rounded-3xl p-6 md:p-8 text-[#FAF6F1] shadow-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-5 font-['Playfair_Display'] text-[#F4E4C1]">
                Why Reserve?
              </h3>
              <ul className="space-y-4">
                {[
                  'Guaranteed seating at your preferred time',
                  'Priority service and menu recommendations',
                  'Special arrangements for celebrations',
                  'Complimentary welcome drink',
                ].map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <span
                      className="text-[#D4AF37] text-lg shrink-0 mt-0.5"
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span className="leading-relaxed text-[#FAF6F1] text-[15px] md:text-base">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-luxury rounded-3xl p-6 md:p-8 shadow-xl">
              <h3 className="text-xl md:text-2xl font-bold mb-5 text-[#3E2723] font-['Playfair_Display']">
                Opening Hours
              </h3>
              <div className="space-y-3">
                {[
                  ['Monday - Friday', '7AM - 11PM'],
                  ['Saturday', '8AM - 12AM'],
                  ['Sunday', '8AM - 12AM'],
                ].map(([day, hours]) => (
                  <div
                    key={day}
                    className="flex justify-between gap-4 border-b border-[#E7DCC8]/70 pb-2.5 last:border-0 text-[15px]"
                  >
                    <span className="text-[#4E342E]">{day}</span>
                    <span className="font-semibold text-[#3E2723] shrink-0">{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl p-6 md:p-8 bg-white/80 border border-[#E7DCC8] shadow-md backdrop-blur-sm">
              <h3 className="text-lg md:text-xl font-bold mb-3 text-[#3E2723] font-['Playfair_Display']">
                Need Help?
              </h3>
              <p className="text-[#4E342E] leading-relaxed text-[15px] md:text-base">
                Call us at{' '}
                <a
                  href="tel:+1234567890"
                  className="text-[#B8941F] font-semibold hover:text-[#3E2723] underline underline-offset-4 decoration-[#D4AF37]/60 transition-colors"
                >
                  +1 (234) 567-890
                </a>{' '}
                for immediate assistance with your reservation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success confirmation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#1C1917]/55 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${formId}-success-title`}
            onClick={closeSuccess}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-luxury max-w-md w-full rounded-3xl p-8 md:p-10 shadow-2xl text-center border border-[#D4AF37]/30"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1, stiffness: 400 }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F4E4C1] flex items-center justify-center shadow-lg"
              >
                <Check size={40} className="text-[#3E2723]" strokeWidth={2.5} />
              </motion.div>

              <h3
                id={`${formId}-success-title`}
                className="text-2xl md:text-3xl font-bold text-[#3E2723] mb-2 font-['Playfair_Display']"
              >
                Reservation Received
              </h3>
              <p className="text-[#4E342E] mb-6 leading-relaxed">
                Grazie. A confirmation will arrive at your email shortly. We look forward to
                welcoming you.
              </p>

              {submittedDetails && (
                <div className="bg-[#F5EFE7] rounded-2xl p-4 mb-6 text-left border border-[#E7DCC8]/80 space-y-2">
                  <p className="text-xs uppercase tracking-widest text-[#656D4A]">
                    Confirmation · <span className="font-mono text-[#D4AF37]">{confirmationId}</span>
                  </p>
                  <p className="text-sm text-[#3E2723]">
                    <span className="font-semibold">{submittedDetails.name}</span>
                    {' · '}
                    {submittedDetails.guests} {Number(submittedDetails.guests) === 1 ? 'guest' : 'guests'}
                  </p>
                  <p className="text-sm text-[#4E342E]">
                    {formatDisplayDate(submittedDetails.date)} at{' '}
                    {formatDisplayTime(submittedDetails.time)}
                  </p>
                  <p className="text-sm text-[#4E342E] capitalize">
                    {submittedDetails.seating} seating
                  </p>
                </div>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={closeSuccess}
                className="w-full py-3.5 bg-[#3E2723] text-[#FAF6F1] rounded-full font-semibold shadow-lg hover:bg-[#4E342E] transition-colors"
              >
                Perfect, thank you
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
