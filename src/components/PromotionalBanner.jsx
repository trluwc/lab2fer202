import { Carousel } from 'react-bootstrap';
import collection2026 from '../images/collection2026.jpg';
import sale50 from '../images/sale50.jpg';
import newarrival from '../images/new3.jpg';

function PromotionalBanner() {
  const slides = [
    {
      image: collection2026,
      title: 'FASHION COLLECTION 2026',
      description: 'Discover the latest fashion trends for 2026',
    },
    {
      image: sale50,
      title: 'SUMMER SALE UP TO 50%',
      description: 'Enjoy special discounts on selected products',
    },
    {
      image: newarrival,
      title: 'NEW ARRIVALS',
      description: 'Explore our newest clothing collection',
    },
  ];

  return (
    <Carousel className="promo-banner" indicators={true} controls={true} interval={3000} fade>
      {slides.map((slide, index) => (
        <Carousel.Item key={index}>
          <div className="banner-slide">
            <img
              className="d-block w-100 banner-image"
              src={slide.image}
              alt={slide.title}
            />
            <div className="banner-overlay"></div>
            <Carousel.Caption className="banner-caption">
              <h2 className="banner-title">{slide.title}</h2>
              <p className="banner-description">{slide.description}</p>
            </Carousel.Caption>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default PromotionalBanner;
