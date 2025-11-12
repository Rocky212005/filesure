import { Link } from "react-router-dom";
import useUserStore from "../store/useUserStore";

export default function Navbar() {
  const { user, logout } = useUserStore();
  return (
    <nav className="flex justify-between items-center p-4 bg-blue-600 text-white shadow">
      <h1 className="text-xl font-bold">FileSure Referral App</h1>
      <div className="flex gap-4">
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
