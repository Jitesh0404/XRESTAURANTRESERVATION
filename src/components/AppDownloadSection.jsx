import { Box, Button, Container, TextField, Typography } from "@mui/material";

function AppDownloadSection() {
  return (
    <section className="app-download-section">
      <Container maxWidth="xl" className="app-download-inner">
        <Box className="app-download-art">
          <img
            src="https://restaurantbooking-ashy.vercel.app/static/media/restaurant-team.631011b2bd64b795c8f3.png"
            alt="Restaurant staff welcoming guests"
          />
        </Box>
        <Box className="app-download-copy">
          <Typography component="h2">
            Download the <span>Restaurant Booking</span> App
          </Typography>
          <Typography component="p">
            Get the link to download the app
          </Typography>
          <Box
            component="form"
            className="sms-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <TextField
              type="tel"
              label="Enter phone number"
              slotProps={{ htmlInput: { inputMode: "tel" } }}
              fullWidth
            />
            <Button type="submit" variant="contained">
              Send SMS
            </Button>
          </Box>
          <Box className="store-buttons">
            <Button variant="outlined">Google Play</Button>
            <Button variant="outlined">App Store</Button>
          </Box>
        </Box>
        <img
          className="download-phone-art"
          src="https://restaurantbooking-ashy.vercel.app/static/media/restoffer2.d07af74ef71ef0fe362f.png"
          alt="Restaurant booking on a mobile phone"
        />
      </Container>
    </section>
  );
}

export default AppDownloadSection;
