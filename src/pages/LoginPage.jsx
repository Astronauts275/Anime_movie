// LoginPage.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { loginUser } from '../redux/slices/authSlice';
import bgMovie from '../assets/bg-movie.jpg';
import bgBigMovie from '../assets/bgBig-movie.jpg';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isLoading, error } = useSelector((state) => state.auth);
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const resultAction = await dispatch(loginUser(formData)).unwrap();
      const targetPath =
        resultAction.user?.role === 'admin' && from === '/' ? '/admin' : from;
      navigate(targetPath, { replace: true });
    } catch (rejectedValue) {
      console.error('Đăng nhập thất bại:', rejectedValue);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="relative h-screen w-full flex items-center justify-center"
      style={{
        backgroundImage: `url(${bgBigMovie})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: '"Orbitron", sans-serif',
      }}
    >
      {/* Overlay mờ toàn màn hình */}
      <div className="absolute inset-0 bg-black bg-opacity-80"></div>

      {/* Container */}
      <div className="relative z-10 flex w-[900px] h-[520px] rounded-md overflow-hidden">
        {/* Bên trái (neon border) */}
        <div
          className="relative w-1/2 bg-cover bg-center flex flex-col justify-center items-center p-6 neon-border"
          style={{ backgroundImage: `url(${bgMovie})` }}
        >
          {/* Overlay tối riêng cho ảnh bên trái */}
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>

          {/* Nội dung chữ */}
          <div className="relative z-10 text-center">
            <h1 className="text-4xl font-extrabold tracking-wider neon-text">
              POPKID-TV
            </h1>
            <p className="mt-4 text-sm text-center opacity-90 neon-text">
              Chào Mừng Bạn Đến Với POPKID-TV - Hãy Đăng Nhập Để Xem Nhiều Anime Hay Nhé!
            </p>
          </div>
        </div>

        {/* Bên phải (form trong suốt + neon border) */}
        <div className="relative w-1/2 bg-white/10 backdrop-blur-lg flex flex-col justify-center px-10 py-8 neon-border">
          <h2 className="text-[#00f3ff] text-2xl font-bold mb-6 text-center drop-shadow-[0_0_8px_#00f3ff]">
            Đăng Nhập POPKID-TV
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <p className="p-3 bg-red-500 text-white rounded-md text-sm">
                {error.message}
              </p>
            )}
            <input
              type="email"
              name="email"
              placeholder="Email hoặc số điện thoại"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-[#00f3ff]/50 rounded-md text-[#00f3ff] placeholder-[#00f3ff]/60 focus:outline-none focus:ring-2 focus:ring-[#00f3ff] drop-shadow-[0_0_6px_#00f3ff]"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-[#00f3ff]/50 rounded-md text-[#00f3ff] placeholder-[#00f3ff]/60 focus:outline-none focus:ring-2 focus:ring-[#00f3ff] drop-shadow-[0_0_6px_#00f3ff]"
              required
            />
            <button
              type="submit"
              className="bg-[#00f3ff] hover:bg-[#00d0e6] transition text-black font-bold py-2 rounded shadow-lg drop-shadow-[0_0_12px_#00f3ff] disabled:bg-[#00f3ff]/50"
              disabled={isLoading}
            >
              {isLoading ? 'Đang xử lý...' : 'Đăng nhập'}
            </button>
          </form>

          {/* Ghi nhớ */}
          <div className="flex justify-between items-center text-sm text-[#00f3ff]/80 mt-4">
            <label className="flex items-center space-x-1">
              <input type="checkbox" className="accent-[#00f3ff]" />
              <span>Ghi nhớ tôi</span>
            </label>
          </div>

          {/* Đăng ký */}
          <p className="text-[#00f3ff]/80 text-sm mt-6 text-center">
            Mới tham gia?{' '}
            <Link
              to="/register"
              className="text-[#00f3ff] hover:underline drop-shadow-[0_0_6px_#00f3ff]"
            >
              Đăng ký ngay.
            </Link>
          </p>
        </div>
      </div>

      {/* Logo */}
      <div className="absolute top-4 left-6 z-20">
        <Link
          to="/"
          className="text-[#00f3ff] text-3xl font-extrabold cursor-pointer drop-shadow-[0_0_10px_#00f3ff]"
        >
          POPKID-TV
        </Link>
      </div>

      

      {/* Hiệu ứng CSS */}
      <style jsx>{`
        /* Neon Border Animation */
        .neon-border {
          position: relative;
        }
        .neon-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 4px;
          padding: 2px;
          background: linear-gradient(270deg, #00f3ff, #ff9900, #00f3ff);
          background-size: 400% 400%;
          animation: neonBorder 6s linear infinite;
          -webkit-mask: linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
                  mask-composite: exclude;
          pointer-events: none;
        }

        @keyframes neonBorder {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        /* Neon White Text with Glow */
        .neon-text {
          color: #fff;
          text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 20px #00f3ff,
            0 0 30px #00f3ff;
          animation: flicker 2s infinite alternate;
        }

        @keyframes flicker {
          0% {
            opacity: 1;
            text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 20px #00f3ff,
              0 0 30px #00f3ff;
          }
          50% {
            opacity: 0.85;
            text-shadow: 0 0 2px #fff, 0 0 6px #00f3ff, 0 0 12px #ff9900;
          }
          100% {
            opacity: 1;
            text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 25px #00f3ff,
              0 0 35px #ff9900;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
