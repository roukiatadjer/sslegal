import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Mail,
  MapPin,
  Phone,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { FOUNDERS, PRACTICE_AREAS } from '../data/firmData';
import { getFounders, getOffices, getPracticeAreas } from '../data/localizedData';

interface ContactSectionProps {
  preselectedDomain: string;
  preselectedPartner: string;
}

type ContactTab = 'booking' | 'message';
type ConsultationFormat =
  | 'Visioconférence'
  | 'Bureau d’Alger'
  | 'Bureau de Montréal'
  | 'Téléphone';

interface SavedAppointment {
  ref: string;
  format: ConsultationFormat;
  partner: string;
  domain: string;
  dateISO: string;
  dateLabel: string;
  timeSlot: string;
  timezone: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}

interface MessageFormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  jurisdiction: string;
  domainId: string;
  message: string;
}

const STORAGE_KEY = 'ss_legal_appointments_v1';
const TIME_SLOTS = ['09:30', '11:00', '14:00', '15:30', '16:30'];

function getUpcomingBusinessDays(isAlgiers: boolean, locale: string, count = 6) {
  const days: { iso: string; dayShort: string; dayNum: string; monthShort: string; fullLabel: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  cursor.setHours(12, 0, 0, 0);

  while (days.length < count) {
    const dow = cursor.getDay();
    const isWorkingDay = isAlgiers ? dow !== 5 && dow !== 6 : dow !== 0 && dow !== 6;
    if (isWorkingDay) {
      const iso = cursor.toISOString().slice(0, 10);
      const dayShort = cursor
        .toLocaleDateString(locale, { weekday: 'short' })
        .replace('.', '');
      const dayNum = String(cursor.getDate()).padStart(2, '0');
      const monthShort = cursor
        .toLocaleDateString(locale, { month: 'short' })
        .replace('.', '');
      const fullLabel = cursor.toLocaleDateString(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      days.push({
        iso,
        dayShort,
        dayNum,
        monthShort,
        fullLabel: fullLabel.charAt(0).toUpperCase() + fullLabel.slice(1),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function downloadICS(appt: SavedAppointment) {
  const [hourStr, minStr] = appt.timeSlot.split(':');
  const startDate = appt.dateISO.replace(/-/g, '');
  const endHour = String(Number(hourStr) + 1).padStart(2, '0');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SS Legal Conseil//Rendez-vous//FR',
    'BEGIN:VEVENT',
    `UID:${appt.ref}@ss-legalconseil`,
    `DTSTART:${startDate}T${hourStr}${minStr}00`,
    `DTEND:${startDate}T${endHour}${minStr}00`,
    `SUMMARY:Consultation S&S Legal Conseil - ${appt.domain}`,
    `DESCRIPTION:Ref ${appt.ref} | ${appt.format} | ${appt.partner} | ${appt.timezone}`,
    `LOCATION:${appt.format}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `rendez-vous-${appt.ref}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ContactSection({
  preselectedDomain,
  preselectedPartner,
}: ContactSectionProps) {
  const { lang, locale } = useLanguage();
  const copy = UI_COPY[lang].contact;
  const founders = getFounders(lang);
  const offices = getOffices(lang);
  const practiceAreas = getPracticeAreas(lang);

  const [activeTab, setActiveTab] = useState<ContactTab>('booking');

  // Online booking state using stable IDs so language switching preserves selections
  const [format, setFormat] = useState<ConsultationFormat>('Visioconférence');
  const [partnerId, setPartnerId] = useState<string>('any');
  const [bookingDomainId, setBookingDomainId] = useState<string>(practiceAreas[0].id);
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[1]);
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingEmail, setBookingEmail] = useState<string>('');
  const [bookingPhone, setBookingPhone] = useState<string>('');
  const [bookingNotes, setBookingNotes] = useState<string>('');
  const [bookingErrors, setBookingErrors] = useState<Record<string, string>>({});
  const [confirmedAppt, setConfirmedAppt] = useState<SavedAppointment | null>(null);
  const [savedAppointments, setSavedAppointments] = useState<SavedAppointment[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedAppointment[]) : [];
    } catch {
      return [];
    }
  });

  const isAlgiersSchedule = format === 'Bureau d’Alger';
  const timezoneLabel = isAlgiersSchedule ? copy.tzAlgiers : copy.tzMontreal;

  const upcomingDays = useMemo(
    () => getUpcomingBusinessDays(isAlgiersSchedule, locale, 6),
    [isAlgiersSchedule, locale]
  );
  const [selectedDateISO, setSelectedDateISO] = useState<string>(() => upcomingDays[0].iso);

  useEffect(() => {
    if (!upcomingDays.some((d) => d.iso === selectedDateISO)) {
      setSelectedDateISO(upcomingDays[0].iso);
    }
  }, [upcomingDays, selectedDateISO]);

  // Message form state
  const [msgForm, setMsgForm] = useState<MessageFormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    jurisdiction: 'Transfrontalier (Algérie & Canada)',
    domainId: practiceAreas[0].id,
    message: '',
  });
  const [msgErrors, setMsgErrors] = useState<Record<string, string>>({});
  const [msgRef, setMsgRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedDomain) {
      const matched = PRACTICE_AREAS.find(
        (p) =>
          p.id === preselectedDomain ||
          p.title.toLowerCase() === preselectedDomain.toLowerCase()
      );
      const nextId = matched?.id ?? PRACTICE_AREAS[0].id;
      setBookingDomainId(nextId);
      setMsgForm((prev) => ({ ...prev, domainId: nextId }));
      setConfirmedAppt(null);
      setMsgRef(null);
      setActiveTab('booking');
    }
  }, [preselectedDomain]);

  useEffect(() => {
    if (preselectedPartner) {
      const matched = FOUNDERS.find(
        (f) => f.id === preselectedPartner || f.name === preselectedPartner
      );
      setPartnerId(matched?.id ?? 'any');
      setConfirmedAppt(null);
      setActiveTab('booking');
    }
  }, [preselectedPartner]);

  const persistAppointments = (next: SavedAppointment[]) => {
    setSavedAppointments(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage quota fallback ignored silently
    }
  };

  const getPartnerLabel = (id: string) => {
    if (id === 'any') return copy.firstAvailability;
    return founders.find((f) => f.id === id)?.name ?? copy.firstAvailability;
  };

  const getDomainLabel = (id: string) => {
    if (id === 'other') return copy.otherDomain;
    return practiceAreas.find((p) => p.id === id)?.title ?? copy.otherDomain;
  };

  const getFormatLabel = (val: ConsultationFormat) =>
    copy.formats.find((f) => f.value === val)?.label ?? val;

  const handleBookingSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!bookingName.trim() || bookingName.trim().length < 2) {
      errs.bookingName = copy.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingEmail.trim())) {
      errs.bookingEmail = copy.errors.email;
    }
    if (bookingPhone.trim() && !/^[+\d\s().-]{7,25}$/.test(bookingPhone.trim())) {
      errs.bookingPhone = copy.errors.phone;
    }
    if (Object.keys(errs).length > 0) {
      setBookingErrors(errs);
      return;
    }
    setBookingErrors({});
    const chosenDay = upcomingDays.find((d) => d.iso === selectedDateISO) ?? upcomingDays[0];
    const ref = `RDV-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    const newAppt: SavedAppointment = {
      ref,
      format,
      partner: getPartnerLabel(partnerId),
      domain: getDomainLabel(bookingDomainId),
      dateISO: chosenDay.iso,
      dateLabel: chosenDay.fullLabel,
      timeSlot: selectedSlot,
      timezone: timezoneLabel,
      fullName: bookingName.trim(),
      email: bookingEmail.trim(),
      phone: bookingPhone.trim(),
      notes: bookingNotes.trim(),
    };
    setConfirmedAppt(newAppt);
    persistAppointments([newAppt, ...savedAppointments].slice(0, 5));
  };

  const handleDeleteAppointment = (ref: string) => {
    persistAppointments(savedAppointments.filter((a) => a.ref !== ref));
    if (confirmedAppt?.ref === ref) {
      setConfirmedAppt(null);
    }
  };

  const handleMessageSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!msgForm.fullName.trim() || msgForm.fullName.trim().length < 2) {
      errs.fullName = copy.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msgForm.email.trim())) {
      errs.email = copy.errors.email;
    }
    if (msgForm.phone.trim() && !/^[+\d\s().-]{7,25}$/.test(msgForm.phone.trim())) {
      errs.phone = copy.errors.phone;
    }
    if (!msgForm.message.trim() || msgForm.message.trim().length < 15) {
      errs.message = copy.errors.message;
    }
    if (Object.keys(errs).length > 0) {
      setMsgErrors(errs);
      return;
    }
    setMsgErrors({});
    setMsgRef(
      `SS-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`
    );
  };

  return (
    <section id="contact" className="bg-[#FAF9F6] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wider text-[#9E7835] mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.15] font-medium text-[#0B1D36] mb-5">
              {copy.title}
            </h2>
            <p className="text-sm leading-[1.72] text-[#465366] mb-9">
              {copy.subtitle}
            </p>

            <div className="divide-y divide-[#E5E0D5] border-y border-[#C49E57]/45 mb-8">
              {offices.map((office) => (
                <div key={office.city} className="py-6">
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <h3 className="font-serif text-2xl font-medium text-[#0B1D36]">
                      {office.regionLabel}
                    </h3>
                    <span className="text-xs text-[#9E7835] whitespace-nowrap shrink-0">
                      {office.country}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-[#465366]">
                    <p className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#C49E57] shrink-0" aria-hidden="true" />
                      <span>{office.city}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#C49E57] shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${office.phone.replace(/[^\d+]/g, '')}`}
                        dir="ltr"
                        className="tabular-nums hover:text-[#0B1D36] transition-colors"
                      >
                        {office.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#C49E57] shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${office.email}`}
                        dir="ltr"
                        className="hover:text-[#0B1D36] transition-colors underline decoration-[#C49E57]/50 underline-offset-4 break-all"
                      >
                        {office.email}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5 text-xs pt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#C49E57] shrink-0" aria-hidden="true" />
                      <span>{office.hours}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {savedAppointments.length > 0 && (
              <div className="bg-[#FFFFFF] border border-[#E5E0D5] p-5">
                <p className="text-xs font-semibold tracking-wider text-[#9E7835] mb-3">
                  {copy.savedAppointmentsTitle}
                </p>
                <div className="divide-y divide-[#E5E0D5]">
                  {savedAppointments.map((appt) => (
                    <div
                      key={appt.ref}
                      className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                    >
                      <div className="text-xs leading-relaxed text-[#465366]">
                        <p className="font-semibold text-[#0B1D36]">{appt.dateLabel}</p>
                        <p>
                          <span className="tabular-nums">{appt.timeSlot}</span> ({appt.timezone}) ·{' '}
                          {getFormatLabel(appt.format)}
                        </p>
                        <p className="text-[#9E7835]">{appt.partner}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteAppointment(appt.ref)}
                        aria-label={`${copy.cancelAria} ${appt.ref}`}
                        className="p-1.5 text-[#465366] hover:text-[#991B1B] transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#C49E57]/45">
            <div
              role="tablist"
              aria-label={copy.tablistAria}
              className="grid grid-cols-1 sm:grid-cols-2 border-b border-[#E5E0D5] bg-[#FAF9F6]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'booking'}
                onClick={() => setActiveTab('booking')}
                className={`py-4 px-5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'booking'
                    ? 'bg-[#FFFFFF] text-[#0B1D36] border-b-2 border-[#C49E57]'
                    : 'text-[#465366] hover:text-[#0B1D36]'
                }`}
              >
                {copy.tabBooking}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'message'}
                onClick={() => setActiveTab('message')}
                className={`py-4 px-5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'message'
                    ? 'bg-[#FFFFFF] text-[#0B1D36] border-b-2 border-[#C49E57]'
                    : 'text-[#465366] hover:text-[#0B1D36]'
                }`}
              >
                {copy.tabMessage}
              </button>
            </div>

            <div className="p-5 sm:p-8 md:p-11">
              {activeTab === 'booking' ? (
                confirmedAppt ? (
                  <div className="py-6">
                    <CheckCircle2
                      className="w-10 h-10 text-[#9E7835] stroke-[1.5] mb-5"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-3xl font-medium text-[#0B1D36] mb-3">
                      {copy.confirmedTitle}
                    </h3>
                    <p className="text-sm leading-[1.72] text-[#465366] max-w-xl mb-7">
                      {copy.confirmedIntro(confirmedAppt.fullName)}
                      <span className="text-[#0B1D36] font-medium" dir="ltr">
                        {confirmedAppt.email}
                      </span>
                      .
                    </p>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-6 border-y border-[#E5E0D5] text-sm mb-8">
                      <div>
                        <dt className="text-xs text-[#9E7835] mb-1">{copy.refLabel}</dt>
                        <dd className="tabular-nums font-semibold text-[#0B1D36]" dir="ltr">
                          {confirmedAppt.ref}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#9E7835] mb-1">{copy.dateTimeLabel}</dt>
                        <dd className="text-[#0B1D36] font-medium">
                          {confirmedAppt.dateLabel} · {confirmedAppt.timeSlot} (
                          {confirmedAppt.timezone})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#9E7835] mb-1">{copy.formatLabel}</dt>
                        <dd className="text-[#0B1D36]">
                          {getFormatLabel(confirmedAppt.format)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#9E7835] mb-1">
                          {copy.partnerFieldLabel}
                        </dt>
                        <dd className="text-[#0B1D36]">{confirmedAppt.partner}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#9E7835] mb-1">
                          {copy.domainFieldLabel}
                        </dt>
                        <dd className="text-[#0B1D36]">{confirmedAppt.domain}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => downloadICS(confirmedAppt)}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF9F6] bg-[#0B1D36] hover:bg-[#122A4C] border border-[#C49E57]/40 transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-[#D7B97B]" aria-hidden="true" />
                        <span>{copy.downloadIcsBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedAppt(null);
                          setBookingNotes('');
                        }}
                        className="px-5 py-3 text-sm font-medium text-[#0B1D36] border border-[#E5E0D5] hover:border-[#0B1D36] transition-colors cursor-pointer"
                      >
                        {copy.bookAnotherBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} noValidate className="space-y-6">
                    <div>
                      <p className="text-xs font-medium text-[#0B1D36] mb-2.5">
                        {copy.formatLabel}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {copy.formats.map((opt) => {
                          const isSelected = format === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setFormat(opt.value)}
                              className={`px-3 py-2.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap truncate ${
                                isSelected
                                  ? 'bg-[#0B1D36] text-[#FAF9F6] border-[#0B1D36]'
                                  : 'bg-[#FAF9F6] text-[#0B1D36] border-[#E5E0D5] hover:border-[#C49E57]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="bookingPartner"
                          className="block text-xs font-medium text-[#0B1D36] mb-2"
                        >
                          {copy.partnerLabel}
                        </label>
                        <select
                          id="bookingPartner"
                          value={partnerId}
                          onChange={(e) => setPartnerId(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                        >
                          <option value="any">{copy.firstAvailability}</option>
                          {founders.map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="bookingDomain"
                          className="block text-xs font-medium text-[#0B1D36] mb-2"
                        >
                          {copy.domainLabel}
                        </label>
                        <select
                          id="bookingDomain"
                          value={bookingDomainId}
                          onChange={(e) => setBookingDomainId(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                        >
                          {practiceAreas.map((area) => (
                            <option key={area.id} value={area.id}>
                              {area.title}
                            </option>
                          ))}
                          <option value="other">{copy.otherDomain}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-medium text-[#0B1D36] inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#C49E57]" aria-hidden="true" />
                          <span>{copy.chooseDateLabel}</span>
                        </span>
                        <span className="text-xs text-[#9E7835]" dir="ltr">
                          {timezoneLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {upcomingDays.map((d) => {
                          const isSelected = d.iso === selectedDateISO;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => setSelectedDateISO(d.iso)}
                              className={`py-2.5 px-2 text-center border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0B1D36] text-[#FAF9F6] border-[#0B1D36]'
                                  : 'bg-[#FAF9F6] text-[#0B1D36] border-[#E5E0D5] hover:border-[#C49E57]'
                              }`}
                            >
                              <span
                                className={`block text-[11px] capitalize ${
                                  isSelected ? 'text-[#D7B97B]' : 'text-[#465366]'
                                }`}
                              >
                                {d.dayShort}
                              </span>
                              <span className="block font-serif text-xl font-medium tabular-nums leading-tight">
                                {d.dayNum}
                              </span>
                              <span
                                className={`block text-[11px] ${
                                  isSelected ? 'text-[#EDE0C4]' : 'text-[#465366]'
                                }`}
                              >
                                {d.monthShort}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-[#0B1D36] mb-2.5">
                        {copy.timeSlotLabel}
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2" dir="ltr">
                        {TIME_SLOTS.map((slot) => {
                          const isSelected = selectedSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`py-2.5 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#C49E57] text-[#0B1D36] border-[#C49E57]'
                                  : 'bg-[#FAF9F6] text-[#0B1D36] border-[#E5E0D5] hover:border-[#C49E57]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E5E0D5] grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="bookingName"
                          className="block text-xs font-medium text-[#0B1D36] mb-1.5"
                        >
                          {copy.nameLabel}
                        </label>
                        <input
                          id="bookingName"
                          type="text"
                          value={bookingName}
                          onChange={(e) => {
                            setBookingName(e.target.value);
                            if (bookingErrors.bookingName) {
                              setBookingErrors((p) => ({ ...p, bookingName: '' }));
                            }
                          }}
                          placeholder={copy.namePlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                        />
                        {bookingErrors.bookingName && (
                          <p className="mt-1 text-xs text-[#991B1B]">
                            {bookingErrors.bookingName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="bookingEmail"
                          className="block text-xs font-medium text-[#0B1D36] mb-1.5"
                        >
                          {copy.emailLabel}
                        </label>
                        <input
                          id="bookingEmail"
                          type="email"
                          dir="ltr"
                          value={bookingEmail}
                          onChange={(e) => {
                            setBookingEmail(e.target.value);
                            if (bookingErrors.bookingEmail) {
                              setBookingErrors((p) => ({ ...p, bookingEmail: '' }));
                            }
                          }}
                          placeholder={copy.emailPlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                        />
                        {bookingErrors.bookingEmail && (
                          <p className="mt-1 text-xs text-[#991B1B]">
                            {bookingErrors.bookingEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="bookingPhone"
                          className="block text-xs font-medium text-[#0B1D36] mb-1.5"
                        >
                          {copy.phoneLabel}
                        </label>
                        <input
                          id="bookingPhone"
                          type="tel"
                          dir="ltr"
                          value={bookingPhone}
                          onChange={(e) => {
                            setBookingPhone(e.target.value);
                            if (bookingErrors.bookingPhone) {
                              setBookingErrors((p) => ({ ...p, bookingPhone: '' }));
                            }
                          }}
                          placeholder={copy.phonePlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none tabular-nums"
                        />
                        {bookingErrors.bookingPhone && (
                          <p className="mt-1 text-xs text-[#991B1B]">
                            {bookingErrors.bookingPhone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="bookingNotes"
                        className="block text-xs font-medium text-[#0B1D36] mb-1.5"
                      >
                        {copy.notesLabel}
                      </label>
                      <textarea
                        id="bookingNotes"
                        rows={2}
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        placeholder={copy.notesPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none resize-y"
                      />
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="px-7 py-3.5 text-sm font-medium text-[#FAF9F6] bg-[#0B1D36] hover:bg-[#122A4C] border border-[#C49E57]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copy.confirmBookingBtn}
                      </button>
                      <span className="text-xs text-[#465366]">{copy.confirm24h}</span>
                    </div>
                  </form>
                )
              ) : msgRef ? (
                <div className="py-8">
                  <CheckCircle2
                    className="w-10 h-10 text-[#9E7835] stroke-[1.5] mb-5"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-3xl font-medium text-[#0B1D36] mb-3">
                    {copy.msgSentTitle}
                  </h3>
                  <p className="text-sm leading-[1.72] text-[#465366] max-w-lg mb-6">
                    {copy.msgSentIntro(msgForm.fullName)}
                    <span className="text-[#0B1D36] font-medium" dir="ltr">
                      {msgForm.email}
                    </span>
                    .
                  </p>
                  <p className="text-xs text-[#465366] mb-8">
                    {copy.refLabel}:{' '}
                    <span className="tabular-nums font-semibold text-[#0B1D36]" dir="ltr">
                      {msgRef}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMsgRef(null);
                      setMsgForm({
                        fullName: '',
                        organization: '',
                        email: '',
                        phone: '',
                        jurisdiction: 'Transfrontalier (Algérie & Canada)',
                        domainId: practiceAreas[0].id,
                        message: '',
                      });
                    }}
                    className="px-6 py-3 text-sm font-medium text-[#0B1D36] border border-[#0B1D36] hover:bg-[#0B1D36] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    {copy.sendAnotherMsgBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleMessageSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="msgName"
                        className="block text-xs font-medium text-[#0B1D36] mb-2"
                      >
                        {copy.nameLabel}
                      </label>
                      <input
                        id="msgName"
                        type="text"
                        value={msgForm.fullName}
                        onChange={(e) => {
                          setMsgForm((p) => ({ ...p, fullName: e.target.value }));
                          if (msgErrors.fullName) setMsgErrors((p) => ({ ...p, fullName: '' }));
                        }}
                        placeholder={copy.namePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                      />
                      {msgErrors.fullName && (
                        <p className="mt-1 text-xs text-[#991B1B]">{msgErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="msgOrg"
                        className="block text-xs font-medium text-[#0B1D36] mb-2"
                      >
                        {copy.orgLabel}
                      </label>
                      <input
                        id="msgOrg"
                        type="text"
                        value={msgForm.organization}
                        onChange={(e) =>
                          setMsgForm((p) => ({ ...p, organization: e.target.value }))
                        }
                        placeholder={copy.orgPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="msgEmail"
                        className="block text-xs font-medium text-[#0B1D36] mb-2"
                      >
                        {copy.workEmailLabel}
                      </label>
                      <input
                        id="msgEmail"
                        type="email"
                        dir="ltr"
                        value={msgForm.email}
                        onChange={(e) => {
                          setMsgForm((p) => ({ ...p, email: e.target.value }));
                          if (msgErrors.email) setMsgErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder={copy.emailPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                      />
                      {msgErrors.email && (
                        <p className="mt-1 text-xs text-[#991B1B]">{msgErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="msgPhone"
                        className="block text-xs font-medium text-[#0B1D36] mb-2"
                      >
                        {copy.phoneLabel}
                      </label>
                      <input
                        id="msgPhone"
                        type="tel"
                        dir="ltr"
                        value={msgForm.phone}
                        onChange={(e) => {
                          setMsgForm((p) => ({ ...p, phone: e.target.value }));
                          if (msgErrors.phone) setMsgErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder={copy.phonePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none tabular-nums"
                      />
                      {msgErrors.phone && (
                        <p className="mt-1 text-xs text-[#991B1B]">{msgErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="msgJurisdiction"
                        className="block text-xs font-medium text-[#0B1D36] mb-2"
                      >
                        {copy.jurisdictionLabel}
                      </label>
                      <select
                        id="msgJurisdiction"
                        value={msgForm.jurisdiction}
                        onChange={(e) =>
                          setMsgForm((p) => ({ ...p, jurisdiction: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                      >
                        {copy.jurisdictionOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="msgDomain"
                        className="block text-xs font-medium text-[#0B1D36] mb-2"
                      >
                        {copy.domainLabel}
                      </label>
                      <select
                        id="msgDomain"
                        value={msgForm.domainId}
                        onChange={(e) =>
                          setMsgForm((p) => ({ ...p, domainId: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none"
                      >
                        {practiceAreas.map((area) => (
                          <option key={area.id} value={area.id}>
                            {area.title}
                          </option>
                        ))}
                        <option value="other">{copy.otherDomain}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="msgBody"
                      className="block text-xs font-medium text-[#0B1D36] mb-2"
                    >
                      {copy.msgBodyLabel}
                    </label>
                    <textarea
                      id="msgBody"
                      rows={4}
                      value={msgForm.message}
                      onChange={(e) => {
                        setMsgForm((p) => ({ ...p, message: e.target.value }));
                        if (msgErrors.message) setMsgErrors((p) => ({ ...p, message: '' }));
                      }}
                      placeholder={copy.msgBodyPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0B1D36] bg-[#FAF9F6] border border-[#E5E0D5] focus:bg-[#FFFFFF] focus:border-[#0B1D36] focus:outline-none resize-y"
                    />
                    {msgErrors.message && (
                      <p className="mt-1 text-xs text-[#991B1B]">{msgErrors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="px-7 py-3.5 text-sm font-medium text-[#FAF9F6] bg-[#0B1D36] hover:bg-[#122A4C] border border-[#C49E57]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copy.sendMsgBtn}
                    </button>
                    <span className="text-xs text-[#465366]">{copy.requiredNote}</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
