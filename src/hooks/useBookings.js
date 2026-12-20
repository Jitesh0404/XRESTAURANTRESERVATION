import { useState } from "react";

const BOOKINGS_KEY = "bookings";

function readBookings() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(BOOKINGS_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function useBookings() {
  const [bookings, setBookings] = useState(readBookings);

  function addBooking(booking) {
    const updatedBookings = [booking, ...readBookings()];
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));
    setBookings(updatedBookings);
  }

  return { bookings, addBooking };
}