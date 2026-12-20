import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";
import BookingDialog from "../components/BookingDialog.jsx";
import LocationSearch from "../components/LocationSearch.jsx";
import RestaurantCard from "../components/RestaurantCard.jsx";
import AppDownloadSection from "../components/AppDownloadSection.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { useBookings } from "../hooks/useBookings.js";
import { getRestaurants } from "../services/restaurantApi.js";

function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const state = searchParams.get("state") || "";
  const city = searchParams.get("city") || "";
  const [result, setResult] = useState({ key: "", restaurants: [], error: "" });
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const requestKey = `${state}\u0000${city}`;
  const resultIsCurrent = result.key === requestKey;
  const restaurants = resultIsCurrent ? result.restaurants : [];
  const error = resultIsCurrent ? result.error : "";
  const loading = Boolean(state && city) && !resultIsCurrent;
  const { addBooking } = useBookings();

  useEffect(() => {
    if (!state || !city) return undefined;

    const controller = new AbortController();
    getRestaurants(state, city, controller.signal)
      .then((items) =>
        setResult({ key: requestKey, restaurants: items, error: "" }),
      )
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            restaurants: [],
            error: requestError.message,
          });
        }
      });

    return () => controller.abort();
  }, [state, city, requestKey]);

  return (
    <main className="results-page">
      <section className="results-search-band">
        <Container maxWidth="xl">
          <LocationSearch
            key={`${state}-${city}`}
            showSuggestions={false}
            initialState={state}
            initialCity={city}
          />
        </Container>
      </section>
      <Container maxWidth="xl" className="results-container">
        <Box className="results-heading-row">
          <Box>
            <Typography component="h1" className="results-title">
              {restaurants.length} restaurants available in{" "}
              {city || "your city"}
            </Typography>
            <Box className="results-note">
              <span className="verified-mark" aria-hidden="true">
                ✓
              </span>
              <Typography component="p">
                Book tables with minimum wait-time &amp; verified restaurant
                details
              </Typography>
            </Box>
          </Box>
          <Button
            component={Link}
            to="/#locations"
            variant="outlined"
            className="change-location-button"
          >
            Change location
          </Button>
        </Box>

        {loading && (
          <Stack
            className="results-loading"
            role="status"
            spacing={2}
            sx={{ alignItems: "center" }}
          >
            <CircularProgress />
            <Typography>
              Finding restaurants in {city}… This can take up to a minute.
            </Typography>
          </Stack>
        )}
        {error && (
          <Alert severity="error" className="results-alert">
            {error}
          </Alert>
        )}
        {!loading && !error && !state && (
          <Alert severity="info" className="results-alert">
            Start by choosing a state and city.
          </Alert>
        )}
        {!loading && !error && state && restaurants.length === 0 && (
          <Box className="empty-results">
            <Typography component="h2">
              No restaurants found just yet.
            </Typography>
            <Typography>
              Try another city to discover your next favorite.
            </Typography>
          </Box>
        )}
        {!loading && restaurants.length > 0 && (
          <Box className="results-grid">
            <Stack className="restaurant-list" spacing={2}>
              {restaurants.map((restaurant, index) => (
                <RestaurantCard
                  restaurant={restaurant}
                  index={index}
                  key={restaurant.id}
                  onBook={setSelectedRestaurant}
                />
              ))}
            </Stack>
            <Box className="results-promo">
              <Typography component="p">Discover dining</Typography>
              <Typography component="h2">
                Good food is worth finding.
              </Typography>
              <img
                src="https://restaurantbooking-ashy.vercel.app/static/media/restoffer2.d07af74ef71ef0fe362f.png"
                alt="Featured food offer"
              />
            </Box>
          </Box>
        )}
        <Divider className="results-bottom-divider" />
      </Container>
      <AppDownloadSection />
      <SiteFooter />
      {selectedRestaurant && (
        <BookingDialog
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
          onConfirm={addBooking}
        />
      )}
    </main>
  );
}

export default SearchResultsPage;
