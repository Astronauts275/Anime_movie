// RegisterPage.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../redux/slices/authSlice';
import bgMovie from '../assets/bg-movie.jpg';
import bgBigMovie from '../assets/bgBig-movie.jpg';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [clientError, setClientError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error: apiError } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setClientError('');
    setRegisterSuccess(false);

    if (formData.password.length > 6) {
      setClientError('Mật khẩu không được vượt quá 6 ký tự!');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setClientError('Mật khẩu nhập lại không khớp!');
      return;
    }

    const userData = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
    };

    const resultAction = await dispatch(registerUser(userData));

    if (registerUser.fulfilled.match(resultAction)) {
      setRegisterSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } else {
      setClientError('Đăng ký thất bại. Vui lòng thử lại.');
    }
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
      <div className="relative z-10 flex w-[900px] h-[560px] rounded-md overflow-hidden">
        {/* Bên trái (neon border + overlay tối) */}
        <div
          className="relative w-1/2 bg-cover bg-center flex flex-col justify-center items-center p-6 neon-border"
          style={{ backgroundImage: `url(${bgMovie})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
          <div className="relative z-10 text-center">
            <h1 className="text-4xl font-extrabold tracking-wider neon-text">
              POPKID-TV
            </h1>
            <p className="mt-4 text-sm text-center opacity-90 neon-text">
              Tham gia ngay POPKID-TV để xem hàng ngàn Anime miễn phí và hấp dẫn!
            </p>
          </div>
        </div>

        {/* Bên phải (form trong suốt + neon border) */}
        <div className="relative w-1/2 bg-white/10 backdrop-blur-lg flex flex-col justify-center px-10 py-8 neon-border">
          <h2 className="text-[#00f3ff] text-2xl font-bold mb-6 text-center drop-shadow-[0_0_8px_#00f3ff]">
            Đăng Ký POPKID-TV
          </h2>

          {/* Hiển thị thông báo */}
          {registerSuccess && (
            <div className="bg-green-500/20 text-green-400 border border-green-400 p-3 rounded mb-4 text-sm text-center">
              Đăng ký thành công! Sẽ chuyển đến trang đăng nhập...
            </div>
          )}
          {clientError && (
            <div className="bg-red-500/20 text-red-400 border border-red-400 p-3 rounded mb-4 text-sm text-center">
              {clientError}
            </div>
          )}
          {apiError && (
            <div className="bg-red-500/20 text-red-400 border border-red-400 p-3 rounded mb-4 text-sm">
              {apiError.message && <p className="font-bold">{apiError.message}</p>}
              {apiError.errors && (
                <ul className="list-disc list-inside">
                  {apiError.errors.map((err, index) => (
                    <li key={index}>{err.msg}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="username"
              placeholder="Tên người dùng"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-[#00f3ff]/50 rounded-md text-[#00f3ff] placeholder-[#00f3ff]/60 focus:outline-none focus:ring-2 focus:ring-[#00f3ff] drop-shadow-[0_0_6px_#00f3ff]"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-[#00f3ff]/50 rounded-md text-[#00f3ff] placeholder-[#00f3ff]/60 focus:outline-none focus:ring-2 focus:ring-[#00f3ff] drop-shadow-[0_0_6px_#00f3ff]"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu (tối đa 6 ký tự)"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-[#00f3ff]/50 rounded-md text-[#00f3ff] placeholder-[#00f3ff]/60 focus:outline-none focus:ring-2 focus:ring-[#00f3ff] drop-shadow-[0_0_6px_#00f3ff]"
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Nhập lại mật khẩu"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-[#00f3ff]/50 rounded-md text-[#00f3ff] placeholder-[#00f3ff]/60 focus:outline-none focus:ring-2 focus:ring-[#00f3ff] drop-shadow-[0_0_6px_#00f3ff]"
              required
            />
            <button
              type="submit"
              className="bg-[#00f3ff] hover:bg-[#00d0e6] transition text-black font-bold py-2 rounded shadow-lg drop-shadow-[0_0_12px_#00f3ff] disabled:bg-[#00f3ff]/50"
              disabled={isLoading}
            >
              {isLoading ? 'Đang xử lý...' : 'Đăng ký'}
            </button>
          </form>

          {/* Đăng nhập */}
          <p className="text-[#00f3ff]/80 text-sm mt-6 text-center">
            Đã có tài khoản?{' '}
            <Link
              to="/login"
              className="text-[#00f3ff] hover:underline drop-shadow-[0_0_6px_#00f3ff]"
            >
              Đăng nhập ngay.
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

export default RegisterPage;
