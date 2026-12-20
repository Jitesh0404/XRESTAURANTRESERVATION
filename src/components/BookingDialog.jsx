import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  getBookingDateRange,
  formatBookingDate,
} from "../utils/bookingDates.js";

const timeGroups = [
  { label: "Morning", times: ["9:00 AM", "10:00 AM", "11:00 AM"] },
  { label: "Afternoon", times: ["12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM"] },
  { label: "Evening", times: ["5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"] },
];

function BookingDialog({ restaurant, onClose, onConfirm }) {
  const navigate = useNavigate();
  const { min, max } = getBookingDateRange();
  const [date, setDate] = useState(min);
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  function handleConfirm() {
    if (!date || date < min || date > max || !time) {
      setError("Choose a date within the next 7 days and an available time.");
      return;
    }

    onConfirm({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      address: restaurant.address,
      city: restaurant.city,
      state: restaurant.state,
      date,
      time,
      createdAt: new Date().toISOString(),
    });
    onClose();
    navigate("/my-bookings");
  }

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="booking-title"
    >
      <DialogTitle id="booking-title" className="booking-title">
        <span>Save your seat</span>
        <Typography component="p">{restaurant.name}</Typography>
      </DialogTitle>
      <DialogContent dividers className="booking-content">
        <Stack spacing={2.5}>
          <TextField
            type="date"
            label="Reservation date"
            value={date}
            onChange={(event) => {
              setDate(event.target.value);
              setError("");
            }}
            slotProps={{
              htmlInput: { min, max },
              inputLabel: { shrink: true },
            }}
            fullWidth
          />
          <div>
            <Typography component="p" className="today-label">
              {date === min ? "Today" : formatBookingDate(date)}
            </Typography>
            <FormLabel className="time-legend">Choose a time</FormLabel>
            <Stack spacing={1.5} className="time-groups">
              {timeGroups.map((group) => (
                <FormControl component="fieldset" key={group.label}>
                  <Typography component="p" className="time-group-label">
                    {group.label}
                  </Typography>
                  <RadioGroup
                    row
                    name="reservation-time"
                    value={time}
                    onChange={(event) => {
                      setTime(event.target.value);
                      setError("");
                    }}
                    className="time-options"
                  >
                    {group.times.map((slot) => (
                      <FormControlLabel
                        key={slot}
                        value={slot}
                        control={<Radio size="small" />}
                        label={slot}
                      />
                    ))}
                  </RadioGroup>
                </FormControl>
              ))}
            </Stack>
          </div>
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions className="booking-actions">
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          disabled={!date || !time}
        >
          Confirm reservation
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default BookingDialog;
