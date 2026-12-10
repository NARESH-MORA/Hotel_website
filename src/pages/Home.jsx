import ImageOrPlaceholder from "../components/ImageOrPlaceholder";
import {
  MessageCircle,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";

// Helper component for hotel images

const WHATSAPP = "919100258268";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-image">
        <ImageOrPlaceholder
          src="/images/hotel-exterior.jpg"
          alt="Hotel RR Residency exterior"
        />
      </div>

      <div className="hero-shade" />

      <div className="hero-content page-width">
        <p className="eyebrow light">
          WELCOME TO HOTEL RR RESIDENCY
        </p>

        <h1>
          Comfortable stays.
          <br />
          <em>Affordable prices.</em>
        </h1>

        <p className="hero-description">
          A welcoming place to rest and recharge in
          Mustafa Nagar, Khammam.
        </p>

        <div className="hero-actions">
          <a
            className="button button-gold"
            href={whatsappLink(
              "Hello, I would like to check room availability at Hotel RR Residency."
            )}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} />
            Check availability
          </a>

          <Link
            className="text-link light-link"
            to="/rooms"
          >
            Explore our rooms
            <ChevronRight size={17} />
          </Link>
        </div>
      </div>

      <div className="hero-note">
        <span>01</span>
        <span className="note-line" />
        A comfortable stay in Khammam
      </div>
    </section>
  );
}

export default Home;
