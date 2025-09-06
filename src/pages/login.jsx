import logo from "../assets/food-logo.jpg";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 rtl">
      <img src={logo} alt="Food Logo" className="w-32 h-32 mb-6 rounded-full" />
      <p className="text-2xl font-bold mb-6">خوش آمدید</p>

      <form className="card w-96 bg-white shadow-xl p-6 space-y-4">
        <div className="form-control">
          <span className="label-text">نام کاربری</span>

          <input
            type="text"
            placeholder="نام کاربری"
            className="input input-bordered"
          />
        </div>

        <div className="form-control">
          <span className="label-text">رمز عبور</span>

          <input
            type="password"
            placeholder="رمز عبور"
            className="input input-bordered"
          />
        </div>

        <div className="form-control mt-4">
          <button
            type="submit"
            className="btn btn-primary w-full"
            onClick={() => navigate("/home")}
          >
            ورود
          </button>
        </div>
      </form>
    </div>
  );
}
