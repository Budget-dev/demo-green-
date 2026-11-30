import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import {
  DEFAULT_STAFF,
  type BookingRecord,
  type StaffMember,
} from '../data/bookingData';

const BOOKINGS_COL = 'ssv_bookings';
const STAFF_COL = 'ssv_staff';

export async function createBookingInFirestore(booking: BookingRecord): Promise<void> {
  await setDoc(doc(db, BOOKINGS_COL, booking.bookingId), booking);
}

export async function updateBookingInFirestore(
  bookingId: string,
  updates: Partial<BookingRecord>
): Promise<void> {
  await updateDoc(doc(db, BOOKINGS_COL, bookingId), updates);
}

export function subscribeToBookings(
  onData: (bookings: BookingRecord[]) => void,
  onError?: (err: Error) => void
) {
  const q = query(collection(db, BOOKINGS_COL), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => d.data() as BookingRecord);
      onData(list);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function seedStaffIfNeeded(): Promise<void> {
  try {
    const snap = await getDocs(collection(db, STAFF_COL));
    if (snap.empty) {
      await Promise.all(
        DEFAULT_STAFF.map((member) => setDoc(doc(db, STAFF_COL, member.id), member))
      );
    }
  } catch {
    // Fallback to DEFAULT_STAFF in UI
  }
}

export function subscribeToStaff(
  onData: (staff: StaffMember[]) => void,
  onError?: (err: Error) => void
) {
  return onSnapshot(
    collection(db, STAFF_COL),
    (snapshot) => {
      if (snapshot.empty) {
        onData(DEFAULT_STAFF);
      } else {
        onData(snapshot.docs.map((d) => d.data() as StaffMember));
      }
    },
    (error) => {
      onData(DEFAULT_STAFF);
      if (onError) onError(error);
    }
  );
}

export async function toggleStaffAvailabilityInFirestore(
  staffId: string,
  available: boolean
): Promise<void> {
  await updateDoc(doc(db, STAFF_COL, staffId), { available });
}
