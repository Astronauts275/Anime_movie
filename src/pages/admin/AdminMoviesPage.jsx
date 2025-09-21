import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  getAdminMovies,
  deleteMovieApi,
  createMovieApi,
  updateMovieApi,
} from "../../services/apiService";
import MovieFormModal from "../../components/admin/MovieFormModal";

const AdminMoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { accessToken } = useSelector((state) => state.auth);

  const fetchMovies = useCallback(
    async (page = 1, search = "") => {
      if (!accessToken) return;
      try {
        setIsLoading(true);
        setError(null);
        const response = await getAdminMovies(accessToken, page, search);
        setMovies(response.data.data);
        setPagination(response.data.pagination);
        setCurrentPage(page);
      } catch (error) {
        setError("Đã xảy ra lỗi khi tải dữ liệu.");
        console.error("Error fetching movies:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [accessToken]
  );

  useEffect(() => {
    fetchMovies(1, submittedSearch);
  }, [fetchMovies, submittedSearch]);

  const handleOpenForm = (movie = null) => {
    setEditingMovie(movie);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingMovie(null);
  };

  const handleSave = async (formData) => {
    try {
      if (editingMovie) {
        await updateMovieApi(editingMovie._id, formData, accessToken);
      } else {
        await createMovieApi(formData, accessToken);
      }
      handleCloseForm();
      fetchMovies(1, submittedSearch);
    } catch (err) {
      alert(err.response?.data?.message || "Không thể lưu phim.");
    }
  };

  const handleDelete = async (movieId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bộ phim này không?")) {
      try {
        await deleteMovieApi(movieId, accessToken);
        fetchMovies(currentPage, submittedSearch);
      } catch (err) {
        alert("Đã xảy ra lỗi khi xóa phim!");
        console.error("Error deleting movie:", err);
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSubmittedSearch(searchTerm);
  };

  const handlePageChange = (page) => {
    if (page !== currentPage && page >= 1 && page <= pagination.totalPages) {
      fetchMovies(page, submittedSearch);
    }
  };

  return (
    <div className="flex flex-col w-full h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 bg-black/40 backdrop-blur-md border-b border-purple-500 shadow-lg">
        <h1 className="text-3xl font-bold tracking-wider text-pink-400 drop-shadow-md">
          🎬 Quản lý Phim ({pagination?.totalItems || 0})
        </h1>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
        {/* Search + Add */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <form
            onSubmit={handleSearchSubmit}
            className="flex w-full sm:w-auto flex-grow gap-2"
          >
            <input
              type="text"
              placeholder="🔎 Tìm theo tên phim..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-grow px-3 py-2 rounded-lg bg-black/40 border border-indigo-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg shadow text-white font-medium"
            >
              Tìm
            </button>
          </form>

          <button
            onClick={() => handleOpenForm(null)}
            className="bg-pink-500 text-white px-4 py-2 rounded-lg shadow hover:bg-pink-600 transition w-full sm:w-auto"
          >
            + Thêm Phim mới
          </button>
        </div>

        {/* Movie list */}
        {isLoading ? (
          <p className="text-center text-pink-300 animate-bounce">
            Đang tải danh sách phim...
          </p>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <div className="space-y-4">
            {movies.length > 0 ? (
              movies.map((movie) => (
                <div
                  key={movie._id}
                  className="flex flex-col md:flex-row items-center gap-4 bg-black/50 backdrop-blur-md p-4 rounded-2xl border border-indigo-600 shadow-lg hover:scale-[1.01] transition"
                >
                  <img
                    src={movie.thumb_url}
                    alt={movie.name}
                    className="w-20 h-28 object-cover rounded-lg shadow"
                  />
                  <div className="flex-grow">
                    <p className="font-bold text-lg text-pink-300">
                      {movie.name}
                    </p>
                    <p className="text-sm text-gray-300">
                      {movie.origin_name} ({movie.year})
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        movie.status === "published"
                          ? "bg-green-600/30 text-green-300 border border-green-500"
                          : "bg-yellow-600/30 text-yellow-200 border border-yellow-500"
                      }`}
                    >
                      {movie.status === "published" ? "Công khai" : "Bản nháp"}
                    </span>
                    <button
                      onClick={() => handleOpenForm(movie)}
                      className="text-blue-400 hover:underline"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(movie._id)}
                      className="text-red-400 hover:underline"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center py-8 text-gray-400">
                Không tìm thấy phim nào.
              </p>
            )}
          </div>
        )}

        {/* Pagination */}
        {pagination?.totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-1 rounded-lg shadow ${
                    page === currentPage
                      ? "bg-pink-600 text-white"
                      : "bg-black/40 text-gray-300 hover:bg-indigo-700/50"
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>
        )}
      </main>

      {/* Form Modal */}
      {isFormOpen && (
        <MovieFormModal
          movieToEdit={editingMovie}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default AdminMoviesPage;
