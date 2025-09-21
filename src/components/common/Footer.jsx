import React from 'react';
import { FaFacebookF, FaYoutube, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 pt-12 pb-8 px-4 md:px-16 text-sm">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
        {/* About */}
        <div>
          <h3 className="text-orange-500 text-lg font-bold mb-4">POPKID-TV</h3>
          <p className="text-gray-400">
            Xem Animme trực tuyến chất lượng cao, cập nhật liên tục với đa dạng thể loại, trải nghiệm mượt mà trên mọi thiết bị.
          </p>
          <div className="flex space-x-4 mt-4 text-white">
            <a href="#" className="hover:text-orange-500 transition-colors duration-200">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-red-500 transition-colors duration-200">
              <FaYoutube />
            </a>
            <a href="#" className="hover:text-pink-500 transition-colors duration-200">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors duration-200">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors duration-200">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-orange-500 text-lg font-bold mb-4">Liên kết nhanh</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-orange-500 transition-colors">Trang Chủ</a></li>
            <li><a href="/phim-le" className="hover:text-orange-500 transition-colors">Phim Lẻ</a></li>
            <li><a href="/phim-bo" className="hover:text-orange-500 transition-colors">Phim Bộ</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-orange-500 text-lg font-bold mb-4">Hỗ trợ</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-orange-500 transition-colors">Trung tâm trợ giúp</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Câu hỏi thường gặp</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Liên hệ</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Góp ý</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-orange-500 text-lg font-bold mb-4">Pháp lý</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-orange-500 transition-colors">Điều khoản sử dụng</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Chính sách bảo mật</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Bản quyền</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-8 text-gray-500 text-xs md:text-sm">
        <p>&copy; {new Date().getFullYear()} . Bản quyền thuộc về A Huy & Huy Hoàng.</p>
      </div>
    </footer>
  );
};

export default Footer;
