import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  TextField,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useBookings } from "../hooks/useBookings.js";
import { formatBookingDate } from "../utils/bookingDates.js";
import AppDownloadSection from "../components/AppDownloadSection.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

function MyBookingsPage() {
  const { bookings } = useBookings();
  const [query, setQuery] = useState("");
  const filteredBookings = bookings.filter((booking) =>
    booking.restaurantName.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main className="bookings-page">
      <section className="bookings-search-band">
        <Container maxWidth="xl">
          <Typography component="h1" className="bookings-title">
            My Bookings
          </Typography>
          <Box
            component="form"
            className="booking-filter"
            onSubmit={(event) => event.preventDefault()}
          >
            <TextField
              label="Search By Restaurant"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              fullWidth
            />
            <Button
              type="submit"
              variant="contained"
              className="booking-filter-button"
            >
              <span className="search-button-icon" aria-hidden="true" />
              Search
            </Button>
          </Box>
        </Container>
      </section>
      <Container maxWidth="xl" className="bookings-results-container">
        {bookings.length === 0 ? (
          <Box className="empty-bookings">
            <Typography component="h3">
              No Restaurant Reservations Found!
            </Typography>
            <img
              src="https://restaurantbooking-ashy.vercel.app/static/media/restoffer2.d07af74ef71ef0fe362f.png"
              alt=""
            />
            <Button
              component={Link}
              to="/"
              variant="contained"
              className="empty-bookings-cta"
            >
              Find a restaurant
            </Button>
          </Box>
        ) : filteredBookings.length === 0 ? (
          <Alert severity="info" className="booking-filter-empty">
            No reservations match “{query}”.
          </Alert>
        ) : (
          <Stack className="booking-list" spacing={2}>
            {filteredBookings.map((booking) => (
              <Box className="saved-booking" key={booking.id}>
                <Box className="saved-booking-details">
                  <Typography component="h3" className="saved-booking-name">
                    {booking.restaurantName}
                  </Typography>
                  <Typography component="p" className="saved-booking-address">
                    {booking.address ||
                      [booking.city, booking.state].filter(Boolean).join(", ")}
                  </Typography>
                  <Typography component="p" className="saved-booking-time">
                    {formatBookingDate(booking.date)} · {booking.time}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        )}
      </Container>
      <AppDownloadSection />
      <SiteFooter />
    </main>
  );
}

export default MyBookingsPage;
