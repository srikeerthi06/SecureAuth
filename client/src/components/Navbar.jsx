import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-6 text-white">

      <h1 className="text-3xl font-bold">
        Secure<span className="text-blue-500">Auth</span>
      </h1>

      <div className="space-x-4">

        <Link to="/login">
          <button className="px-5 py-2 rounded-lg border border-blue-500 hover:bg-blue-500 transition">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition">
            Get Started
          </button>
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;