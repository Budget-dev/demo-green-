import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Truck,
  UserCheck,
  Wrench,
} from 'lucide-react';
import {
  TRACKING_STATUS_ORDER,
  type BookingRecord,
  type BookingTrackingStatus,
  type StaffMember,
} from '../data/bookingData';
import {
  toggleStaffAvailabilityInFirestore,
  updateBookingInFirestore,
} from '../lib/bookingStore';

interface TrackBookingPageProps {
  bookings: BookingRecord[];
  initialBookingId?: string | null;
  compact?: boolean;
  onStartNewBooking: () => void;
}

export function TrackBookingPage({
  bookings,
  initialBookingId,
  compact = false,
  onStartNewBooking,
}: TrackBookingPageProps) {
  const [searchId, setSearchId] = useState(initialBookingId || '');
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSaved, setReviewSaved] = useState(false);

  useEffect(() => {
    if (initialBookingId) {
      setSearchId(initialBookingId);
    }
  }, [initialBookingId]);

  const activeBooking =
    bookings.find(
      (b) => b.bookingId.toLowerCase() === (searchId || initialBookingId || '').trim().toLowerCase()
    ) || bookings[0];

  const currentIdx = activeBooking
    ? TRACKING_STATUS_ORDER.indexOf(activeBooking.status)
    : 0;

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBooking) return;
    try {
      await updateBookingInFirestore(activeBooking.bookingId, {
        review: { rating, comment: reviewComment.trim() || 'Great service!' },
      });
    } catch {
      // handled gracefully
    }
    setReviewSaved(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mx-auto max-w-4xl space-y-5 ${compact ? 'pb-24 pt-1' : 'pb-10'}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#4A7031]">
            Live Booking Tracking
          </span>
          <h1 className={`font-extrabold text-[#1F331B] ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}>
            Track Your Service Professional
          </h1>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 border border-[#3A5A32]/10 shadow-sm">
          <Search className="h-4 w-4 text-[#4A7031]" />
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Booking ID (SSV-HYD-...)"
            className="w-48 bg-transparent text-xs font-semibold outline-none"
          />
        </div>
      </div>

      {/* Recent Bookings Quick Pills */}
      {bookings.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {bookings.slice(0, 6).map((b) => (
            <button
              key={b.bookingId}
              type="button"
              onClick={() => {
                setSearchId(b.bookingId);
                setReviewSaved(false);
              }}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                activeBooking?.bookingId === b.bookingId
                  ? 'bg-[#3A5A32] text-white border-[#3A5A32]'
                  : 'bg-white text-[#1F331B] border-[#3A5A32]/10'
              }`}
            >
              {b.bookingId} • {b.status}
            </button>
          ))}
        </div>
      )}

      {!activeBooking ? (
        <div className="rounded-[28px] bg-white p-8 text-center border border-[#3A5A32]/8 shadow-sm">
          <Truck className="mx-auto h-10 w-10 text-[#4A7031]" />
          <h2 className="mt-3 text-lg font-extrabold text-[#1F331B]">No active bookings yet</h2>
          <p className="mt-1 text-xs text-[#3A5A32]/70">
            Complete the 8-step booking journey to generate a live Booking ID stored in Firebase.
          </p>
          <button
            type="button"
            onClick={onStartNewBooking}
            className="mt-4 rounded-full bg-[#3A5A32] px-6 py-2.5 text-xs font-extrabold text-white cursor-pointer"
          >
            Book a Service Now
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Status Stepper Card */}
          <div className="rounded-[26px] bg-white p-5 sm:p-6 border border-[#3A5A32]/8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#3A5A32]/8">
              <div>
                <p className="text-[11px] font-bold text-[#4A7031]">{activeBooking.bookingId}</p>
                <h2 className="text-base sm:text-lg font-extrabold text-[#1F331B]">
                  {activeBooking.serviceTitle} ({activeBooking.propertySize})
                </h2>
                <p className="text-xs text-[#3A5A32]/70">
                  {activeBooking.date} • {activeBooking.timeSlot}
                </p>
              </div>
              <span className="rounded-full bg-[#4A7031]/15 px-3.5 py-1.5 text-xs font-extrabold text-[#3A5A32]">
                {activeBooking.status}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-5 gap-1.5 sm:gap-3">
              {TRACKING_STATUS_ORDER.map((st, idx) => {
                const done = idx <= currentIdx;
                return (
                  <div key={st} className="flex flex-col items-center text-center">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold transition ${
                        done
                          ? 'bg-[#4A7031] text-white shadow'
                          : 'bg-[#ECE7DC] text-[#3A5A32]/40'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </div>
                    <span
                      className={`mt-1.5 text-[10px] sm:text-xs font-bold ${
                        done ? 'text-[#1F331B]' : 'text-[#3A5A32]/45'
                      }`}
                    >
                      {st}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Assigned Professional & Notifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-white p-5 border border-[#3A5A32]/8 shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A7031] flex items-center gap-1.5">
                <UserCheck className="h-4 w-4" />
                Assigned SSV Professional
              </p>
              {activeBooking.assignedStaff ? (
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-extrabold text-[#1F331B]">
                      {activeBooking.assignedStaff.name}
                    </p>
                    <p className="text-xs text-[#3A5A32]/70">
                      {activeBooking.assignedStaff.role}
                    </p>
                  </div>
                  <a
                    href={`tel:${activeBooking.assignedStaff.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3A5A32] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </a>
                </div>
              ) : (
                <p className="mt-3 text-xs text-[#3A5A32]/70">
                  Awaiting dispatch from SSV Hyderabad Admin Portal.
                </p>
              )}
            </div>

            <div className="rounded-[24px] bg-white p-5 border border-[#3A5A32]/8 shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A7031] flex items-center gap-1.5">
                <Bell className="h-4 w-4" />
                WhatsApp &amp; SMS Updates
              </p>
              <div className="mt-2.5 space-y-1.5 max-h-28 overflow-y-auto">
                {(activeBooking.notifications || ['Booking received and queued.']).map((n, i) => (
                  <p key={i} className="text-[11px] text-[#3A5A32]/80 bg-[#F4F1EA] rounded-xl px-3 py-1.5">
                    {n}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Before / After Photos */}
          {(activeBooking.verificationPhotos?.before || activeBooking.verificationPhotos?.after) && (
            <div className="rounded-[24px] bg-white p-5 border border-[#3A5A32]/8 shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A7031] flex items-center gap-1.5 mb-3">
                <Camera className="h-4 w-4" />
                Staff Verification Photos (Before &amp; After)
              </p>
              <div className="grid grid-cols-2 gap-3">
                {activeBooking.verificationPhotos.before && (
                  <div>
                    <span className="text-[10px] font-bold text-[#3A5A32]/65">Before</span>
                    <img
                      src={activeBooking.verificationPhotos.before}
                      alt="Before service"
                      className="mt-1 h-32 w-full rounded-2xl object-cover"
                    />
                  </div>
                )}
                {activeBooking.verificationPhotos.after && (
                  <div>
                    <span className="text-[10px] font-bold text-emerald-600">After</span>
                    <img
                      src={activeBooking.verificationPhotos.after}
                      alt="After service"
                      className="mt-1 h-32 w-full rounded-2xl object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Customer Review */}
          <div className="rounded-[24px] bg-white p-5 border border-[#3A5A32]/8 shadow-sm">
            <h3 className="text-sm font-extrabold text-[#1F331B]">Rate Your SSV Experience</h3>
            {activeBooking.review || reviewSaved ? (
              <div className="mt-2 flex items-center gap-2 text-xs font-bold text-emerald-600">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>
                  Thank you! Rated {activeBooking.review?.rating || rating}/5 —{' '}
                  {activeBooking.review?.comment || reviewComment}
                </span>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="mt-3 flex flex-col sm:flex-row gap-2.5">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          n <= rating ? 'fill-amber-400 text-amber-400' : 'text-[#3A5A32]/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share feedback on our cleaning team..."
                  className="flex-1 rounded-xl bg-[#F4F1EA] px-3.5 py-2 text-xs font-semibold border border-[#3A5A32]/10 outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#3A5A32] px-5 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}

interface AdminStaffPageProps {
  bookings: BookingRecord[];
  staffList: StaffMember[];
  compact?: boolean;
  onLocalBookingUpdate: (bookingId: string, updates: Partial<BookingRecord>) => void;
  onLocalStaffToggle: (staffId: string, available: boolean) => void;
}

export function AdminStaffPage({
  bookings,
  staffList,
  compact = false,
  onLocalBookingUpdate,
  onLocalStaffToggle,
}: AdminStaffPageProps) {
  const [selectedStaffForBooking, setSelectedStaffForBooking] = useState<Record<string, string>>({});

  const handleToggleStaff = async (member: StaffMember) => {
    const next = !member.available;
    onLocalStaffToggle(member.id, next);
    try {
      await toggleStaffAvailabilityInFirestore(member.id, next);
    } catch {
      // local state updated
    }
  };

  const handleAssignAndStatus = async (
    booking: BookingRecord,
    nextStatus: BookingTrackingStatus
  ) => {
    const chosenStaffId = selectedStaffForBooking[booking.bookingId] || staffList[0]?.id;
    const staffObj = staffList.find((s) => s.id === chosenStaffId) || staffList[0];

    const newNote = `WhatsApp/SMS: Booking ${booking.bookingId} is now "${nextStatus}"${
      staffObj ? ` (Assigned: ${staffObj.name})` : ''
    }.`;

    const updates: Partial<BookingRecord> = {
      status: nextStatus,
      assignedStaff: staffObj
        ? {
            id: staffObj.id,
            name: staffObj.name,
            phone: staffObj.phone,
            role: staffObj.role,
          }
        : booking.assignedStaff,
      notifications: [newNote, ...(booking.notifications || [])],
    };

    onLocalBookingUpdate(booking.bookingId, updates);
    try {
      await updateBookingInFirestore(booking.bookingId, updates);
    } catch {
      // local state updated
    }
  };

  const handleAttachVerificationPhotos = async (booking: BookingRecord) => {
    const updates: Partial<BookingRecord> = {
      verificationPhotos: {
        before: '/images/sofa-cleaning.jpg',
        after: '/images/deep-cleaning.jpg',
      },
      notifications: [
        `Staff uploaded Before & After verification photos for ${booking.bookingId}.`,
        ...(booking.notifications || []),
      ],
    };
    onLocalBookingUpdate(booking.bookingId, updates);
    try {
      await updateBookingInFirestore(booking.bookingId, updates);
    } catch {
      // local state updated
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mx-auto max-w-5xl space-y-6 ${compact ? 'pb-24 pt-1' : 'pb-10'}`}
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#4A7031]">
          Firebase Realtime Operations
        </span>
        <h1 className={`font-extrabold text-[#1F331B] ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}>
          Admin &amp; Staff Workflow
        </h1>
      </div>

      {/* Live Staff Availability */}
      <section className="rounded-[26px] bg-white p-5 border border-[#3A5A32]/8 shadow-sm">
        <h2 className="text-sm font-extrabold text-[#1F331B] flex items-center gap-2 mb-3">
          <ShieldCheck className="h-4 w-4 text-[#4A7031]" />
          Live Staff Availability (Hyderabad Crew)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {staffList.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl bg-[#F4F1EA] p-3.5 border border-[#3A5A32]/8 flex flex-col justify-between gap-2"
            >
              <div>
                <p className="text-xs font-extrabold text-[#1F331B]">{member.name}</p>
                <p className="text-[11px] text-[#3A5A32]/70">{member.role}</p>
                <p className="mt-1 text-[10px] font-bold text-[#4A7031]">
                  {member.specialty} • ★ {member.rating}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggleStaff(member)}
                className={`rounded-full py-1.5 text-[11px] font-extrabold transition cursor-pointer ${
                  member.available
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {member.available ? '● Available' : '○ Busy'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Management */}
      <section className="space-y-3">
        <h2 className="text-sm font-extrabold text-[#1F331B] flex items-center gap-2">
          <Wrench className="h-4 w-4 text-[#4A7031]" />
          Booking Management &amp; Dispatch ({bookings.length})
        </h2>

        {bookings.length === 0 ? (
          <div className="rounded-2xl bg-white p-6 text-center text-xs text-[#3A5A32]/70 border border-[#3A5A32]/8">
            No bookings in Firestore yet. Create a booking in the 8-step journey to manage it here.
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((b) => (
              <div
                key={b.bookingId}
                className="rounded-[24px] bg-white p-4 sm:p-5 border border-[#3A5A32]/8 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-[#4A7031]">{b.bookingId}</span>
                      <span className="rounded-full bg-[#ECE7DC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1F331B]">
                        {b.status}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-extrabold text-[#1F331B]">
                      {b.serviceTitle} • {b.propertySize} ({b.workType})
                    </h3>
                    <p className="mt-0.5 text-xs text-[#3A5A32]/75 flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#4A7031]" />
                      {b.date} • {b.timeSlot}
                    </p>
                    <p className="mt-0.5 text-xs text-[#3A5A32]/75 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#4A7031]" />
                      {b.customer.name} ({b.customer.mobile}) — {b.address.streetArea},{' '}
                      {b.address.city}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-extrabold text-[#1F331B]">
                      {b.pricing.isQuoteRequest
                        ? 'Quote Request'
                        : `₹${b.pricing.estimatedPrice.toLocaleString('en-IN')}`}
                    </p>
                    <p className="text-[11px] text-[#3A5A32]/60">{b.paymentMethod}</p>
                  </div>
                </div>

                {/* Staff Assign + Status Controls */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#3A5A32]/8">
                  <select
                    value={selectedStaffForBooking[b.bookingId] || b.assignedStaff?.id || staffList[0]?.id}
                    onChange={(e) =>
                      setSelectedStaffForBooking((prev) => ({
                        ...prev,
                        [b.bookingId]: e.target.value,
                      }))
                    }
                    className="rounded-xl bg-[#F4F1EA] px-3 py-1.5 text-xs font-bold text-[#1F331B] border border-[#3A5A32]/10"
                  >
                    {staffList.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} ({st.specialty})
                      </option>
                    ))}
                  </select>

                  {TRACKING_STATUS_ORDER.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleAssignAndStatus(b, st)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                        b.status === st
                          ? 'bg-[#3A5A32] text-white'
                          : 'bg-[#ECE7DC] text-[#1F331B] hover:bg-[#4A7031] hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => handleAttachVerificationPhotos(b)}
                    className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-[11px] font-bold text-emerald-700 cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    Attach Before/After Photos
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </motion.div>
  );
}
