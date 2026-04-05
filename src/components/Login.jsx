import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // هنا ممكن تضيف تحقق من البيانات أو API call
    console.log("Email:", email, "Password:", password);

    // مثال توجيه بعد تسجيل الدخول
    navigate("/"); // يروح للصفحة الرئيسية
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <form
        className="p-4 shadow-sm rounded"
        style={{ width: "400px", backgroundColor: "#fff" }}
        onSubmit={handleLogin}
      >
        <h3 className="mb-4 text-center">Login</h3>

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

       <button
  type="submit"
  className="btn w-100 mb-3"
  style={{ backgroundColor: "#198754", borderColor: "#198754", color: "#fff" }}
>
  Login
</button>


        <p className="text-center">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
