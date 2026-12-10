import ImageOrPlaceholder from "../components/ImageOrPlaceholder";
import { ArrowUpRight } from "lucide-react";


function About() {
  return (
    <section className="intro section-pad page-width" id="about">
      <div className="intro-image-wrap">
        <ImageOrPlaceholder
          src="/images/hotel-interior.jpg"
          alt="Hotel RR Residency interior"
          className="intro-image"
        />
        <div className="image-caption">
          <span>HOTEL RR RESIDENCY</span>
          <small>Mustafa Nagar · Khammam</small>
        </div>
      </div>

      <div className="intro-copy">
        <p className="eyebrow">A PLACE TO FEEL AT EASE</p>

        <h2>
          Simple comfort,
          <br />
          <em>thoughtfully cared for.</em>
        </h2>

        <p>
          Hotel RR Residency offers comfortable and budget-friendly accommodation
          for travellers, families and guests. We focus on well-maintained rooms,
          essential amenities and a pleasant stay—whether you are visiting
          Khammam for business or personal reasons.
        </p>

        <a className="text-link dark-link" href="/contact">
          Get in touch <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

export default About;