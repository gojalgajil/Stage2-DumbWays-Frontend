import { useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const fav = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(fav);
  }, []);

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {favorites.length === 0 ? (
        <p className="text-center w-full col-span-full text-gray-500">
          No favorites yet.
        </p>
      ) : (
        favorites.map((m, i) => (
          <MovieCard key={i} movie={m} onFav={() => {}} />
        ))
      )}
    </div>
  );
}
