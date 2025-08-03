import { Link, useNavigate } from "react-router-dom";
import { ACCESS_TOKEN } from "../constants";

function Nav() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem(ACCESS_TOKEN));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-green-700">
        GreenTodo
      </Link>

      <div>
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-semibold transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-semibold transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Nav;
