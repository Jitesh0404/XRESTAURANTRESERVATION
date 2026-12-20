import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocationSearch from "../components/LocationSearch.jsx";
import RestaurantCarousel from "../components/RestaurantCarousel.jsx";
import AppDownloadSection from "../components/AppDownloadSection.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

const questions = [
  "How does the reservation system work?",
  "What is your cancellation policy?",
  "Do you accommodate special dietary requirements?",
  "Can I make group reservations?",
];

const articles = [
  "Top 5 Fine Dining Experiences You Must Try",
  "Top 5 Fine Dining Experiences You Must Try",
  "Top 5 Fine Dining Experiences You Must Try",
];

function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <Container maxWidth="xl" className="home-hero-inner">
          <Box className="home-hero-copy">
            <Typography component="h1" className="hero-kicker">
              Skip the wait! Reserve Online
            </Typography>
            <Typography component="h2" className="hero-title">
              Table Reservation
            </Typography>
            <Typography component="p" className="hero-description">
              Connect instantly with our platform to reserve tables at your
              favorite restaurants.
            </Typography>
            <Button
              component="a"
              href="#locations"
              variant="contained"
              className="primary-button"
            >
              Find Restaurants
            </Button>
          </Box>
          <img
            className="hero-chef"
            src="https://restaurantbooking-ashy.vercel.app/static/media/chef.fc92ec2d7a9338de6d2c.png"
            alt="Illustration of a chef holding dining utensils"
          />
        </Container>
      </section>

      <section className="home-search-section">
        <Container maxWidth="xl">
          <LocationSearch />
        </Container>
      </section>

      <Container maxWidth="xl" className="home-offers-section">
        <RestaurantCarousel />
      </Container>

      <section className="experience-section">
        <Container maxWidth="xl" className="experience-inner">
          <Box className="experience-image-wrap">
            <img
              src="https://restaurantbooking-ashy.vercel.app/static/media/restaurant-team.631011b2bd64b795c8f3.png"
              alt="Restaurant team ready to welcome diners"
            />
          </Box>
          <Box className="experience-copy">
            <Typography component="p" className="section-eyebrow">
              EXPERIENCE FINE DINING AT ITS BEST
            </Typography>
            <Typography component="h2" className="section-heading">
              Table Reservation
            </Typography>
            <Typography component="p" className="section-copy">
              We make dining memorable with our seamless reservation system.
              Book your perfect table and enjoy an exceptional culinary
              experience with impeccable service.
            </Typography>
            <List className="experience-list">
              {[
                "Easy Online Booking",
                "Special Occasion Planning",
                "Instant Confirmation",
              ].map((item) => (
                <ListItem key={item}>
                  <span className="experience-check" aria-hidden="true">
                    ✓
                  </span>
                  {item}
                </ListItem>
              ))}
            </List>
          </Box>
        </Container>
      </section>

      <section className="news-section" id="special-menus">
        <Container maxWidth="xl">
          <Typography component="p" className="section-eyebrow centered">
            Blog &amp; News
          </Typography>
          <Typography component="h2" className="section-heading centered">
            Read Our Latest News
          </Typography>
          <Box className="news-grid">
            {articles.map((article, index) => (
              <article className="news-card" key={`${article}-${index}`}>
                <img
                  src={
                    index === 1
                      ? "https://restaurantbooking-ashy.vercel.app/static/media/restoffer2.d07af74ef71ef0fe362f.png"
                      : "https://restaurantbooking-ashy.vercel.app/static/media/restoffer1.1cc6691ba6c5c0a0d7a9.png"
                  }
                  alt="Featured restaurant dining"
                />
                <Box className="news-card-copy">
                  <Typography component="p">Dining | March 31, 2022</Typography>
                  <Typography component="h3">{article}</Typography>
                  <Typography component="p">Chef John</Typography>
                </Box>
              </article>
            ))}
          </Box>
        </Container>
      </section>

      <section className="table-booking-section" id="restaurant-management">
        <Container maxWidth="xl" className="table-booking-inner">
          <Box>
            <Typography component="p" className="section-eyebrow">
              RESERVE YOUR DINING EXPERIENCE
            </Typography>
            <Typography component="h2" className="section-heading">
              Table Booking
            </Typography>
            <Typography component="p" className="section-copy">
              Discover the perfect dining experience at our restaurant. From
              intimate dinners to special celebrations, we offer seamless
              reservations that ensure your dining experience is exactly as you
              envision. Our attentive staff is ready to accommodate your
              preferences and dietary requirements.
            </Typography>
          </Box>
          <img
            src="https://restaurantbooking-ashy.vercel.app/static/media/restaurant-team.631011b2bd64b795c8f3.png"
            alt="Restaurant team preparing for service"
          />
        </Container>
      </section>

      <section className="faq-section" id="services">
        <Container maxWidth="xl" className="faq-inner">
          <Box className="faq-image-wrap">
            <img
              src="https://restaurantbooking-ashy.vercel.app/static/media/diningfaq.912c4853e5d987fab1de.jpeg"
              alt="A beautifully set fine-dining table"
            />
          </Box>
          <Box className="faq-copy">
            <Typography component="p" className="section-eyebrow">
              Get Your Answer
            </Typography>
            <Typography component="h2" className="section-heading">
              Frequently Asked Questions
            </Typography>
            {questions.map((question) => (
              <Accordion
                key={question}
                className="faq-accordion"
                disableGutters
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography component="p">{question}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography component="p">
                    Choose a restaurant and time, then confirm your reservation
                    online.
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </section>
      <AppDownloadSection />
      <SiteFooter />
    </main>
  );
}

export default HomePage;
