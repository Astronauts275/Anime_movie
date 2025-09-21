// src/components/common/BannerSlider.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const BannerSlider = ({ banners }) => {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  const slideCount = banners.length;

  useEffect(() => {
    if (!slideCount) return;
    startAutoSlide();
    return () => stopAutoSlide();
  }, [current, slideCount]);

  const startAutoSlide = () => {
    stopAutoSlide();
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slideCount);
    }, 3500);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const prevSlide = () => setCurrent((prev) => (prev - 1 + slideCount) % slideCount);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slideCount);

  if (!banners || !banners.length) return null;

  return (
    <div
      className="relative w-full h-[500px] md:h-[580px] overflow-hidden rounded-xl shadow-2xl group"
      onMouseEnter={stopAutoSlide}
      onMouseLeave={startAutoSlide}
    >
      {banners.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1200 ease-in-out ${
            idx === current ? 'opacity-100 z-20' : 'opacity-0 z-10'
          }`}
        >
          <img
            src={slide.poster_url || '/movies/default.jpg'}
            alt={slide.name || 'Banner'}
            className="w-full h-full object-cover rounded-xl scale-105 transition-transform duration-1000"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent rounded-xl" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end md:justify-end md:items-start p-6 md:p-12 text-white space-y-3 z-30">
            
            {/* Tên phim + năm */}
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-5xl font-extrabold drop-shadow-xl tracking-wide">
                <span className="bg-gradient-to-r from-cyan-400 via-yellow-300 to-orange-400 text-transparent bg-clip-text">
                  {slide.name}
                </span>
              </h2>
              {slide.year && (
                <span className="mt-4 px-6 py-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 text-black rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
                  {slide.year}
                </span>
              )}
            </div>

            {/* Mô tả */}
            {slide.description && (
              <p className="text-sm md:text-base max-w-lg line-clamp-3 text-gray-200 drop-shadow-md">
                {slide.description}
              </p>
            )}

            {/* Thẻ rating – thể loại */}
            <div className="flex flex-wrap gap-2 mt-2">
              {slide.rating && (
                <span className="px-3 py-1 bg-green-500/90 rounded-full text-sm font-semibold shadow-md">
                  Rating: {slide.rating}
                </span>
              )}
              {slide.genres && slide.genres.length > 0 && (
                <span className="px-3 py-1 bg-red-500/90 rounded-full text-sm font-semibold shadow-md">
                  {slide.genres.join(', ')}
                </span>
              )}
            </div>

            {/* Nút Xem Ngay */}
            {slide.slug && (
              <Link
                to={`/phim/${slide.slug}`}
                className="mt-4 px-6 py-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 text-black rounded-full font-bold shadow-lg hover:scale-105 transition-transform"
              >
                Xem Ngay
              </Link>
            )}
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-3 z-30">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
              index === current ? 'bg-cyan-400 w-5' : 'bg-white/50'
            }`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
      >
        <FaChevronLeft size={20} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
      >
        <FaChevronRight size={20} />
      </button>
    </div>
  );
};

export default BannerSlider;
