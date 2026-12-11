import { Navigate, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useRef, useState } from "react";

const OtpVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();

  const email = location.state ? location.state.email : null;

  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const inputRefs = useRef([]);

  if (!email) return <Navigate to="/register" replace />;

  const handleChange = (e, index) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1);

    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < 4) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 5);

    if (pasted === "") return;

    const newOtp = ["", "", "", "", ""];
    for (let i = 0; i < pasted.length; i++) {
      newOtp[i] = pasted[i];
    }
    setOtp(newOtp);

    const lastIndex = pasted.length < 5 ? pasted.length : 4;
    inputRefs.current[lastIndex].focus();
  };

  const otpCode = otp.join("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/otp-verification", {
        email: email,
        OTP: otpCode,
      });

      toast.success(response.data.message);
      setUser(response.data.user);

      navigate("/");
    } catch (error) {
      if (error.response) toast.error(error.response.data.message);
      else toast.error("Server is not responding");
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-indigo-100 via-white to-purple-100 px-4 font-mono">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl shadow-indigo-200/60"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="white"
            className="h-8 w-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-800">Verify your email</h1>

        <p className="mt-2 text-sm text-gray-500">
          We sent a 5-digit code to
        </p>
        <p className="text-sm font-semibold text-indigo-600">{email}</p>

        <div className="my-8 flex justify-center gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              autoFocus={index === 0}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className={
                "h-14 w-12 rounded-xl border-2 text-center text-2xl font-bold text-gray-800 outline-none transition " +
                (digit
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 bg-gray-50") +
                " focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              }
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={loading || otpCode.length !== 5}
          className="w-full cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-purple-700 py-3 font-semibold text-white shadow-lg shadow-indigo-300 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        <p className="mt-6 text-xs text-gray-400">
          The code expires in 10 minutes.
        </p>
      </form>
    </div>
  );
};

export default OtpVerification;