// client/src/pages/GenrePage.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMoviesByGenreSlug } from "../services/apiService";
import MovieCard from "../components/common/MovieCard";
import bgImage from "../assets/bn_genre.jpg";

const GenrePage = () => {
  const { genreSlug } = useParams();
  const [movies, setMovies] = useState([]);
  const [genreName, setGenreName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      if (!genreSlug) return;
      try {
        setIsLoading(true);
        setError(null);
        const response = await getMoviesByGenreSlug(genreSlug);
        setMovies(response.data.data.movies);
        setGenreName(response.data.data.genre.name);
      } catch (err) {
        console.error("Lỗi khi tải phim theo thể loại:", err);
        setError("Không thể tải dữ liệu cho thể loại này.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovies();
  }, [genreSlug]);

  if (isLoading) {
    return <div className="text-center p-10">Đang tải phim...</div>;
  }

  if (error) {
    return <div className="text-center p-10 text-red-500">{error}</div>;
  }

  return (
    <div
      className="min-h-screen text-white relative"
      style={{
  backgroundImage: `url(${bgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
}}
    >
      {/* Overlay tối */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10">
        {/* Hero section */}
        <div className="w-full h-[250px] flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl font-extrabold text-green-400 drop-shadow-lg mb-4">
            {genreName || genreSlug}
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg">
            Danh sách phim thể loại <b>{genreName || genreSlug}</b> được chọn lọc
            và cập nhật mới nhất.
          </p>
        </div>

        {/* Danh sách phim */}
        <div className="max-w-6xl mx-auto px-6 pb-12">
          {movies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {movies.map((movie) => (
                <div key={movie._id} className="flex-shrink-0">
                  <MovieCard key={movie._id} movie={movie} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-300">
              Không có phim nào thuộc thể loại này.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default GenrePage;
