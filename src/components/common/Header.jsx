import React, { useState, useEffect, forwardRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice';
import { FaSearch, FaUser } from 'react-icons/fa';
import { getPublicGenres } from '../../services/apiService';

const Header = forwardRef((props, ref) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [genres, setGenres] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await getPublicGenres();
        setGenres(response.data.data);
      } catch (error) {
        console.error('Không thể tải danh sách thể loại:', error);
      }
    };
    fetchGenres();
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tim-kiem?q=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header
      ref={ref}
      className={`fixed top-0 left-0 w-full z-50 px-6 py-3 transition-colors duration-500 text-white ${
        isScrolled ? 'bg-black shadow-md' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="/logo.png"
            alt="POP KID TV"
            className="h-16 w-auto object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* Nav Menu */}
        <nav className="hidden md:flex items-center space-x-8 text-sm">
  <Link to="/" className="hover:text-[#00f0ff]">Trang Chủ</Link>
  <Link to="/phim-le" className="hover:text-[#00f0ff]">Phim Lẻ</Link>
  <Link to="/phim-bo" className="hover:text-[#00f0ff]">Phim Bộ</Link>

  {/* Thể Loại Dropdown */}
  <div className="relative group">
    <button className="hover:text-[#00f0ff] flex items-center">Thể Loại ▾</button>
    <div className="absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 bg-gray-900/90 backdrop-blur-md p-4 rounded-lg shadow-xl w-96 mt-2 border border-[#00f0ff]/40 z-40">
      <div className="grid grid-cols-3 gap-2 max-h-[300px] overflow-y-auto">
        {genres.map((genre) => (
          <Link
            key={genre._id}
            to={`/the-loai/${genre.slug}`}
            className="block px-3 py-2 text-gray-300 hover:bg-[#00f0ff]/10 hover:text-[#00f0ff] rounded transition-colors"
          >
            {genre.name}
          </Link>
        ))}
      </div>
    </div>
  </div>
</nav>


        {/* Search Form */}
        <form onSubmit={handleSearchSubmit} className="flex items-center space-x-2 flex-1 mx-6 max-w-xs">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-1 bg-white/10 text-white rounded-full text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00f0ff]"
          />
          <button type="submit" className="text-white text-lg hover:text-[#00f0ff]">
            <FaSearch />
          </button>
        </form>

        {/* Auth */}
        <div className="flex items-center space-x-4 text-sm">
          {isAuthenticated ? (
            <div className="relative group">
              <button className="flex items-center space-x-2 hover:text-[#00f0ff]">
                <FaUser />
                <span>{user?.username}</span>
                <span>▾</span>
              </button>
              <div className="absolute right-0 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 bg-white text-black mt-2 rounded shadow-lg p-2 z-50 w-44">
                {user?.role === 'admin' && (
                  <Link to="/admin" className="block px-3 py-2 hover:bg-gray-100 text-sm rounded">Trang Admin</Link>
                )}
                <Link to="/profile" className="block px-3 py-2 hover:bg-gray-100 text-sm rounded">
                  Tài khoản của tôi
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-red-600 hover:bg-gray-100 text-sm rounded"
                >
                  Đăng xuất
                </button>
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" className="hover:text-[#00f0ff] transition duration-200">Đăng nhập</Link>
              <Link
  to="/register"
  className="bg-[#00f0ff] text-black px-3 py-1 rounded hover:bg-[#00d2ff] transition duration-300 text-xs font-semibold shadow-md hover:shadow-[0_0_10px_#00f0ff]"
>
  Đăng ký
</Link>

            </>
          )}
        </div>
      </div>
    </header>
  );
});

export default Header;
