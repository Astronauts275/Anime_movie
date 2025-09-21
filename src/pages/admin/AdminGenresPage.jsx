import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  getAdminGenres,
  deleteGenreApi,
  createGenreApi,
  updateGenreApi,
} from "../../services/apiService";
import GenreFormModal from "../../components/admin/GenreFormModal";

const AdminGenresPage = () => {
  const [genres, setGenres] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGenre, setEditingGenre] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const { accessToken } = useSelector((state) => state.auth);

  // Giữ nguyên logic
  const fetchGenres = useCallback(
    async (search = "") => {
      if (!accessToken) return;
      try {
        setIsLoading(true);
        setError(null);
        const response = await getAdminGenres(accessToken, search);
        setGenres(response.data.data);
      } catch (error) {
        setError("Đã xảy ra lỗi khi tải dữ liệu.");
        console.error("Error fetching genres:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [accessToken]
  );

  useEffect(() => {
    fetchGenres(submittedSearch);
  }, [fetchGenres, submittedSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSubmittedSearch(searchTerm);
  };

  const handleOpenForm = (genre = null) => {
    setEditingGenre(genre);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingGenre(null);
  };

  const handleSave = async (formData) => {
    try {
      if (editingGenre) {
        await updateGenreApi(editingGenre._id, formData, accessToken);
      } else {
        await createGenreApi(formData, accessToken);
      }
      handleCloseForm();
      fetchGenres(submittedSearch);
    } catch (err) {
      alert(err.response?.data?.message || "Không thể lưu thể loại.");
    }
  };

  const handleDelete = async (genreId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa thể loại này không?")) {
      try {
        await deleteGenreApi(genreId, accessToken);
        fetchGenres(submittedSearch);
      } catch (err) {
        alert("Đã xảy ra lỗi khi xóa thể loại!");
        console.error("Error deleting genre:", err);
      }
    }
  };

  return (
    <div className="flex flex-col w-full h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 bg-black/40 backdrop-blur-md border-b border-purple-500 shadow-lg">
        <h1 className="text-3xl font-bold tracking-wider text-pink-400 drop-shadow-md">
          🌀 Quản lý Thể loại ({genres.length})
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
              placeholder="🔎 Tìm theo tên hoặc slug..."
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
            + Thêm Thể loại mới
          </button>
        </div>

        {/* Genres list */}
        {isLoading ? (
          <p className="text-center text-pink-300 animate-bounce">
            Đang tải danh sách thể loại...
          </p>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <div className="space-y-3">
            {genres.length > 0 ? (
              genres.map((genre) => (
                <div
                  key={genre._id}
                  className="bg-black/50 backdrop-blur-md rounded-2xl border border-indigo-600 shadow-md p-4 grid grid-cols-2 md:grid-cols-3 gap-4 items-center hover:scale-[1.01] transition"
                >
                  {/* Mobile view */}
                  <div className="md:hidden col-span-2 space-y-2">
                    <div>
                      <span className="font-semibold">Tên:</span> {genre.name}
                    </div>
                    <div>
                      <span className="font-semibold">Slug:</span> {genre.slug}
                    </div>
                  </div>

                  {/* Desktop view */}
                  <span className="hidden md:block font-semibold text-pink-300">
                    {genre.name}
                  </span>
                  <span className="hidden md:block text-gray-300">
                    {genre.slug}
                  </span>

                  {/* Actions */}
                  <div className="col-span-2 md:col-span-1 flex justify-end gap-4">
                    <button
                      onClick={() => handleOpenForm(genre)}
                      className="font-medium text-blue-400 hover:underline"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(genre._id)}
                      className="font-medium text-red-400 hover:underline"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center py-8 text-gray-400">
                Không tìm thấy thể loại nào.
              </p>
            )}
          </div>
        )}
      </main>

      {/* Form Modal */}
      {isFormOpen && (
        <GenreFormModal
          genreToEdit={editingGenre}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default AdminGenresPage;
