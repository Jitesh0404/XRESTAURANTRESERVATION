import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getCities, getStates } from "../services/restaurantApi.js";
import {
  fallbackLocations,
  fallbackStates,
} from "../services/locationFallbacks.js";

const suggestions = [
  "Restaurants",
  "Locations",
  "Reservations",
  "Special Menus",
  "Services",
];

function LocationSearch({
  showSuggestions = true,
  initialState = "",
  initialCity = "",
}) {
  const navigate = useNavigate();
  const [states, setStates] = useState(fallbackStates);
  const [cityOptions, setCityOptions] = useState({
    state: "",
    cities: [],
    error: "",
  });
  const [state, setState] = useState(initialState);
  const [city, setCity] = useState(initialCity);
  const [statesLoading, setStatesLoading] = useState(true);
  const [error, setError] = useState("");
  const stateItems =
    state && !states.includes(state) ? [state, ...states] : states;
  const cities =
    cityOptions.state === state
      ? cityOptions.cities
      : fallbackLocations[state] || (initialCity ? [initialCity] : []);
  const citiesLoading = Boolean(state) && cityOptions.state !== state;

  useEffect(() => {
    const controller = new AbortController();
    getStates(controller.signal)
      .then(setStates)
      .catch((requestError) => {
        if (!controller.signal.aborted) setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setStatesLoading(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!state) return undefined;
    const controller = new AbortController();

    getCities(state, controller.signal)
      .then((items) =>
        setCityOptions({
          state,
          cities: items.length ? items : fallbackLocations[state] || [],
          error: "",
        }),
      )
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setCityOptions({
            state,
            cities: fallbackLocations[state] || [],
            error: requestError.message,
          });
        }
      });

    return () => controller.abort();
  }, [state]);

  const cityError = cityOptions.state === state ? cityOptions.error : "";

  function handleSubmit(event) {
    event.preventDefault();
    if (!state || !city) {
      setError("Choose a state and city to find restaurants.");
      return;
    }
    navigate(
      `/search?state=${encodeURIComponent(state)}&city=${encodeURIComponent(city)}`,
    );
  }

  return (
    <Box
      component="section"
      id="locations"
      className={`location-section${showSuggestions ? " has-suggestions" : " compact-search"}`}
    >
      <Box component="form" onSubmit={handleSubmit} className="location-form">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ alignItems: "stretch" }}
        >
          <Box id="state" className="location-control">
            <FormControl fullWidth>
              <Select
                aria-label="State"
                displayEmpty
                value={state}
                renderValue={(value) =>
                  value || <span className="select-placeholder">State</span>
                }
                onChange={(event) => {
                  setState(event.target.value);
                  setCity("");
                  setError("");
                }}
                startAdornment={
                  <span className="search-control-icon" aria-hidden="true" />
                }
              >
                {stateItems.map((item) => (
                  <MenuItem value={item} key={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box id="city" className="location-control">
            <FormControl fullWidth disabled={!state}>
              <Select
                aria-label="City"
                displayEmpty
                value={city}
                renderValue={(value) =>
                  value || <span className="select-placeholder">City</span>
                }
                onChange={(event) => setCity(event.target.value)}
                startAdornment={
                  <span className="search-control-icon" aria-hidden="true" />
                }
              >
                {cities.map((item) => (
                  <MenuItem value={item} key={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Button
            id="searchBtn"
            type="submit"
            variant="contained"
            disabled={!state || !city}
            className="search-button"
          >
            <span className="search-button-icon" aria-hidden="true" />
            Search
          </Button>
        </Stack>
        {(statesLoading || citiesLoading) && (
          <Box className="location-loading" role="status">
            <CircularProgress size={18} />
            <Typography component="span">
              {statesLoading ? "Loading states…" : "Loading cities…"}
            </Typography>
          </Box>
        )}
        {(error || cityError) && (
          <Alert severity="error" className="form-alert">
            {error || cityError}
          </Alert>
        )}
      </Box>
      {showSuggestions && (
        <Box className="search-suggestions">
          <Typography component="h4">You may be looking for</Typography>
          <Box className="suggestion-list">
            {suggestions.map((label, index) => (
              <Box className="suggestion-item" key={label}>
                <span
                  className={`suggestion-icon suggestion-icon-${index}`}
                  aria-hidden="true"
                />
                <Typography component="p">{label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default LocationSearch;
