import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";


const Register = () => { 
  const navigate = useNavigate();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("+880");
  
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      const response = await api.post("/register", {
        name: name,
        email: email,
        phone: phone,
        password: password,
        verificationMethod: "email",
      });
  
      toast.success(response.data.message);
  
      navigate("/otp-verification", { state: { email: email } });
    } catch (error) {
      if (error.response) toast.error(error.response.data.message);
      else toast.error("Server is not responding");
    }
    setLoading(false);
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 font-mono ">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 shadow"
      >
        <h1 className="text-2xl font-bold text-gray-800">Create account</h1>

        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-500"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-500"
        />

        <input
          type="text"
          placeholder="+8801XXXXXXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-500"
        />



        <input
          type="password"
          placeholder="Password (min 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-gray-600 py-2 font-medium text-white hover:bg-gray-700 disabled:opacity-60 cursor-pointer"
        >
          {loading ? "Please wait..." : "Register"}
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
