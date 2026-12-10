import { useState, useEffect } from "react";
import ImageOrPlaceholder from "../components/ImageOrPlaceholder";

import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const rooms = [
  {
    name: "Standard Room",
    description: "A comfortable and budget-friendly room for your stay.",
    price: "₹1,500",
    images: [
      "/images/standard-room.jpg",
    ],
  },
  {
    name: "Deluxe Room",
    description: "Extra comfort and space for a relaxing stay.",
    price: "₹2,500",
    images: [
      "/images/deluxe-room.jpg",
    ],
  },
];

const WHATSAPP = "919100258268";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;


function Rooms() {
const [selectedRoom, setSelectedRoom] = useState(null);
const [selectedImage, setSelectedImage] = useState(0);

const openRoomGallery = (roomIndex) => {
  setSelectedRoom(roomIndex);
  setSelectedImage(0);
};

const closeLightbox = () => {
  setSelectedRoom(null);
  setSelectedImage(0);
};

const showPrevious = () => {
  setSelectedImage((current) =>
    current === 0
      ? rooms[selectedRoom].images.length - 1
      : current - 1
  );
};

const showNext = () => {
  setSelectedImage((current) =>
    current === rooms[selectedRoom].images.length - 1
      ? 0
      : current + 1
  );
};
  useEffect(() => {
  if (selectedRoom === null) return;

  const handleKeyDown = (event) => {
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (rooms[selectedRoom].images.length > 1) {
        showPrevious();
      }
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      if (rooms[selectedRoom].images.length > 1) {
        showNext();
      }
    }
};

  document.addEventListener("keydown", handleKeyDown);
  document.body.style.overflow = "hidden";

  return () => {
    document.removeEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "";
  };
}, [selectedRoom]);
  return (
    <>
    <section className="rooms-section section-pad" id="rooms">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">REST EASY</p>
            <h2>
              Rooms made for <em>your comfort.</em>
            </h2>
          </div>

          <p className="section-side-note">
            Choose the room that suits your stay.
            <br />
            Contact us to confirm availability.
          </p>
        </div>

        <div className="room-grid">
          {rooms.map((room, index) => (
            <article className="room-card" key={room.name}>
              <div
                className="room-photo"
                onClick={() => openRoomGallery(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openRoomGallery(index);
                  }
                }}
                aria-label={`View ${room.name} image`}
              >
              <ImageOrPlaceholder src={room.images[0]} alt={room.name} />
                <span className="room-number">
                  0{index + 1}
                </span>
              </div>

              <div className="room-info">
                <div>
                  <h3>{room.name}</h3>
                  <p>{room.description}</p>
                </div>

                <div className="room-bottom">
                  <div className="price">
                    <strong>{room.price}</strong>
                    <span>Price — confirm with hotel</span>
                  </div>

                  <a
                    className="room-enquire-btn"
                    href={whatsappLink(
                      `Hello, I would like to enquire about the ${room.name} at Hotel RR Residency. Please share availability and the applicable tariff.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Enquire Now
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="price-note">
          Displayed prices are indicative. Please contact the hotel
          to confirm the applicable tariff and booking details.
        </p>
      </div>
    </section>
    {selectedRoom !== null && (
  <div
    className="lightbox"
    onClick={closeLightbox}
    role="dialog"
    aria-modal="true"
    aria-label="Room image viewer"
  >
    <button
      className="lightbox-close"
      onClick={closeLightbox}
      aria-label="Close viewer"
    >
      <X size={26} />
    </button>

  {rooms[selectedRoom].images.length > 1 && (
    <button
      className="lightbox-arrow lightbox-prev"
      onClick={(event) => {
        event.stopPropagation();
        showPrevious();
      }}
      aria-label="Previous room"
    >
      <ChevronLeft size={32} />
    </button>
  )}
    <div
      className="lightbox-content"
      onClick={(event) => event.stopPropagation()}
    >
    <img
      key={rooms[selectedRoom].images[selectedImage]}
      src={rooms[selectedRoom].images[selectedImage]}
      alt={rooms[selectedRoom].name}
    />

      <p className="lightbox-caption">
        {rooms[selectedRoom].name}
      </p>

      <span className="lightbox-counter">
        {selectedImage + 1} / {rooms[selectedRoom].images.length}
      </span>
    </div>
  {rooms[selectedRoom].images.length > 1 && (

    <button
      className="lightbox-arrow lightbox-next"
      onClick={(event) => {
        event.stopPropagation();
        showNext();
      }}
      aria-label="Next room"
    >
      <ChevronRight size={32} />
    </button>
  )}
  </div>
)}
  </>
  );
}

export default Rooms;
