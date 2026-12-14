import { useState, useEffect, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  Trash2,
} from 'lucide-react';
import { ClinicEmblem } from './ClinicEmblem';
import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  getDefaultBookingDate,
  getTimeSlotsForDate,
  type BookedAppointment,
} from '../data/clinicData';

interface BookingSectionProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

const BOOKINGS_STORAGE_KEY = 'drmczulu_saved_appointments_v1';

const VISIT_TYPES = [
  'In-Person Consultation',
  'Follow-Up Visit',
  'PDP / Medical Fitness Form',
];

export function BookingSection({
  selectedServiceId,
  onServiceChange,
}: BookingSectionProps) {
  const defaultDate = getDefaultBookingDate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitType, setVisitType] = useState(VISIT_TYPES[0]);
  const [date, setDate] = useState(defaultDate);
  const [timeSlot, setTimeSlot] = useState('09:30');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookedAppointment | null>(null);

  const [savedBookings, setSavedBookings] = useState<BookedAppointment[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BookedAppointment[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read issues
    }
    return [];
  });

  const schedule = getTimeSlotsForDate(date);

  // Keep selected time slot valid when switching between weekday and weekend dates
  useEffect(() => {
    if (!schedule.slots.includes(timeSlot)) {
      setTimeSlot(schedule.slots[0] ?? '09:00');
    }
  }, [date, schedule.slots, timeSlot]);

  const persistBookings = (next: BookedAppointment[]) => {
    setSavedBookings(next);
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write issues
    }
  };

  const handleCancelSaved = (reference: string) => {
    const updated = savedBookings.filter((item) => item.reference !== reference);
    persistBookings(updated);
    if (confirmedBooking?.reference === reference) {
      setConfirmedBooking(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s()-]/g, '');
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter the patient’s full name.');
      return;
    }

    if (!/^(\+27|0)[0-9]{9}$/.test(cleanedPhone)) {
      setErrorMessage('Please enter a valid 10-digit South African phone number (e.g. 063 917 5615).');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address or leave the email field blank.');
      return;
    }

    if (!date || date < defaultDate) {
      setErrorMessage('Please choose today or an upcoming appointment date.');
      return;
    }

    if (!timeSlot) {
      setErrorMessage('Please select a preferred consultation time slot.');
      return;
    }

    const chosenService =
      CLINIC_SERVICES.find((s) => s.id === selectedServiceId) ?? CLINIC_SERVICES[0];

    const randomDigits = String(Math.floor(1000 + Math.random() * 9000));
    const reference = `MCZ-${date.replace(/-/g, '').slice(2)}-${randomDigits}`;

    const newBooking: BookedAppointment = {
      reference,
      fullName: trimmedName,
      phone: phone.trim(),
      email: trimmedEmail,
      serviceId: chosenService.id,
      serviceName: `${chosenService.titleEn} (${chosenService.titleZu})`,
      visitType,
      date,
      timeSlot,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextList = [newBooking, ...savedBookings].slice(0, 5);
    persistBookings(nextList);
    setConfirmedBooking(newBooking);
  };

  const buildWhatsAppHref = (booking: BookedAppointment) => {
    const text = [
      `Hello Dr MC Zulu Medical Centre,`,
      `I would like to confirm my appointment request:`,
      `Reference: ${booking.reference}`,
      `Patient: ${booking.fullName}`,
      `Phone: ${booking.phone}`,
      `Service: ${booking.serviceName}`,
      `Visit Type: ${booking.visitType}`,
      `Preferred Date & Time: ${booking.date} at ${booking.timeSlot}`,
      booking.notes ? `Notes: ${booking.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoHref = (booking: BookedAppointment) => {
    const subject = `Appointment Request ${booking.reference} — ${booking.fullName}`;
    const body = [
      `Dear Dr MC Zulu Medical Centre,`,
      ``,
      `Please confirm my appointment request:`,
      `Reference: ${booking.reference}`,
      `Patient Name: ${booking.fullName}`,
      `Phone Number: ${booking.phone}`,
      `Service: ${booking.serviceName}`,
      `Visit Type: ${booking.visitType}`,
      `Date & Time: ${booking.date} at ${booking.timeSlot}`,
      booking.notes ? `Additional Notes: ${booking.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const formatReadableDate = (dateStr: string) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, (m || 1) - 1, d || 1);
    return dt.toLocaleDateString('en-ZA', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <section id="book" className="py-20 lg:py-28 bg-[#F8FAFB] border-b border-[#18223A]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl pb-10 border-b border-[#18223A]/10">
          <p className="text-xs sm:text-sm font-medium text-[#475569]">
            Appointments · Walk-Ins &amp; Scheduled Visits Welcome
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-extrabold tracking-tight text-[#18223A] leading-tight">
            Book your consultation.
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Reserve a dedicated time slot at De Bruyn Mall, Shop No. 16A. Time slots automatically
            adjust to our weekday and weekend consultation hours.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Operating Hours, Direct Contact & Preparation Guide (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#18223A]/12 p-6 sm:p-8">
              <h3 className="text-base font-bold text-[#18223A]">Consulting Hours</h3>
              <dl className="mt-4 divide-y divide-[#18223A]/10 text-sm">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#475569]">Monday – Friday</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#18223A]">
                    09:00 – 17:00
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#475569]">Saturday – Sunday</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#18223A]">
                    09:00 – 13:00
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-6 border-t border-[#18223A]/10 space-y-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center justify-between py-2 text-sm font-semibold text-[#18223A] hover:text-[#0E8F98] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                    <span>Direct Reception Line</span>
                  </span>
                  <span className="font-mono tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-center justify-between py-2 text-sm font-semibold text-[#18223A] hover:text-[#0E8F98] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                    <span>Clinic Email</span>
                  </span>
                  <span className="font-mono text-xs sm:text-sm truncate max-w-[200px]">
                    {CLINIC_INFO.email}
                  </span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#18223A]/12 p-6 sm:p-8">
              <h3 className="text-base font-bold text-[#18223A]">What to Bring</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#0E8F98] mt-0.5">01.</span>
                  <span>South African ID book, Smart ID card, or valid passport.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#0E8F98] mt-0.5">02.</span>
                  <span>Current chronic medication list, clinic card, or antenatal booklet.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#0E8F98] mt-0.5">03.</span>
                  <span>Official PDP / employer medical fitness forms if applying for certification.</span>
                </li>
              </ul>
            </div>

            {/* Saved Appointments History (if the visitor booked on this device) */}
            {savedBookings.length > 0 && (
              <div className="bg-white border border-[#18223A]/12 p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[#18223A]">Your Saved Requests</h3>
                  <span className="font-mono tabular-nums text-xs text-[#64748B]">
                    {savedBookings.length} saved
                  </span>
                </div>
                <div className="mt-4 divide-y divide-[#18223A]/10">
                  {savedBookings.map((item) => (
                    <div
                      key={item.reference}
                      className="py-3.5 first:pt-1 last:pb-0 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-mono tabular-nums text-xs font-semibold text-[#0E8F98]">
                          {item.reference}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#18223A] truncate">
                          {item.serviceName}
                        </p>
                        <p className="mt-0.5 font-mono tabular-nums text-xs text-[#475569]">
                          {item.date} · {item.timeSlot}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancelSaved(item.reference)}
                        aria-label={`Remove appointment ${item.reference}`}
                        className="p-2 text-[#64748B] hover:text-red-700 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] rounded-xs"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Appointment Form or Confirmed Slip (7 cols) */}
          <div className="lg:col-span-7">
            {confirmedBooking ? (
              <div
                role="status"
                className="bg-white border border-[#18223A]/15 overflow-hidden"
              >
                {/* Confirmation Header echoing the Clinic Signage */}
                <div className="bg-[#18223A] text-white px-6 sm:px-8 py-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <ClinicEmblem size={48} inverted />
                    <div>
                      <p className="text-xs font-medium text-[#7BDCE2]">
                        Appointment Slip Saved
                      </p>
                      <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
                        Request Confirmed
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-white/65">Reference</p>
                    <p className="font-mono tabular-nums text-sm sm:text-base font-semibold text-white">
                      {confirmedBooking.reference}
                    </p>
                  </div>
                </div>

                {/* Teal Bar */}
                <div className="bg-[#0E8F98] px-6 sm:px-8 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#11182B]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Send your slip via WhatsApp or Email below to alert Dr MC Zulu&apos;s reception
                    immediately.
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <dl className="divide-y divide-[#18223A]/10 text-sm">
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-[#475569]">Patient</dt>
                      <dd className="sm:col-span-2 font-semibold text-[#18223A]">
                        {confirmedBooking.fullName}
                      </dd>
                    </div>
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-[#475569]">Contact Number</dt>
                      <dd className="sm:col-span-2 font-mono tabular-nums text-[#18223A]">
                        {confirmedBooking.phone}
                      </dd>
                    </div>
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-[#475569]">Service</dt>
                      <dd className="sm:col-span-2 font-semibold text-[#18223A]">
                        {confirmedBooking.serviceName}
                      </dd>
                    </div>
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-[#475569]">Date &amp; Time</dt>
                      <dd className="sm:col-span-2 font-semibold text-[#18223A] tabular-nums">
                        {formatReadableDate(confirmedBooking.date)} at {confirmedBooking.timeSlot}
                      </dd>
                    </div>
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-[#475569]">Location</dt>
                      <dd className="sm:col-span-2 text-[#18223A]">
                        {CLINIC_INFO.fullAddress}
                      </dd>
                    </div>
                    {confirmedBooking.notes && (
                      <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="text-[#475569]">Notes</dt>
                        <dd className="sm:col-span-2 text-[#475569]">
                          {confirmedBooking.notes}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppHref(confirmedBooking)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E8F98] hover:bg-[#0A737A] transition-colors rounded-sm whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>Confirm via WhatsApp</span>
                    </a>

                    <a
                      href={buildMailtoHref(confirmedBooking)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18223A] bg-[#F8FAFB] hover:bg-[#EFF4F6] border border-[#18223A]/15 transition-colors rounded-sm whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                      <span>Email to Clinic</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedBooking(null);
                        setNotes('');
                      }}
                      className="px-4 py-3 text-sm font-medium text-[#475569] hover:text-[#18223A] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#18223A]/15 p-6 sm:p-9 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-[#18223A] mb-1.5"
                    >
                      Patient Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Sipho Mkhize"
                      className="w-full px-3.5 py-2.5 text-sm text-[#18223A] bg-[#F8FAFB] border border-[#18223A]/18 focus:bg-white focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-[#18223A] mb-1.5"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 063 917 5615"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#18223A] bg-[#F8FAFB] border border-[#18223A]/18 focus:bg-white focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-[#18223A] mb-1.5"
                    >
                      Medical Service *
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceId}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#18223A] bg-[#F8FAFB] border border-[#18223A]/18 focus:bg-white focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                    >
                      {CLINIC_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.titleEn} — {svc.titleZu}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold text-[#18223A] mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-[#18223A] bg-[#F8FAFB] border border-[#18223A]/18 focus:bg-white focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                    />
                  </div>
                </div>

                {/* Visit Type Segmented Buttons */}
                <div>
                  <span className="block text-xs font-semibold text-[#18223A] mb-2">
                    Visit Type
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {VISIT_TYPES.map((type) => {
                      const active = visitType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setVisitType(type)}
                          aria-pressed={active}
                          className={`px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-xs border transition-colors text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] ${
                            active
                              ? 'bg-[#18223A] text-white border-[#18223A]'
                              : 'bg-[#F8FAFB] text-[#475569] border-[#18223A]/15 hover:border-[#18223A]/35 hover:text-[#18223A]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Date & Smart Hours-Aware Time Slot Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#18223A] mb-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#0E8F98]" aria-hidden="true" />
                      <span>Preferred Date *</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={defaultDate}
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#18223A] bg-[#F8FAFB] border border-[#18223A]/18 focus:bg-white focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                    />
                  </div>

                  <div className="text-xs text-[#475569] flex items-center gap-2 pb-2.5">
                    <Clock className="w-4 h-4 text-[#0E8F98] shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{schedule.hoursLabel}</span>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#18223A] mb-2">
                    Select Available Time Slot *
                  </span>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {schedule.slots.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          aria-pressed={active}
                          className={`py-2 text-xs font-mono tabular-nums font-semibold rounded-xs border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] ${
                            active
                              ? 'bg-[#0E8F98] text-white border-[#0E8F98]'
                              : 'bg-[#F8FAFB] text-[#18223A] border-[#18223A]/15 hover:border-[#0E8F98]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#18223A] mb-1.5"
                  >
                    Brief Reason for Visit or Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Second-trimester pregnancy scan, PDP renewal form, or child fever..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#18223A] bg-[#F8FAFB] border border-[#18223A]/18 focus:bg-white focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 bg-red-50 border border-red-200 flex items-center gap-2.5 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#64748B]">
                    No payment is charged online. Consultation fees are settled at reception.
                  </p>
                  <button
                    type="submit"
                    className="px-7 py-3.5 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-2"
                  >
                    Confirm Appointment Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
