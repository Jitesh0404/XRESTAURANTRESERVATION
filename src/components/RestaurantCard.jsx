import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

const restaurantImages = [
  "https://restaurantbooking-ashy.vercel.app/static/media/restoffer1.1cc6691ba6c5c0a0d7a9.png",
  "https://restaurantbooking-ashy.vercel.app/static/media/restoffer2.d07af74ef71ef0fe362f.png",
];

function RestaurantCard({ restaurant, index = 0, onBook }) {
  return (
    <Card className="restaurant-card" variant="outlined">
      <CardContent className="restaurant-card-content">
        <img
          className="restaurant-card-image"
          src={restaurantImages[index % restaurantImages.length]}
          alt=""
        />
        <Box className="restaurant-card-info">
          <Typography component="h3" className="restaurant-name">
            {restaurant.name}
          </Typography>
          <Typography component="p" className="restaurant-location">
            {(restaurant.city || "").toLowerCase()}, {restaurant.state}
          </Typography>
          <Typography component="p" className="restaurant-address">
            {restaurant.address || "Address not available"}
          </Typography>
          <Stack
            direction="row"
            className="restaurant-fee"
            spacing={0.75}
            sx={{ alignItems: "baseline" }}
          >
            <Typography component="p">Free</Typography>
            <Typography component="p">₹500</Typography>
            <Typography component="p">Registration fee</Typography>
          </Stack>
          <Divider className="restaurant-divider" />
          {restaurant.rating !== null && restaurant.rating !== "" && (
            <Chip className="rating-chip" label={`★ ${restaurant.rating}`} />
          )}
        </Box>
        <Box className="restaurant-card-action">
          <Typography component="p" className="available-today">
            Available Today
          </Typography>
          <Button
            variant="contained"
            onClick={() => onBook(restaurant)}
            className="book-button"
          >
            Book FREE Reservation
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default RestaurantCard;
