import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    // هنا ممكن تضيف API call أو تحقق من البيانات
    console.log("Name:", name, "Email:", email, "Password:", password);

    // مثال توجيه بعد التسجيل
    navigate("/login"); // يروح لصفحة Login بعد التسجيل
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <form
        className="p-4 shadow-sm rounded"
        style={{ width: "400px", backgroundColor: "#fff" }}
        onSubmit={handleRegister}
      >
        <h3 className="mb-4 text-center">Register</h3>

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-warning w-100 mb-3"     style={{ backgroundColor: "#198754", borderColor: "#198754", color: "#fff" }}>
          Register
        </button>

        <p className="text-center">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
