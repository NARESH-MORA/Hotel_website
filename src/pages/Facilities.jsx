
import {
  Snowflake,
  Wifi,
  Sparkles,
  Utensils,
} from "lucide-react";

function Facilities() {
  return (
    <section className="facilities section-pad page-width" id="facilities">
      <div className="facilities-heading">
        <p className="eyebrow">THE ESSENTIALS</p>

        <h2>
          Everything you need
          <br />
          <em>for a pleasant stay.</em>
        </h2>
      </div>

      <div className="amenity-grid">
        <div className="amenity">
          <span><Snowflake /></span>
          <h3>Air conditioning</h3>
          <p>Rooms equipped with AC for your comfort.</p>
        </div>

        <div className="amenity">
          <span><Wifi /></span>
          <h3>Free Wi-Fi</h3>
          <p>Stay connected during your visit.</p>
        </div>

        <div className="amenity">
          <span><Sparkles /></span>
          <h3>Room cleaning</h3>
          <p>Well-maintained rooms for a comfortable stay.</p>
        </div>

        <div className="amenity">
          <span><Utensils /></span>
          <h3>Food room service</h3>
          <p>Food service delivered to your room.</p>
        </div>
      </div>
    </section>
  );
}

export default Facilities;
