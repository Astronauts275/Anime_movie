// client/src/pages/HomePage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import {
  getRecommendedMovies,
  getNewlyUpdatedMovies,
  getHotMovies,
  getBannerMovies,
  getPublicGenres,
} from '../services/apiService';

import MovieSection from '../components/common/MovieSection';
import BannerSlider from '../components/common/BannerSlider';
import BackToTopButton from '../components/common/BackToTopButton';

const HomePage = () => {
  const [bannerMovies, setBannerMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [newlyUpdatedMovies, setNewlyUpdatedMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [top5Movies, setTop5Movies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const trendingRef = useRef(null);
  const recommendedRef = useRef(null);
  const newlyUpdatedRef = useRef(null);

  useEffect(() => {
    const fetchHomePageData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const [
          bannerResponse,
          hotResponse,
          recommendedResponse,
          newlyUpdatedResponse,
          genreResponse,
        ] = await Promise.all([
          getBannerMovies(),
          getHotMovies(),
          getRecommendedMovies(),
          getNewlyUpdatedMovies(),
          getPublicGenres(),
        ]);

        setBannerMovies(bannerResponse.data.data);
        setTrendingMovies(hotResponse.data.data);
        setTop5Movies(hotResponse.data.data.slice(0, 5));
        setRecommendedMovies(recommendedResponse.data.data);
        setNewlyUpdatedMovies(newlyUpdatedResponse.data.data);
        setGenres(genreResponse.data.data);
      } catch (err) {
        console.error('Lỗi khi tải dữ liệu trang chủ:', err);
        setError(err.response?.data?.message || 'Không thể tải dữ liệu.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHomePageData();
  }, []);

  const scroll = (ref, direction) => {
    const container = ref.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white animate-pulse">
        Đang tải...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4 text-center text-red-500">{error}</div>
    );
  }

  return (
    <>
      {/* Banner Video */}
      <div className="relative w-full h-[90vh]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src="/videos/banner.mp4"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent z-10" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#0f0f0f] to-transparent z-10" />
        {/* Banner content */}
        <div className="relative z-20 h-full flex flex-col justify-end px-6 md:px-20 pb-16 text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl drop-shadow-2xl animate-fade-in">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-400 text-transparent bg-clip-text">
              Thanh Gươm Diệt Quỷ: Vô Hạn Thành
            </span>
          </h1>
          <p className="mt-4 text-sm md:text-lg text-gray-200 font-medium animate-fade-in">
            Phần đầu tiên của trận chiến cuối cùng giữa Sát Quỷ Đoàn và Muzan tại Vô Hạn Thành.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="bg-gradient-to-r from-red-500 to-yellow-400 text-black text-sm md:text-base px-4 py-2 rounded-full font-semibold shadow-md animate-bounce">
              Coming Soon: 15.8
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full bg-[#0f0f0f]">
        <div className="container mx-auto px-4 md:px-10 py-10">
          {/* Thể loại */}
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-500 to-blue-400">
              Thể loại
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {genres.map((genre) => (
                <Link
                  key={genre._id}
                  to={`/the-loai/${genre.slug}`}
                  className="relative h-28 rounded-lg overflow-hidden group cursor-pointer shadow-lg transform hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={genre.image || '/genres/default.jpg'}
                    alt={genre.name}
                    className="absolute w-full h-full object-cover group-hover:brightness-105 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <p className="relative z-10 text-center text-white font-bold text-lg md:text-xl leading-[7rem] drop-shadow-md">
                    {genre.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Top 5 Anime hôm nay */}
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-yellow-400 drop-shadow-md">
              🔥 Top 5 Anime hôm nay
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {top5Movies.map((movie, index) => (
                <Link
                  key={movie._id}
                  to={`/phim/${movie.slug}`}
                  className="relative flex items-center justify-start group"
                >
                  {/* Số thứ tự (cao hơn ảnh 270px = nhỏ hơn 10px so với ảnh 280px) */}
                  <div className="relative z-10 w-[135px] flex justify-end pr-2 items-center h-[270px]">
                    <span
                      className="font-extrabold select-none leading-none"
                      style={{
                        fontSize: '270px', // Nhỏ hơn ảnh đúng 10px
                        color: '#000',
                        WebkitTextStroke: '2px #00f0ff',
                        textShadow:
                          '0 0 8px #00f0ff, 0 0 16px #00f0ff, 0 0 24px #00f0ff',
                      }}
                    >
                      {index + 1}
                    </span>
                  </div>

                  {/* Ảnh Top đồng nhất */}
                  <div className="z-20 -ml-6 w-[200px] h-[280px] hover:scale-105 transition-transform duration-300 shadow-lg rounded-xl overflow-hidden">
                    <img
                      src={movie.thumb_url || '/movies/default.jpg'}
                      alt={movie.name}
                      className="w-full h-full object-cover rounded-xl group-hover:brightness-105 transition-all duration-300"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Banner Slider */}
          <BannerSlider
            banners={
              bannerMovies.length > 0
                ? bannerMovies.map((movie) => ({
                    name: movie.name,
                    description: movie.content || 'Chưa có mô tả',
                    poster_url:
                      movie.poster_url ||
                      movie.thumb_url ||
                      '/movies/default.jpg',
                    year: movie.year,
                    slug: movie.slug,
                  }))
                : [
                    {
                      name: 'Demo Banner',
                      description: 'Đây là mô tả demo',
                      poster_url: '/movies/default.jpg',
                      year: 2023,
                      slug: '',
                    },
                  ]
            }
          />

          {/* Movie Sections */}
          <MovieSection
            title="🔥 Phim Hot"
            refObj={trendingRef}
            movies={trendingMovies}
            scroll={scroll}
          />
          <MovieSection
            title="🌟 Phim Đề xuất"
            refObj={recommendedRef}
            movies={recommendedMovies}
            scroll={scroll}
          />
          <MovieSection
            title="🎬 Phim Mới Cập Nhật"
            refObj={newlyUpdatedRef}
            movies={newlyUpdatedMovies}
            scroll={scroll}
          />
        </div>
        <BackToTopButton />
      </div>
    </>
  );
};

export default HomePage;
