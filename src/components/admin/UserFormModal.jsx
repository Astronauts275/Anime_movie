import React, { useState, useEffect } from 'react';

const UserFormModal = ({ userToEdit, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'user',
    });
    const [error, setError] = useState("");

    const isEditing = !!userToEdit;

    useEffect(() => {
        if (isEditing) {
            setFormData({
                username: userToEdit.username,
                email: userToEdit.email,
                role: userToEdit.role,
                password: '', // Password không được hiển thị
            });
        } else {
            setFormData({ username: '', email: '', password: '', role: 'user' });
        }
        setError("");
    }, [userToEdit, isEditing]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.username.trim() || !formData.email.trim() || (!isEditing && !formData.password)) {
            setError("Vui lòng điền đầy đủ thông tin bắt buộc.");
            return;
        }
        setError("");
        const finalData = { ...formData };
        if (!finalData.password) delete finalData.password;
        onSave(finalData);
    };

    const handleClose = () => {
        setFormData({ username: '', email: '', password: '', role: 'user' });
        setError("");
        onClose();
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
            <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white p-6 rounded-2xl shadow-2xl w-full max-w-lg border border-pink-500/70">
                <h2 className="text-2xl font-bold mb-6 text-pink-400 drop-shadow-md text-center">
                    {isEditing ? '✏️ Chỉnh sửa Người dùng' : '➕ Thêm Người dùng mới'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-200 mb-1 font-medium">Tên người dùng</label>
                        <input
                            autoFocus
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-indigo-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-inner"
                            placeholder="Nhập tên người dùng..."
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-200 mb-1 font-medium">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-indigo-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-inner"
                            placeholder="Nhập email..."
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-200 mb-1 font-medium">Mật khẩu</label>
                        <input
                            type="password"
                            name="password"
                            placeholder={isEditing ? 'Để trống nếu không muốn đổi' : 'Nhập mật khẩu...'}
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-indigo-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-inner"
                            required={!isEditing}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-200 mb-1 font-medium">Vai trò</label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-indigo-500 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-inner"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    {error && <p className="text-red-400 text-sm">{error}</p>}

                    <div className="flex justify-end gap-4 pt-4">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 rounded-lg bg-gray-600 text-white font-medium hover:bg-gray-700 transition shadow"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold drop-shadow-md hover:bg-pink-600 hover:shadow-pink-400/50 transition shadow"
                        >
                            {isEditing ? "Cập nhật" : "Lưu lại"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserFormModal;
