import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    let valid = true;

    if (username.length < 6) {
      setUsernameError("نام کاربری صحیح نمی باشد.");
      valid = false;
    } else {
      setUsernameError("");
    }

    if (password.length < 8 || !/^\d+$/.test(password)) {
      setPasswordError("رمز عبور   صحیح نمی باشد.");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (valid) {
      navigate("/food-menu");
    }
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 rtl px-4">
      <img
        src="/assets/food-logo.jpg"
        alt="Food Logo"
        className="w-32 h-32 mb-6 rounded-full"
      />
      <p className="text-2xl font-bold mb-6 text-center">
        سامانه ثبت سفارش غذا
      </p>

      <form
        className="card w-full max-w-sm bg-white shadow-xl p-6 space-y-4"
        onSubmit={handleSubmit}
      >
        <div className="font-medium">
          <span className="label-text">نام کاربری</span>
          <input
            type="text"
            placeholder="نام کاربری"
            className="input mt-2 focus:outline-none shadow-none"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
          />
          {usernameError && (
            <p className="text-red-500 text-sm mt-1">{usernameError}</p>
          )}
        </div>

        <div className="font-medium">
          <span className="label-text">رمز عبور</span>
          <input
            type="password"
            placeholder="رمز عبور"
            className="input mt-2 focus:outline-none shadow-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {passwordError && (
            <p className="text-red-500 text-sm mt-1">{passwordError}</p>
          )}
        </div>

        <div className="form-control mt-4">
          <button type="submit" className="btn btn-primary w-full">
            ورود
          </button>
        </div>
      </form>
    </div>
  );
}
