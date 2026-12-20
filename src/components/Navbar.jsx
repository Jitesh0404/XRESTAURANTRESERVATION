import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
} from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";

const navigationItems = [
  { label: "Find Restaurants", to: "/" },
  { label: "Locations", to: "/#locations" },
  { label: "Reservations", to: "/my-bookings" },
  { label: "Special Menus", to: "/#special-menus" },
  { label: "Restaurant Management Software", to: "/#restaurant-management" },
  { label: "Services", to: "/#services" },
];

function Navbar() {
  const [menuAnchor, setMenuAnchor] = useState(null);

  return (
    <header className="site-header">
      <Box className="announcement-bar">
        Stay updated with the latest restaurants and maximize your dining
        experience with our platform.
      </Box>
      <AppBar position="static" elevation={0} className="site-nav">
        <Container maxWidth="xl">
          <Toolbar disableGutters className="nav-toolbar">
            <Link
              to="/"
              className="brand-link"
              aria-label="Restaurant Food and Drinks home"
            >
              <img
                src="https://restaurantbooking-ashy.vercel.app/static/media/restaurant-logo.52440612793e1cf12e9a.png"
                alt="Restaurant Food & Drinks"
              />
            </Link>
            <Box
              component="nav"
              className="nav-links"
              aria-label="Main navigation"
            >
              {navigationItems.map((item) => (
                <Button
                  component={Link}
                  to={item.to}
                  key={item.label}
                  className="nav-link"
                >
                  {item.label}
                </Button>
              ))}
              <Button
                component={Link}
                to="/my-bookings"
                variant="contained"
                className="nav-bookings"
              >
                My Bookings
              </Button>
            </Box>
            <IconButton
              className="mobile-menu-button"
              aria-label="Open navigation menu"
              onClick={(event) => setMenuAnchor(event.currentTarget)}
            >
              <span className="hamburger-icon" aria-hidden="true" />
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={() => setMenuAnchor(null)}
            >
              {[
                ...navigationItems,
                { label: "My Bookings", to: "/my-bookings" },
              ].map((item) => (
                <MenuItem
                  component={Link}
                  to={item.to}
                  key={item.label}
                  onClick={() => setMenuAnchor(null)}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>
    </header>
  );
}

export default Navbar;
