import logo from "../assets/food-logo.jpg";

export default function Header() {
  return (
    <header className="reletive  w-full flex">
      <div className="absolute left-0 w-full bg-red-500 text-white p-4 text-center font-bold">
        به سامانه سفارش غذا خوش آمدید!
      </div>
      <img
        src={logo}
        alt="لوگو"
        className="w-full h-[400px] object-cover"
      />
    </header>
  );
}
