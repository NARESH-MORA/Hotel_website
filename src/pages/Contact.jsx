
import {
  Phone,
  MessageCircle,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const PHONE = "919100258268";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Hotel+RR+Residency+Mustafa+Nagar+Khammam+507001";

const whatsappLink = (message) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="page-width contact-layout">
        <div>
          <p className="eyebrow light">WE’RE HERE TO HELP</p>

          <h2>
            Planning a stay
            <br />
            <em>in Khammam?</em>
          </h2>

          <p className="contact-lead">
            Call or message us for room availability, tariffs and
            booking enquiries.
          </p>

          <div className="contact-actions">
            <a className="button button-gold" href={`tel:+${PHONE}`}>
              <Phone size={17} />
              Call the hotel
            </a>

            <a
              className="button button-outline"
              href={whatsappLink(
                "Hello, I would like to enquire about a stay at Hotel RR Residency."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="contact-details">
          <div className="detail-row">
            <span className="detail-icon"><MapPin /></span>

            <div>
              <small>FIND US</small>
              <p>
                Mustafa Nagar, Khammam,
                <br />
                Telangana – 507001, India
              </p>

              <a href={MAP_URL} target="_blank" rel="noreferrer">
                Open map <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-icon"><Phone /></span>

            <div>
              <small>CALL US</small>
              <p>+91 91002 58268</p>

              <a href={`tel:+${PHONE}`}>
                Call now <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
