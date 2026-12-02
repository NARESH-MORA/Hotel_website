import { useState } from "react";
import {
  Menu, X, Phone, MapPin, Wifi, Snowflake, Sparkles, Utensils,
  ArrowUpRight, BedDouble, MessageCircle, ChevronRight
} from "lucide-react";

const PHONE = "9100258268";
const WHATSAPP = "919100258268";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Hotel+RR+Residency+Mustafa+Nagar+Khammam+507001";

const rooms = [
  {
    name: "Standard Room",
    price: "₹1,500",
    image: "/images/standard-room.jpg",
    description: "A comfortable, thoughtfully maintained space for a relaxed stay."
  },
  {
    name: "Deluxe Room",
    price: "₹2,500",
    image: "/images/deluxe-room.jpg",
    description: "Extra room to unwind, with the comfort and essentials you need."
  }
];

const gallery = [
  { src: "/images/hotel-exterior.jpg", alt: "Hotel RR Residency exterior" },
  { src: "/images/hero-room.jpg", alt: "Hotel room" },
  { src: "/images/hotel-interior.jpg", alt: "Hotel interior" },
  { src: "/images/bathroom.jpg", alt: "Hotel bathroom" },
  { src: "/images/food.jpg", alt: "Food served through room service" }
];

function ImageOrPlaceholder({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`image-placeholder ${className}`} role="img" aria-label={`${alt} image placeholder`}>
      <BedDouble size={30} strokeWidth={1.3} />
      <span>Add your hotel photo</span>
    </div>
  ) : (
    <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappLink = (message) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

  const navItems = ["Home", "About", "Rooms", "Facilities", "Gallery", "Contact"];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Hotel RR Residency home">
            <span className="brand-mark">RR</span>
            <span className="brand-copy">
              <strong>RR RESIDENCY</strong>
              <small>HOTEL · KHAMMAM</small>
            </span>
          </a>

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
            <a className="nav-cta" href={whatsappLink("Hello, I would like to enquire about a stay at Hotel RR Residency.")} target="_blank" rel="noreferrer">
              Enquire now <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image">
            <ImageOrPlaceholder src="/images/hotel-exterior.jpg" alt="Hotel RR Residency exterior" />
          </div>
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <p className="eyebrow light">WELCOME TO HOTEL RR RESIDENCY</p>
            <h1>Comfortable stays.<br /><em>Affordable prices.</em></h1>
            <p className="hero-description">
              A welcoming place to rest and recharge in Mustafa Nagar, Khammam.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href={whatsappLink("Hello, I would like to check room availability at Hotel RR Residency.")} target="_blank" rel="noreferrer">
                <MessageCircle size={17} /> Check availability
              </a>
              <a className="text-link light-link" href="#rooms">Explore our rooms <ChevronRight size={17} /></a>
            </div>
          </div>
          <div className="hero-note"><span>01</span><span className="note-line" /> A comfortable stay in Khammam</div>
        </section>

        <section className="intro section-pad page-width" id="about">
          <div className="intro-image-wrap">
            <ImageOrPlaceholder src="/images/hotel-interior.jpg" alt="Hotel RR Residency interior" className="intro-image" />
            <div className="image-caption"><span>HOTEL RR RESIDENCY</span><small>Mustafa Nagar · Khammam</small></div>
          </div>
          <div className="intro-copy">
            <p className="eyebrow">A PLACE TO FEEL AT EASE</p>
            <h2>Simple comfort,<br /><em>thoughtfully cared for.</em></h2>
            <p>
              Hotel RR Residency offers comfortable and budget-friendly accommodation
              for travellers, families and guests. We focus on well-maintained rooms,
              essential amenities and a pleasant stay—whether you are visiting
              Khammam for business or personal reasons.
            </p>
            <a className="text-link dark-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="rooms-section section-pad" id="rooms">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">REST EASY</p>
                <h2>Rooms made for <em>your comfort.</em></h2>
              </div>
              <p className="section-side-note">Choose the room that suits your stay.<br />Contact us to confirm availability.</p>
            </div>
            <div className="room-grid">
              {rooms.map((room, index) => (
                <article className="room-card" key={room.name}>
                  <div className="room-photo">
                    <ImageOrPlaceholder src={room.image} alt={room.name} />
                    <span className="room-number">0{index + 1}</span>
                  </div>
                  <div className="room-info">
                    <div>
                      <h3>{room.name}</h3>
                      <p>{room.description}</p>
                    </div>
                    <div className="room-bottom">
                      <div className="price"><strong>{room.price}</strong><span>Price — confirm with hotel</span></div>
                      <a className="round-link" href={whatsappLink(`Hello, I would like to enquire about the ${room.name} at Hotel RR Residency. Please share availability and the applicable tariff.`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${room.name}`}>
                        <ArrowUpRight size={19} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="price-note">Displayed prices are indicative. Please contact the hotel to confirm the applicable tariff and booking details.</p>
          </div>
        </section>

        <section className="facilities section-pad page-width" id="facilities">
          <div className="facilities-heading">
            <p className="eyebrow">THE ESSENTIALS</p>
            <h2>Everything you need<br /><em>for a pleasant stay.</em></h2>
          </div>
          <div className="amenity-grid">
            <div className="amenity"><span><Snowflake /></span><h3>Air conditioning</h3><p>Rooms equipped with AC for your comfort.</p></div>
            <div className="amenity"><span><Wifi /></span><h3>Free Wi-Fi</h3><p>Stay connected during your visit.</p></div>
            <div className="amenity"><span><Sparkles /></span><h3>Room cleaning</h3><p>Well-maintained rooms for a comfortable stay.</p></div>
            <div className="amenity"><span><Utensils /></span><h3>Food room service</h3><p>Food service delivered to your room.</p></div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="page-width">
            <div className="section-heading">
              <div><p className="eyebrow">A CLOSER LOOK</p><h2>Take a look <em>around.</em></h2></div>
              <p className="section-side-note">A glimpse of the spaces<br />at Hotel RR Residency.</p>
            </div>
            <div className="gallery-grid">
              {gallery.map((item, index) => (
                <div className={`gallery-item gallery-item-${index + 1}`} key={item.src}>
                  <ImageOrPlaceholder src={item.src} alt={item.alt} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width contact-layout">
            <div>
              <p className="eyebrow light">WE’RE HERE TO HELP</p>
              <h2>Planning a stay<br /><em>in Khammam?</em></h2>
              <p className="contact-lead">Call or message us for room availability, tariffs and booking enquiries.</p>
              <div className="contact-actions">
                <a className="button button-gold" href={`tel:+${PHONE}`}><Phone size={17} /> Call the hotel</a>
                <a className="button button-outline" href={whatsappLink("Hello, I would like to enquire about a stay at Hotel RR Residency.")} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
              </div>
            </div>
            <div className="contact-details">
              <div className="detail-row"><span className="detail-icon"><MapPin /></span><div><small>FIND US</small><p>Mustafa Nagar, Khammam,<br />Telangana – 507001, India</p><a href={MAP_URL} target="_blank" rel="noreferrer">Open map <ArrowUpRight size={14} /></a></div></div>
              <div className="detail-row"><span className="detail-icon"><Phone /></span><div><small>CALL US</small><p>+91 91002 58268</p><a href={`tel:+${PHONE}`}>Call now <ArrowUpRight size={14} /></a></div></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-width footer-inner">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">RR</span><span className="brand-copy"><strong>RR RESIDENCY</strong><small>HOTEL · KHAMMAM</small></span></a>
          <p>Comfortable stays. Affordable prices.</p>
          <span>© {new Date().getFullYear()} Hotel RR Residency</span>
        </div>
      </footer>

      <a className="floating-whatsapp" href={whatsappLink("Hello, I would like to enquire about Hotel RR Residency.")} target="_blank" rel="noreferrer" aria-label="Chat with Hotel RR Residency on WhatsApp">
        <MessageCircle size={23} />
      </a>
    </>
  );
}

export default App;
