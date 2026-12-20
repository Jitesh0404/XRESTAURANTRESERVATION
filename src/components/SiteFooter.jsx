import { Box, Container, Typography } from "@mui/material";

const footerColumns = [
  [
    "About Our Restaurant",
    "Menu",
    "Photo Gallery",
    "Contact Us",
    "Terms of Service",
  ],
  [
    "Reservations",
    "Special Events",
    "Private Dining",
    "Customer Support",
    "Gift Cards",
  ],
  [
    "Our Cuisine",
    "Wine List",
    "Chef's Special",
    "Catering Services",
    "Loyalty Program",
  ],
];

function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container maxWidth="xl">
        <Box className="footer-brand">
          <img
            src="https://restaurantbooking-ashy.vercel.app/static/media/restaurant-logo.52440612793e1cf12e9a.png"
            alt="Restaurant Food & Drinks"
          />
          <Typography component="p">Fine dining, made easy.</Typography>
        </Box>
        {footerColumns.map((column, index) => (
          <Box className="footer-column" key={column[0]}>
            <Typography component="h2">
              {["Explore", "Reservations", "Discover"][index]}
            </Typography>
            {column.map((item) => (
              <a href="#" key={item}>
                {item}
              </a>
            ))}
          </Box>
        ))}
        <Typography component="p" className="footer-copyright">
          Copyright ©2025 FineDining.com. All Rights Reserved.
        </Typography>
      </Container>
    </footer>
  );
}

export default SiteFooter;
