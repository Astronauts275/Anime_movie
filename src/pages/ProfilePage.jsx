// client/src/pages/ProfilePage.jsx

import React, { useState } from 'react';
import { FaUser, FaShieldAlt, FaHeart } from 'react-icons/fa';
import UpdateProfile from '../components/profile/UpdateProfile';
import UpdatePassword from '../components/profile/UpdatePassword';
import FavoriteList from '../components/profile/FavoriteList';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <UpdateProfile />;
      case 'security':
        return <UpdatePassword />;
      case 'favorites':
        return <FavoriteList />;
      default:
        return <UpdateProfile />;
    }
  };

  const NavLink = ({ tabName, icon, label }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${
        activeTab === tabName
          ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600 text-black shadow-lg'
          : 'text-gray-300 hover:bg-blue-900/30 hover:text-cyan-400'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white py-12 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600 drop-shadow-lg">
          Cài đặt Tài khoản
        </h1>

        <div className="lg:flex gap-12">
          {/* --- Sidebar Menu --- */}
          <aside className="lg:w-1/4 mb-8 lg:mb-0">
            <nav className="space-y-3">
              <NavLink tabName="profile" label="Thông tin cá nhân" icon={<FaUser />} />
              <NavLink tabName="security" label="Đổi mật khẩu" icon={<FaShieldAlt />} />
              <NavLink tabName="favorites" label="Phim đã lưu" icon={<FaHeart />} />
            </nav>
          </aside>

          {/* --- Content Area --- */}
          <main className="lg:w-3/4">
            <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl border border-blue-700/50">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
