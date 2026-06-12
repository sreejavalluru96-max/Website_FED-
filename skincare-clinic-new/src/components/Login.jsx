import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClinicContext } from "../context/ClinicContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setIsLoggedIn } = useContext(ClinicContext);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    setIsLoggedIn(true);
    alert("Login Successful");

    navigate("/");
  };

  return (
    <section className="login">
      <h2 className="section-title">Login</h2>

      <form
        className="appointment-form"
        onSubmit={handleLogin}
      >
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="btn"
          type="submit"
        >
          Login
        </button>
      </form>
    </section>
  );
}

export default Login;