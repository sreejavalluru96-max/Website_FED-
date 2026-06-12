import { useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ClinicContext } from "../context/ClinicContext";

function Appointment() {

  const [name, setName] = useState("");

  const emailRef = useRef();

  const navigate = useNavigate();

  const { isLoggedIn } =
    useContext(ClinicContext);

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!emailRef.current.value.trim()) {
      alert("Please enter your email");
      return;
    }

    alert(
      `Appointment Booked\n${name}\n${emailRef.current.value}`
    );
  };

  return (
    <section className="appointment">
      <h2 className="section-title">
        Book Appointment
      </h2>

      <form
        className="appointment-form"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e)=>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          ref={emailRef}
        />

        <button
          className="btn"
          type="submit"
        >
          Book Now
        </button>
      </form>
    </section>
  );
}

export default Appointment;