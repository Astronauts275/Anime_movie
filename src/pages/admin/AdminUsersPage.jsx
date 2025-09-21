import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  getAdminUsers,
  deleteUserApi,
  createUserApi,
  updateUserApi,
} from "../../services/apiService";
import UserFormModal from "../../components/admin/UserFormModal";

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const { accessToken } = useSelector((state) => state.auth);

  const fetchUsers = useCallback(
    async (search = "") => {
      if (!accessToken) return;
      try {
        setIsLoading(true);
        const response = await getAdminUsers(accessToken, search);
        setUsers(response.data.data);
      } catch (error) {
        setError("Đã xảy ra lỗi khi tải dữ liệu người dùng.");
        console.error("Error fetching users:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [accessToken]
  );

  useEffect(() => {
    fetchUsers(submittedSearch);
  }, [fetchUsers, submittedSearch]);

  const handleOpenForm = (user = null) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingUser(null);
  };

  const handleSave = async (formData) => {
    try {
      if (editingUser) {
        await updateUserApi(editingUser._id, formData, accessToken);
      } else {
        await createUserApi(formData, accessToken);
      }
      handleCloseForm();
      fetchUsers(submittedSearch);
    } catch (err) {
      alert(err.response?.data?.message || "Không thể lưu người dùng.");
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa người dùng này không?")) {
      try {
        await deleteUserApi(userId, accessToken);
        fetchUsers(submittedSearch);
      } catch (err) {
        alert("Đã xảy ra lỗi khi xóa người dùng!");
        console.error("Error deleting user:", err);
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSubmittedSearch(searchTerm);
  };

  return (
    <div className="flex flex-col w-full h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 bg-black/40 backdrop-blur-md border-b border-purple-500 shadow-lg flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-wider text-pink-400 drop-shadow-md">
          Quản lý User ({users.length})
        </h1>
        <button
          onClick={() => handleOpenForm(null)}
          className="bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2 rounded-lg shadow-md text-white font-semibold hover:scale-105 transition"
        >
          + Thêm User mới
        </button>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
        {/* Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex gap-3 items-center bg-black/40 border border-pink-600 rounded-xl px-4 py-2"
        >
          <input
            type="text"
            placeholder="🔍 Tìm theo username hoặc email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow bg-transparent focus:outline-none text-white placeholder-gray-400"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 rounded-lg hover:scale-105 transition"
          >
            Tìm
          </button>
        </form>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden shadow-lg bg-black/40 border border-indigo-600 backdrop-blur-md">
          <table className="w-full text-left">
            <thead className="bg-black/60 border-b border-purple-600 text-indigo-300">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="text-center py-6 text-pink-300">
                    Đang tải...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={4} className="text-center py-6 text-red-400">
                    {error}
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-700 hover:bg-pink-600/10 transition"
                  >
                    {/* User + avatar */}
                    <td className="px-4 py-3 flex items-center gap-3">
                      <img
                        src={
                          user.avatar ||
                          `https://ui-avatars.com/api/?name=${user.username}`
                        }
                        alt="avatar"
                        className="w-10 h-10 rounded-full object-cover border border-pink-400"
                      />
                      <span className="font-semibold text-pink-300">
                        {user.username}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-gray-200">{user.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-lg text-sm font-bold ${
                          user.role === "admin"
                            ? "bg-red-600/40 text-red-300 border border-red-400"
                            : "bg-indigo-600/40 text-indigo-300 border border-indigo-400"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-4">
                      <button
                        onClick={() => handleOpenForm(user)}
                        className="text-blue-400 hover:underline"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="text-red-400 hover:underline"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-6 text-gray-400 italic"
                  >
                    Không tìm thấy người dùng nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal thêm/sửa */}
      {isFormOpen && (
        <UserFormModal
          userToEdit={editingUser}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default AdminUsersPage;
