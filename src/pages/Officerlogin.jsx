import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OfficerLogin.css";

function OfficerLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState("");

  function login() {

    if (
      email === "admin@civicai.gov" &&
      password === "admin123" &&
      department !== ""
    ) {

      localStorage.setItem(
        "officerDepartment",
        department
      );

      navigate("/dashboard");

    } else {

      setError(
        "Enter valid credentials and select department"
      );

    }

  }

  return (

    <div className="login-container">

      <div className="login-card">

        <h1>Civic AI</h1>

        <h2>Officer Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br /><br />

        <select
          value={department}
          onChange={(e) =>
            setDepartment(e.target.value)
          }
        >

          <option value="">
            Select Department
          </option>

          <option value="Roads Department">
            Roads Department
          </option>

          <option value="Water Department">
            Water Department
          </option>

          <option value="Sanitation Department">
            Sanitation Department
          </option>

          <option value="Drainage Department">
            Drainage Department
          </option>

          <option value="Electricity Department">
            Electricity Department
          </option>

        </select>

        <br /><br />

        <button onClick={login}>
          Login
        </button>

        {error && (
          <p style={{ color: "red" }}>
            {error}
          </p>
        )}

      </div>

    </div>

  );

}

export default OfficerLogin;