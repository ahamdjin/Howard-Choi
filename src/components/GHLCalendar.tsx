import { useEffect, useMemo, useState } from "react";
import { brand } from "@/data/injurySite";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, LoaderCircle, Mail, MapPin, Phone, UserRound } from "lucide-react";

type GHLCalendarProps = {
  locale?: "en" | "ko" | "es";
};

type AvailabilityDays = Record<string, { slots?: string[] } | string[]>;

export const GHL_CALENDAR_ID = "GpAHipyEcevlPgeso3ZO";
export const GHL_LOCATION_ID = "gfYUTFnb4HXoCMB4p3Xk";
const PACIFIC_TIMEZONE = "America/Los_Angeles";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";
const PUBLIC_CALENDAR_BASE = "https://backend.leadconnectorhq.com/calendars";
const BUSINESS_OPEN_MINUTES = 8 * 60;
const BUSINESS_CLOSE_MINUTES = 17 * 60;
// Canonical NAP lives in injurySite.ts; this card previously dropped "Suite 216".
const OFFICE_ADDRESS = brand.address;
const MAPS_URL = "https://share.google/LBJ1C8zWrZFjJBkVe";
const calendarButtonFeedback = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b241e] motion-safe:transition-colors motion-safe:duration-150";

const pad = (value: number) => String(value).padStart(2, "0");
const dateKey = (date: Date) => `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
const fromDateKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
};
const firstOfMonth = (key: string) => {
  const date = fromDateKey(key);
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1, 12));
};
const shiftMonth = (date: Date, offset: number) => new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1, 12));
const sameMonth = (a: Date, b: Date) => a.getUTCFullYear() === b.getUTCFullYear() && a.getUTCMonth() === b.getUTCMonth();

const pacificTodayKey = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: PACIFIC_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: "year" | "month" | "day") => parts.find((part) => part.type === type)?.value || "";
  return `${get("year")}-${get("month")}-${get("day")}`;
};

const buildMonthGrid = (month: Date) => {
  const first = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), 1, 12));
  const last = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0, 12));
  const gridStart = new Date(first);
  gridStart.setUTCDate(first.getUTCDate() - first.getUTCDay());
  const gridEnd = new Date(last);
  gridEnd.setUTCDate(last.getUTCDate() + (6 - last.getUTCDay()));

  const days: Date[] = [];
  for (const cursor = new Date(gridStart); cursor <= gridEnd; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
    days.push(new Date(cursor));
  }
  return days;
};

const monthRange = (month: Date) => ({
  startDate: Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), 1, 0, 0, 0),
  endDate: Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0, 23, 59, 59),
});

const getSlotsForDate = (days: AvailabilityDays, key: string) => {
  const day = days[key];
  if (!day) return [];
  if (Array.isArray(day)) return day;
  return Array.isArray(day.slots) ? day.slots : [];
};

const pacificMinutes = (slot: string) => {
  const date = new Date(slot);
  if (Number.isNaN(date.getTime())) return -1;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: PACIFIC_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? -1);
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? -1);
  return hour >= 0 && minute >= 0 ? hour * 60 + minute : -1;
};

const withinBusinessHours = (slot: string) => {
  const minutes = pacificMinutes(slot);
  return minutes >= BUSINESS_OPEN_MINUTES && minutes < BUSINESS_CLOSE_MINUTES;
};

const filterAvailability = (days: AvailabilityDays): AvailabilityDays =>
  Object.fromEntries(
    Object.keys(days || {}).map((key) => [
      key,
      { slots: getSlotsForDate(days, key).filter(withinBusinessHours) },
    ]),
  );

const GHLCalendar = ({ locale = "en" }: GHLCalendarProps) => {
  const isKorean = locale === "ko";
  const isSpanish = locale === "es";
  const todayKey = pacificTodayKey();
  const currentMonth = firstOfMonth(todayKey);
  const [month, setMonth] = useState(currentMonth);
  const [availability, setAvailability] = useState<AvailabilityDays>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [booking, setBooking] = useState(false);
  const [bookedSlot, setBookedSlot] = useState("");
  const [error, setError] = useState("");
  const [details, setDetails] = useState({ firstName: "", lastName: "", email: "", phone: "", notes: "" });
  const [consent, setConsent] = useState(false);

  const calendarDays = useMemo(() => buildMonthGrid(month), [month]);
  const monthLabel = new Intl.DateTimeFormat(isKorean ? "ko-KR" : isSpanish ? "es-US" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(month);

  const dayFormatter = new Intl.DateTimeFormat(isKorean ? "ko-KR" : isSpanish ? "es-US" : "en-US", {
    month: "short",
    day: "numeric",
    weekday: "long",
    timeZone: "UTC",
  });

  const confirmationDateFormatter = new Intl.DateTimeFormat(isKorean ? "ko-KR" : "en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: PACIFIC_TIMEZONE,
  });

  const timeFormatter = new Intl.DateTimeFormat(isKorean ? "ko-KR" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: PACIFIC_TIMEZONE,
  });

  const weekdays = isKorean ? ["일", "월", "화", "수", "목", "금", "토"] : isSpanish ? ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const attorneyHref = isKorean ? "/ko/attorney" : isSpanish ? "/es/attorney" : "/attorney";
  const phoneLabel = isKorean ? "전화번호 (필수)" : isSpanish ? "Teléfono (obligatorio)" : "Phone number (required)";
  const unavailableLabel = isKorean ? "예약 불가" : isSpanish ? "No disponible" : "Unavailable";

  useEffect(() => {
    let active = true;
    const { startDate, endDate } = monthRange(month);
    setLoading(true);
    setLoadError(false);
    setError("");
    setSelectedDate("");
    setSelectedSlot("");

    fetch(
      `${PUBLIC_CALENDAR_BASE}/${GHL_CALENDAR_ID}/free-slots?startDate=${startDate}&endDate=${endDate}&timezone=${encodeURIComponent(PACIFIC_TIMEZONE)}`,
    )
      .then(async (response) => {
        if (!response.ok) throw new Error(`Availability request failed (${response.status})`);
        return response.json() as Promise<AvailabilityDays>;
      })
      .then((rawDays) => {
        if (!active) return;
        const days = filterAvailability(rawDays || {});
        setAvailability(days);
        const firstAvailable = Object.keys(days)
          .sort()
          .find((key) => key >= todayKey && getSlotsForDate(days, key).length > 0);
        if (firstAvailable) setSelectedDate(firstAvailable);
      })
      .catch((caught) => {
        console.error("HighLevel public calendar availability failed:", caught);
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [month, todayKey]);

  if (bookedSlot) {
    const bookedDate = new Date(bookedSlot);
    return (
      <div className="rounded-[3px] bg-[#f9f8f6] p-6 text-[#1e1c1a] md:p-8">
        <div className="flex items-start justify-between gap-5 border-b border-[#1e1c1a]/10 pb-6">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2b241e] text-[#f3eee5]">
              <Check className="h-4 w-4" />
            </div>
            <div>
              <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#1e1c1a]/38">
                {isKorean ? "예약 완료" : isSpanish ? "Consulta confirmada" : "Consultation confirmed"}
              </span>
              <h3 className="editorial-serif mt-2 text-[clamp(1.9rem,2.7vw,2.8rem)] leading-[0.98] tracking-[-0.025em]">
                {isKorean ? "상담 예약이 완료되었습니다." : "You're booked."}
              </h3>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-[2px] bg-[#f1eee8] px-4 py-4">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1e1c1a]/48" />
          <p className="text-[12px] leading-5 text-[#1e1c1a]/58">
            {isKorean
              ? `${details.email || "입력하신 이메일"}로 예약 확인 이메일이 곧 전송됩니다.`
              : isSpanish ? `Pronto se enviará un correo de confirmación a ${details.email || "la dirección que proporcionó"}.` : `A confirmation email will be sent to ${details.email || "the email you provided"} shortly.`}
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="border border-[#1e1c1a]/10 bg-white/40 p-4">
            <div className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.14em] text-[#1e1c1a]/36">
              <Clock className="h-3.5 w-3.5" /> {isKorean ? "일시" : isSpanish ? "Fecha y hora" : "Date & time"}
            </div>
            <div className="mt-3 text-[13px] font-medium leading-5">
              {confirmationDateFormatter.format(bookedDate)}
            </div>
            <div className="mt-1 text-[12px] text-[#1e1c1a]/54">
              {timeFormatter.format(bookedDate)} PT
            </div>
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="group border border-[#1e1c1a]/10 bg-white/40 p-4 transition-colors hover:bg-white/70"
          >
            <div className="flex items-center justify-between gap-3 text-[9px] font-medium uppercase tracking-[0.14em] text-[#1e1c1a]/36">
              <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {isKorean ? "상담 장소" : isSpanish ? "Lugar de la consulta" : "Meeting location"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <div className="mt-3 text-[13px] font-medium leading-5">{OFFICE_ADDRESS}</div>
            <div className="mt-2 text-[10px] text-[#1e1c1a]/45">{isKorean ? "Google 지도에서 보기" : isSpanish ? "Abrir en Google Maps" : "Open in Google Maps"}</div>
          </a>

          <a
            href={attorneyHref}
            className="group border border-[#1e1c1a]/10 bg-white/40 p-4 transition-colors hover:bg-white/70"
          >
            <div className="flex items-center justify-between gap-3 text-[9px] font-medium uppercase tracking-[0.14em] text-[#1e1c1a]/36">
              <span className="flex items-center gap-2"><UserRound className="h-3.5 w-3.5" /> {isKorean ? "담당 변호사" : isSpanish ? "Abogado" : "Attending attorney"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <div className="mt-3 text-[13px] font-medium">Howard Choi</div>
            <div className="mt-2 text-[10px] text-[#1e1c1a]/45">{isKorean ? "변호사 프로필 보기" : isSpanish ? "Ver perfil del abogado" : "View attorney profile"}</div>
          </a>
        </div>

        <p className="mt-5 text-[10px] leading-5 text-[#1e1c1a]/42">
          {isKorean
            ? "일정 변경이 필요한 경우 예약 확인 이메일의 안내를 확인하거나 사무실로 연락해 주세요."
            : isSpanish ? "Si necesita hacer un cambio, use las instrucciones del correo de confirmación o comuníquese con la oficina." : "If you need to make a change, use the instructions in your confirmation email or contact the office."}
        </p>
      </div>
    );
  }

  const slots = selectedDate ? getSlotsForDate(availability, selectedDate) : [];
  const canGoBack = month > currentMonth;

  const handleBook = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSlot || !consent || booking) return;
    const phone = details.phone.trim();
    if (!phone) {
      setError(isKorean ? "전화번호를 입력해 주세요." : isSpanish ? "Ingrese su número de teléfono." : "Enter your phone number.");
      return;
    }
    setBooking(true);
    setError("");

    try {
      const response = await fetch(`${VIBE_API_URL}/booking/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locationId: GHL_LOCATION_ID,
          calendarId: GHL_CALENDAR_ID,
          firstName: details.firstName.trim(),
          lastName: details.lastName.trim(),
          email: details.email.trim(),
          phone,
          notes: details.notes.trim(),
          selectedSlot,
          selectedTimezone: PACIFIC_TIMEZONE,
          sessionId: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        console.error("HighLevel public booking failed:", response.status, payload);
        throw new Error("BOOKING_FAILED");
      }

      setBookedSlot(selectedSlot);
    } catch (caught) {
      console.error("HighLevel public booking error:", caught);
      setError(
        isKorean
          ? "예약을 완료할 수 없습니다. 다른 시간을 선택하거나 잠시 후 다시 시도해 주세요."
          : "We couldn't complete the booking. Please choose another time or try again shortly.",
      );
    } finally {
      setBooking(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-[3px] bg-[#f9f8f6] text-[#1e1c1a]">
      <div className="grid xl:grid-cols-[1.02fr_0.98fr]">
        <div className="border-b border-[#1e1c1a]/10 p-5 md:p-7 xl:border-b-0 xl:border-r">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#1e1c1a]/38">
                {isKorean ? "01 · 날짜" : isSpanish ? "01 · Fecha" : "01 · Date"}
              </span>
              <div className="mt-1 text-[15px] font-medium">{monthLabel}</div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => canGoBack && setMonth((value) => shiftMonth(value, -1))}
                disabled={!canGoBack || loading}
                className={cn(calendarButtonFeedback, "flex size-9 items-center justify-center border border-[#1e1c1a]/10 enabled:cursor-pointer enabled:hover:bg-[#e9e2d7] disabled:opacity-25")}
                aria-label={isKorean ? "이전 달" : isSpanish ? "Mes anterior" : "Previous month"}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setMonth((value) => shiftMonth(value, 1))}
                disabled={loading}
                className={cn(calendarButtonFeedback, "flex size-9 items-center justify-center border border-[#1e1c1a]/10 enabled:cursor-pointer enabled:hover:bg-[#e9e2d7] disabled:opacity-25")}
                aria-label={isKorean ? "다음 달" : isSpanish ? "Mes siguiente" : "Next month"}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-7 gap-y-2">
            {weekdays.map((day) => (
              <div key={day} className="pb-2 text-center text-[9px] font-medium uppercase tracking-[0.08em] text-[#1e1c1a]/32">
                {day}
              </div>
            ))}
            {calendarDays.map((day) => {
              const key = dateKey(day);
              const inMonth = sameMonth(day, month);
              const daySlots = getSlotsForDate(availability, key);
              const available = !loading && !loadError && inMonth && key >= todayKey && daySlots.length > 0;
              const selected = available && key === selectedDate;
              const label = dayFormatter.format(day);
              return (
                <button
                  type="button"
                  key={key}
                  disabled={!available}
                  aria-label={inMonth && !available && !loading && !loadError ? `${label}, ${unavailableLabel}` : label}
                  aria-pressed={available ? selected : undefined}
                  onClick={() => {
                    setSelectedDate(key);
                    setSelectedSlot("");
                    setError("");
                  }}
                  className={cn(
                    calendarButtonFeedback,
                    "mx-auto flex aspect-square w-full max-w-10 items-center justify-center rounded-full text-[12px] tabular-nums",
                    selected && "cursor-pointer bg-[#2b241e] text-[#f3eee5] hover:bg-[#44372c]",
                    available && !selected && "cursor-pointer bg-[#f1eee8] font-medium text-[#1e1c1a] hover:bg-[#e4dbcd]",
                    !available && inMonth && "cursor-not-allowed text-[#1e1c1a]/40",
                    !available && inMonth && !loading && !loadError && "line-through",
                    !inMonth && "cursor-default text-[#1e1c1a]/20",
                  )}
                >
                  {day.getUTCDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#1e1c1a]/10 pt-4 text-[10px] text-[#1e1c1a]/38">
            <span>{isKorean ? "오전 8시부터 오후 5시까지 예약 가능" : isSpanish ? "Horario de reservas · 8:00 AM a 5:00 PM" : "Booking window · 8:00 AM to 5:00 PM"}</span>
            <span>Pacific Time</span>
          </div>
        </div>

        <div className="bg-[#f1eee8] p-5 md:p-7">
          {loading ? (
            <div className="flex min-h-[360px] items-center justify-center text-[#1e1c1a]/42">
              <LoaderCircle className="h-5 w-5 animate-spin" />
            </div>
          ) : loadError ? (
            <div className="flex min-h-[360px] flex-col justify-center">
              <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#1e1c1a]/38">
                {isKorean ? "예약 연결" : isSpanish ? "Conexión del calendario" : "Calendar connection"}
              </span>
              <h3 className="editorial-serif mt-3 max-w-[340px] text-[1.9rem] leading-[1.02] tracking-[-0.02em]">
                {isKorean ? "예약 가능 시간을 불러오지 못했습니다." : "We couldn't load the available times."}
              </h3>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-6 inline-flex w-fit items-center gap-2 border border-[#1e1c1a]/14 bg-[#f9f8f6] px-4 py-3 text-[11px] font-medium"
              >
                {isKorean ? "다시 시도" : isSpanish ? "Intentar de nuevo" : "Try again"}
              </button>
              <a href="tel:+17148448494" className="mt-4 inline-flex w-fit items-center gap-2 text-[10px] text-[#1e1c1a]/46">
                <Phone className="h-3 w-3" /> 714-844-8494
              </a>
            </div>
          ) : selectedDate ? (
            <div>
              <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#1e1c1a]/38">
                {isKorean ? "02 · 시간" : isSpanish ? "02 · Hora" : "02 · Time"}
              </span>
              <h3 className="editorial-serif mt-2 text-[1.65rem] leading-none tracking-[-0.02em]">
                {dayFormatter.format(fromDateKey(selectedDate))}
              </h3>

              <div className="mt-5 grid max-h-[250px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
                {slots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => {
                      setSelectedSlot(slot);
                      setError("");
                    }}
                    aria-pressed={selectedSlot === slot}
                    className={cn(calendarButtonFeedback, "flex cursor-pointer items-center justify-center gap-2 border px-3 py-3 text-[11px] tabular-nums",
                      selectedSlot === slot
                        ? "border-[#2b241e] bg-[#2b241e] text-[#f3eee5] hover:bg-[#44372c]"
                        : "border-[#1e1c1a]/10 bg-[#f9f8f6] hover:border-[#1e1c1a]/35 hover:bg-[#e9e2d7]",
                    )}
                  >
                    <Clock className="h-3 w-3" />
                    {timeFormatter.format(new Date(slot))}
                  </button>
                ))}
              </div>

              {selectedSlot ? (
                <form onSubmit={handleBook} className="mt-7 border-t border-[#1e1c1a]/10 pt-6">
                  <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#1e1c1a]/38">
                    {isKorean ? "03 · 연락처" : isSpanish ? "03 · Sus datos" : "03 · Your details"}
                  </span>
                  <div className="mt-4 space-y-2.5">
                    <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                      <input
                        required
                        name="first_name"
                        autoComplete="given-name"
                        value={details.firstName}
                        onChange={(event) => setDetails((value) => ({ ...value, firstName: event.target.value }))}
                        placeholder={isKorean ? "이름" : isSpanish ? "Nombre" : "First name"}
                        className="h-11 w-full border border-[#1e1c1a]/10 bg-[#f9f8f6] px-3.5 text-[12px] outline-none transition-colors placeholder:text-[#1e1c1a]/30 focus:border-[#1e1c1a]/35"
                      />
                      <input
                        required
                        name="last_name"
                        autoComplete="family-name"
                        value={details.lastName}
                        onChange={(event) => setDetails((value) => ({ ...value, lastName: event.target.value }))}
                        placeholder={isKorean ? "성" : isSpanish ? "Apellido" : "Last name"}
                        className="h-11 w-full border border-[#1e1c1a]/10 bg-[#f9f8f6] px-3.5 text-[12px] outline-none transition-colors placeholder:text-[#1e1c1a]/30 focus:border-[#1e1c1a]/35"
                      />
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                      <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={details.email}
                        onChange={(event) => setDetails((value) => ({ ...value, email: event.target.value }))}
                        placeholder={isKorean ? "이메일" : isSpanish ? "Correo electrónico" : "Email"}
                        className="h-11 w-full border border-[#1e1c1a]/10 bg-[#f9f8f6] px-3.5 text-[12px] outline-none transition-colors placeholder:text-[#1e1c1a]/30 focus:border-[#1e1c1a]/35"
                      />
                      <input
                        required
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={details.phone}
                        onChange={(event) => setDetails((value) => ({ ...value, phone: event.target.value }))}
                        aria-label={phoneLabel}
                        placeholder={phoneLabel}
                        className="h-11 w-full border border-[#1e1c1a]/10 bg-[#f9f8f6] px-3.5 text-[12px] outline-none transition-colors placeholder:text-[#1e1c1a]/30 focus:border-[#1e1c1a]/35"
                      />
                    </div>
                    <textarea
                      value={details.notes}
                      onChange={(event) => setDetails((value) => ({ ...value, notes: event.target.value }))}
                      placeholder={isKorean ? "추가 메모 (선택 사항)" : isSpanish ? "Notas adicionales (opcional)" : "Additional notes (optional)"}
                      className="min-h-[76px] w-full resize-none border border-[#1e1c1a]/10 bg-[#f9f8f6] px-3.5 py-3 text-[12px] outline-none transition-colors placeholder:text-[#1e1c1a]/30 focus:border-[#1e1c1a]/35"
                    />
                    <label className="flex cursor-pointer items-start gap-3 pt-1 text-[10px] leading-5 text-[#1e1c1a]/48">
                      <input
                        required
                        type="checkbox"
                        checked={consent}
                        onChange={(event) => setConsent(event.target.checked)}
                        className="mt-1 h-3.5 w-3.5 accent-[#2b241e]"
                      />
                      <span>
                        {isKorean
                          ? "이 상담과 관련된 전화, 문자 및 이메일 안내를 받는 데 동의합니다."
                          : isSpanish ? "Acepto recibir llamadas, mensajes de texto y correos relacionados con esta consulta." : "I agree to receive appointment-related calls, texts, and emails about this consultation."}
                      </span>
                    </label>
                  </div>

                  {error ? <p className="mt-3 text-[11px] leading-5 text-[#8f3d31]">{error}</p> : null}

                  <button
                    type="submit"
                    disabled={booking || !consent}
                    className="mt-5 flex w-full items-center justify-center gap-2 bg-[#2b241e] px-5 py-3.5 text-[11px] font-medium text-[#f3eee5] transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {booking ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : null}
                    {booking
                      ? isKorean ? "예약 중..." : isSpanish ? "Reservando..." : "Booking..."
                      : isKorean ? "상담 예약" : isSpanish ? "Reservar consulta" : "Book consultation"}
                  </button>
                </form>
              ) : (
                <p className="mt-6 max-w-[360px] text-[11px] leading-5 text-[#1e1c1a]/42">
                  {isKorean ? "가능한 시간을 선택하면 연락처 입력 단계가 열립니다." : isSpanish ? "Elija un horario disponible para continuar con sus datos de contacto." : "Choose an available time to continue with your contact details."}
                </p>
              )}
            </div>
          ) : (
            <div className="flex min-h-[360px] flex-col justify-center">
              <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#1e1c1a]/38">
                {isKorean ? "이번 달" : isSpanish ? "Este mes" : "This month"}
              </span>
              <h3 className="editorial-serif mt-3 max-w-[330px] text-[1.9rem] leading-[1.02] tracking-[-0.02em]">
                {isKorean ? "현재 표시할 수 있는 상담 시간이 없습니다." : isSpanish ? "No hay horarios de consulta disponibles este mes." : "No consultation times are showing for this month."}
              </h3>
              <button
                type="button"
                onClick={() => setMonth((value) => shiftMonth(value, 1))}
                className="mt-6 inline-flex w-fit items-center gap-2 text-[11px] font-medium"
              >
                {isKorean ? "다음 달 보기" : isSpanish ? "Ver el próximo mes" : "View next month"}<ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a href="tel:+17148448494" className="mt-4 inline-flex w-fit items-center gap-2 text-[10px] text-[#1e1c1a]/46">
                <Phone className="h-3 w-3" /> 714-844-8494
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GHLCalendar;
