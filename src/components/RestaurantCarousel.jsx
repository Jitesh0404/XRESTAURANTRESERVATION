import { Box, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    title: "Restaurant offer",
    image:
      "https://restaurantbooking-ashy.vercel.app/static/media/restoffer1.1cc6691ba6c5c0a0d7a9.png",
    alt: "Restaurant dining offer",
  },
  {
    title: "Restaurant dining",
    image:
      "https://restaurantbooking-ashy.vercel.app/static/media/restoffer2.d07af74ef71ef0fe362f.png",
    alt: "Special food promotion",
  },
  {
    title: "Restaurant offer",
    image:
      "https://restaurantbooking-ashy.vercel.app/static/media/restoffer1.1cc6691ba6c5c0a0d7a9.png",
    alt: "Restaurant dining offer",
  },
];

function RestaurantCarousel() {
  return (
    <section className="offer-carousel" aria-label="Restaurant highlights">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1.2}
        spaceBetween={18}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 22 },
          1000: { slidesPerView: 3, spaceBetween: 28 },
        }}
        loop
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="offer-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={`${slide.title}-${slide.image}`}>
            <Box className="offer-slide">
              <img src={slide.image} alt={slide.alt} />
              <Button href="/#locations" className="offer-cta">
                Explore offers
              </Button>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default RestaurantCarousel;
