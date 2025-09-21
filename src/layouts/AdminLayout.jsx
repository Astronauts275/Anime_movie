import React, { useState } from "react";
import { Outlet, NavLink, Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaFilm,
  FaThList,
  FaUsers,
  FaGlobe,
  FaComment,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";

// Component NavLink Sidebar
const SidebarNavLink = ({ to, icon, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
        isActive
          ? "bg-pink-500 text-white shadow-lg"
          : "text-gray-300 hover:bg-pink-600/30 hover:text-white"
      }`
    }
  >
    {icon}
    <span className="ml-3">{children}</span>
  </NavLink>
);

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-6 text-center border-b border-purple-600">
        <Link to="/" className="text-2xl font-extrabold text-pink-400">
          POPKID-TV
        </Link>
        <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-4 space-y-2">
        <SidebarNavLink to="/admin" end icon={<FaTachometerAlt />}>
          Dashboard
        </SidebarNavLink>
        <SidebarNavLink to="/admin/movies" icon={<FaFilm />}>
          Quản lý Phim
        </SidebarNavLink>
        <SidebarNavLink to="/admin/genres" icon={<FaThList />}>
          Quản lý Thể loại
        </SidebarNavLink>
        <SidebarNavLink to="/admin/countries" icon={<FaGlobe />}>
          Quản lý Quốc gia
        </SidebarNavLink>
        <SidebarNavLink to="/admin/users" icon={<FaUsers />}>
          Quản lý User
        </SidebarNavLink>
        <SidebarNavLink to="/admin/comments" icon={<FaComment />}>
          Quản lý Bình luận
        </SidebarNavLink>
      </nav>

      {/* Logout */}
      <div className="px-4 py-4 border-t border-purple-600">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-2.5 text-sm font-medium rounded-lg text-red-400 hover:bg-red-600/30 hover:text-red-300"
        >
          <FaSignOutAlt />
          <span className="ml-3">Đăng xuất</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen text-white bg-gradient-to-br from-purple-900 via-indigo-900 to-black">
      {/* Sidebar Mobile */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-black/70 backdrop-blur-md text-white border-r border-purple-600 transition duration-300 transform lg:hidden ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </div>

      {/* Sidebar Desktop */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64 bg-black/70 backdrop-blur-md border-r border-purple-600">
          <SidebarContent />
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex justify-between items-center bg-black/40 backdrop-blur-md border-b border-purple-600 shadow-lg p-4 lg:justify-end">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-pink-400 lg:hidden"
          >
            <FaBars className="h-6 w-6" />
          </button>
          <div className="flex items-center">
            <span className="text-sm font-medium mr-2">{user?.username}</span>
            <img
              src={
                user?.avatar || `https://ui-avatars.com/api/?name=${user?.username}`
              }
              alt="avatar"
              className="w-8 h-8 rounded-full object-cover border border-pink-400"
            />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="p-6 space-y-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Overlay Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default AdminLayout;
