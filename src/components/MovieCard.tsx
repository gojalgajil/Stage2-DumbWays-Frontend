import { Button } from "@/components/ui/button";

type Props = {
  movie: any;
  onFav: () => void;
};

export default function AnimeMovieCard({ movie, onFav }: Props) {
  const imageUrl = movie.images?.jpg?.image_url;

  return (
    <div className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition">
      <img
        src={imageUrl || "https://placehold.co/300x400"}
        className="w-full h-64 object-cover"
        alt={movie.title}
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{movie.title}</h3>
        {movie.title_english && (
          <p className="text-sm text-gray-500">{movie.title_english}</p>
        )}
        <p className="text-sm text-gray-500">Score: {movie.score}</p>

        <Button 
          className="mt-3 w-full"
          onClick={onFav}
        >
          + Add to Favorites
        </Button>
      </div>
    </div>
  );
}
