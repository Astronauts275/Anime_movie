// client/src/pages/admin/AdminCountriesPage.jsx

import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  getAdminCountries,
  deleteCountryApi,
  createCountryApi,
  updateCountryApi,
} from "../../services/apiService";
import CountryFormModal from "../../components/admin/CountryFormModal";

const AdminCountriesPage = () => {
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCountry, setEditingCountry] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const { accessToken } = useSelector((state) => state.auth);

  // Fetch data giữ nguyên
  const fetchCountries = useCallback(
    async (search = "") => {
      if (!accessToken) return;
      try {
        setIsLoading(true);
        const response = await getAdminCountries(accessToken, search);
        setCountries(response.data.data);
      } catch (error) {
        setError("Đã xảy ra lỗi khi tải dữ liệu.");
        console.error("Error fetching countries:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [accessToken]
  );

  useEffect(() => {
    fetchCountries(submittedSearch);
  }, [fetchCountries, submittedSearch]);

  const handleOpenForm = (country = null) => {
    setEditingCountry(country);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingCountry(null);
  };

  const handleSave = async (formData) => {
    try {
      if (editingCountry) {
        await updateCountryApi(editingCountry._id, formData, accessToken);
      } else {
        await createCountryApi(formData, accessToken);
      }
      handleCloseForm();
      fetchCountries(submittedSearch);
    } catch (err) {
      alert(err.response?.data?.message || "Không thể lưu quốc gia.");
    }
  };

  const handleDelete = async (countryId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa quốc gia này không?")) {
      try {
        await deleteCountryApi(countryId, accessToken);
        fetchCountries(submittedSearch);
      } catch (err) {
        alert("Đã xảy ra lỗi khi xóa quốc gia!");
        console.error("Error deleting country:", err);
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSubmittedSearch(searchTerm);
  };

  return (
    <div className="flex flex-col w-full h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 bg-black/40 backdrop-blur-md border-b border-blue-500 shadow-lg">
        <h1 className="text-3xl font-bold tracking-wider text-cyan-400 drop-shadow-md">
          🌍 Quản lý Quốc gia ({countries.length})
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
              className="flex-grow px-3 py-2 rounded-lg bg-black/40 border border-blue-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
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
            + Thêm Quốc gia mới
          </button>
        </div>

        {/* Countries list */}
        {isLoading ? (
          <p className="text-center text-cyan-300 animate-bounce">
            Đang tải danh sách quốc gia...
          </p>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <div className="space-y-3">
            {countries.length > 0 ? (
              countries.map((country) => (
                <div
                  key={country._id}
                  className="bg-black/50 backdrop-blur-md rounded-2xl border border-blue-600 shadow-md p-4 grid grid-cols-2 md:grid-cols-3 gap-4 items-center hover:scale-[1.01] transition"
                >
                  {/* Mobile view */}
                  <div className="md:hidden col-span-2 space-y-2">
                    <div>
                      <span className="font-semibold">Tên:</span> {country.name}
                    </div>
                    <div>
                      <span className="font-semibold">Slug:</span> {country.slug}
                    </div>
                  </div>

                  {/* Desktop view */}
                  <span className="hidden md:block font-semibold text-cyan-300">
                    {country.name}
                  </span>
                  <span className="hidden md:block text-gray-300">
                    {country.slug}
                  </span>

                  {/* Actions */}
                  <div className="col-span-2 md:col-span-1 flex justify-end gap-4">
                    <button
                      onClick={() => handleOpenForm(country)}
                      className="font-medium text-blue-400 hover:underline"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(country._id)}
                      className="font-medium text-red-400 hover:underline"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center py-8 text-gray-400">
                Không tìm thấy quốc gia nào.
              </p>
            )}
          </div>
        )}
      </main>

      {/* Form Modal */}
      {isFormOpen && (
        <CountryFormModal
          countryToEdit={editingCountry}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default AdminCountriesPage;
