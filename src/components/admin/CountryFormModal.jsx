// client/src/components/admin/CountryFormModal.jsx

import React, { useState, useEffect } from "react";

const CountryFormModal = ({ countryToEdit, onSave, onClose }) => {
  const [name, setName] = useState("");

  useEffect(() => {
    if (countryToEdit) {
      setName(countryToEdit.name);
    } else {
      setName(""); // Reset form khi thêm mới
    }
  }, [countryToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Tên quốc gia không được để trống.");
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
          {countryToEdit ? "✏️ Chỉnh sửa Quốc gia" : "➕ Thêm Quốc gia mới"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-200 mb-2 font-medium">
              Tên Quốc gia
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-indigo-500 
                         text-white placeholder-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-pink-500 shadow-inner"
              placeholder="Nhập tên quốc gia..."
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
              {countryToEdit ? "Cập nhật" : "Lưu lại"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CountryFormModal;
