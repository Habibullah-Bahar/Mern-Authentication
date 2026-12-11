import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Password do not match.");
      return;
    }
    setLoading(true);

    try {
      const response = await api.put("/password/reset/" + token, {
        password: password,
        confirmPassword: confirmPassword,
      });
      toast.success(response.data.message);
      setUser(response.data.user);
      navigate("/");
    } catch (error) {
      if (error.response) toast.error(error.response.data.message);
      else toast.error("Server is not responding.");
    }
    setLoading(false);
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-indigo-100 via-white to-purple-100 px-4 font-mono">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl shadow-indigo-200/60"
      >
        <h1 className="text-center text-2xl font-bold text-gray-800">
          Reset password
        </h1>
        <p className="mt-2 text-center text-sm text-gray-500">
          Choose a new password for your account.
        </p>

        <label className="mt-8 mb-1 block text-sm font-medium text-gray-700">
          New password
        </label>
        <input
          type="password"
          placeholder="Min 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        />

        <label className="mt-5 mb-1 block text-sm font-medium text-gray-700">
          Confirm password
        </label>
        <input
          type="password"
          placeholder="Re-enter password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={8}
          className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white shadow-lg shadow-indigo-300 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Resetting..." : "Reset password"}
        </button>

        <p className="mt-6 text-center text-sm text-gray-600">
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:underline"
          >
            Back to login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default ResetPassword;
