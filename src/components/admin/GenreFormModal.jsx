import React, { useState, useEffect } from "react";

const GenreFormModal = ({ genreToEdit, onSave, onClose }) => {
  const [name, setName] = useState("");

  useEffect(() => {
    if (genreToEdit) {
      setName(genreToEdit.name);
    }
  }, [genreToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Tên thể loại không được để trống.");
      return;
    }
    onSave({ name });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
      <div
        className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black 
                   text-white p-6 rounded-2xl shadow-2xl w-full max-w-md 
                   border border-pink-500/70"
      >
        {/* Tiêu đề */}
        <h2 className="text-2xl font-bold mb-6 text-pink-400 drop-shadow-md text-center">
          {genreToEdit ? "✏️ Chỉnh sửa Thể loại" : "➕ Thêm Thể loại mới"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-200 mb-2 font-medium">
              Tên Thể loại
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-indigo-500 
                         text-white placeholder-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-pink-500 shadow-inner"
              placeholder="Nhập tên thể loại..."
              required
            />
          </div>

          {/* Nút hành động */}
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-600 text-white font-medium 
                         hover:bg-gray-700 transition shadow"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold 
                         drop-shadow-md hover:bg-pink-600 hover:shadow-pink-400/50 
                         transition shadow"
            >
              Lưu lại
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GenreFormModal;
