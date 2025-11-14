import axios from "axios";

export async function fetchAnimeMovies(page = 1) {
  const res = await axios.get("https://api.jikan.moe/v4/anime", {
    params: { type: "movie", page }
  });
  return res.data.data; // ini array anime
}