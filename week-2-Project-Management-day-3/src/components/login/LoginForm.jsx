// src/components/login/LoginForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo-img.png";

function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    console.log({
      email,
      password,
    });

    // Store user in localStorage
    localStorage.setItem('user', JSON.stringify({ email }));
    
    // Navigate to dashboard
    navigate("/dashboard");
    setLoading(false);
  };

  return (
    <div className="w-1/2 flex justify-center items-center bg-white">
      <form onSubmit={handleSubmit} className="w-[420px]">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Logo" className="h-8" />
        </div>

        <h1 className="text-5xl font-bold text-center mb-10 text-black">
          Welcome Back!!
        </h1>

        <div className="mb-5">
          <label className="block mb-2 text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-violet-600 focus:border-transparent outline-none"
            required
          />
        </div>

        <div className="mb-2">
          <label className="block mb-2 text-sm font-medium">Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-violet-600 focus:border-transparent outline-none"
            required
          />
        </div>

        <div className="text-right mb-7">
          <a href="#" className="text-violet-600 text-sm hover:underline">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-lg transition disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login Now'}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;