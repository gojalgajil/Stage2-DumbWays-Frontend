import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const { pathname } = useLocation();

  function handleLogout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  const linkClass = (path: string) =>
    `px-3 py-1 rounded-md transition ${
      pathname === path
        ? "bg-primary text-white"
        : "hover:bg-gray-200 dark:hover:bg-gray-700"
    }`;

  return (
    <nav className="backdrop-blur bg-white/70 dark:bg-black/40 px-6 py-3 border-b shadow-sm flex justify-between items-center">
      <div className="font-bold text-2xl">🎬 MovieList</div>

      <div className="flex items-center gap-3">
        <Link to="/" className={linkClass("/")}>Home</Link>
        <Link to="/favorites" className={linkClass("/favorites")}>Favorites</Link>

        {token ? (
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <Button asChild>
            <Link to="/login">Login</Link>
          </Button>
        )}
      </div>
    </nav>
  );
}

