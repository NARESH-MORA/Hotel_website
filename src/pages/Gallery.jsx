
import { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import ImageOrPlaceholder from "../components/ImageOrPlaceholder";

const gallery = [
  {
    src: "/images/hotel-exterior.jpg",
    alt: "Hotel RR Residency exterior",
  },
  {
    src: "/images/hero-room.jpg",
    alt: "Hotel room",
  },
  {
    src: "/images/hotel-interior.jpg",
    alt: "Hotel interior",
  },
  {
    src: "/images/bathroom.jpg",
    alt: "Hotel bathroom",
  },
  {
    src: "/images/food.jpg",
    alt: "Food served through room service",
  },
];

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [imageLoading, setImageLoading] = useState(true);
  useEffect(() => {
  gallery.forEach((item) => {
    const image = new Image();
    image.src = item.src;
  });
}, []);
  const [touchStart, setTouchStart] = useState(null);

const handleTouchStart = (event) => {
  setTouchStart(event.touches[0].clientX);
};

const handleTouchEnd = (event) => {
  if (touchStart === null) return;

  const touchEnd = event.changedTouches[0].clientX;
  const difference = touchStart - touchEnd;

  if (Math.abs(difference) > 50) {
    if (difference > 0) {
      showNext();
    } else {
      showPrevious();
    }
  }

  setTouchStart(null);
};

  const closeLightbox = () => setSelectedIndex(null);

  const showPrevious = () => {
    setImageLoading(true);

    setSelectedIndex((current) =>
      current === 0 ? gallery.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setImageLoading(true);

    setSelectedIndex((current) =>
      current === gallery.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  return (
    <section className="gallery-section section-pad" id="gallery">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A CLOSER LOOK</p>
            <h2>
              Take a look <em>around.</em>
            </h2>
          </div>

          <p className="section-side-note">
            A glimpse of the spaces
            <br />
            at Hotel RR Residency.
          </p>
        </div>

        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <div
              className={`gallery-item gallery-item-${index + 1}`}
              key={item.src}
              onClick={() => setSelectedIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedIndex(index);
                }
              }}
              aria-label={`View ${item.alt}`}
            >
              <ImageOrPlaceholder
                src={item.src}
                alt={item.alt}
              />
            </div>
          ))}
        </div>
      </div>

      {selectedIndex !== null && (
        <div
          className="lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery viewer"
        >
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close gallery"
          >
            <X size={26} />
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              key={gallery[selectedIndex].src}
              src={gallery[selectedIndex].src}
              alt={gallery[selectedIndex].alt}
              onLoad={() => setImageLoading(false)}
              onError={() => setImageLoading(false)}
              style={{
                opacity: imageLoading ? 0 : 1,
            }}
          />
            {imageLoading && (
              <div className="gallery-loader">
                <div className="gallery-spinner"></div>
                <span>Loading image...</span>
              </div>
            )}
            <p className="lightbox-caption">
              {gallery[selectedIndex].alt}
            </p>

            <span className="lightbox-counter">
              {selectedIndex + 1} / {gallery.length}
            </span>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
