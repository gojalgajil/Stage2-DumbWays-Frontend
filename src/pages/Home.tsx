import { useEffect, useState } from "react";
import { fetchAnimeMovies } from "@/api/movie"; // ganti ini
import MovieCard from "@/components/MovieCard";

export default function Home() {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    fetchAnimeMovies().then((data) => {
      setMovies(data); // data = response.data.data dari Jikan
    });
  }, []);

  function addToFav(movie: any) {
    const fav = JSON.parse(localStorage.getItem("favorites") || "[]");
    fav.push(movie);
    localStorage.setItem("favorites", JSON.stringify(fav));
  }

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((m) => (
        <MovieCard 
          key={m.mal_id}      // Jikan pakai mal_id
          movie={m}
          onFav={() => addToFav(m)}
        />
      ))}
    </div>
  );
}
