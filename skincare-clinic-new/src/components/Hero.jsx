import { Link } from "react-router-dom";
import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
      <h1>
      GlowCare
      <br />
      Skincare Clinic
     </h1>

        <p>Healthy Skin Begins Here</p>

        <Link to="/appointment">
          <button className="btn">
            Book Appointment
          </button>
        </Link>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="GlowCare" />
      </div>

    </section>
  );
}

export default Hero;