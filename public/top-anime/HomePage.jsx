// import ở đầu file không đổi
import React, { useState, useEffect, useRef } from 'react';
import { getRecommendedMovies, getNewlyUpdatedMovies, getHotMovies, getBannerMovies } from '../services/apiService';
import MovieCard from '../components/common/MovieCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import BackToTopButton from '../components/common/BackToTopButton';
import MovieSection from '../components/common/MovieSection';
import BannerSlider from '../components/common/BannerSlider';


import ns1 from '../assets/actors/ns1.jpg';
import ns2 from '../assets/actors/ns2.jpg';
import ns3 from '../assets/actors/ns3.jpg';
import ns4 from '../assets/actors/ns4.jpg';
import ns5 from '../assets/actors/ns5.jpg';
import ns6 from '../assets/actors/ns6.jpg';
import ns7 from '../assets/actors/ns7.jpg';
import ns8 from '../assets/actors/ns8.jpg';

const TopActors = () => {
  const baseActors = [
    { name: 'Diễn viên 1', image: ns1 },
    { name: 'Diễn viên 2', image: ns2 },
    { name: 'Diễn viên 3', image: ns3 },
    { name: 'Diễn viên 4', image: ns4 },
    { name: 'Diễn viên 5', image: ns5 },
    { name: 'Diễn viên 6', image: ns6 },
    { name: 'Diễn viên 7', image: ns7 },
    { name: 'Diễn viên 8', image: ns8 },
  ];
  const actors = [...baseActors, ...baseActors];
  const scrollRef = useRef(null);
  useEffect(() => {
    const scroll = () => {
      if (!scrollRef.current) return;
      const { scrollLeft, scrollWidth } = scrollRef.current;
      if (scrollLeft >= scrollWidth / 2) {
        scrollRef.current.scrollLeft = 0;
      } else {
        scrollRef.current.scrollLeft += 0.5;
      }
    };
    const interval = setInterval(scroll, 16);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-12">
      <h2 className="text-xl md:text-2xl font-bold mb-4">🌟 Top Diễn Viên Được Yêu Thích Nhất</h2>
      <div ref={scrollRef} className="flex overflow-x-hidden gap-6 px-2 scroll-smooth">
        {actors.map((actor, index) => (
          <div key={index} className="flex-shrink-0 w-[200px] text-center">
            <div className="relative w-[180px] h-[180px] mx-auto">
              <img
                src={actor.image}
                alt={actor.name}
                className="w-full h-full rounded-full object-cover border-4 border-green-500 shadow-lg hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="mt-3 text-base font-medium text-white hover:text-green-400 transition-colors">
              {actor.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const HomePage = () => {
  const [bannerMovies, setBannerMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [newlyUpdatedMovies, setNewlyUpdatedMovies] = useState([]);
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

        const [bannerResponse, hotResponse, recommendedResponse, newlyUpdatedResponse] = await Promise.all([
          getBannerMovies(),
          getHotMovies(),
          getRecommendedMovies(),
          getNewlyUpdatedMovies(),
        ]);

        setBannerMovies(bannerResponse.data.data);
        setTrendingMovies(hotResponse.data.data);
        setRecommendedMovies(recommendedResponse.data.data);
        setNewlyUpdatedMovies(newlyUpdatedResponse.data.data);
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
    return <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-white">Đang tải...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-4 text-center text-red-500">{error}</div>;
  }

  return (
    <>
      {/* Banner Video Section */}
      <div className="relative w-full h-[80vh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/videos/banner.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
        <div className="relative z-20 h-full flex flex-col justify-end items-start px-6 md:px-20 pb-16 text-white animate-fade-in">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-lg max-w-4xl">
            <span className="bg-gradient-to-r from-red-500 via-yellow-300 to-orange-500 text-transparent bg-clip-text">
              Thanh Gươm Diệt Quỷ: Vô Hạn Thành
            </span>
          </h1>
          <p className="mt-4 text-sm md:text-lg text-gray-200">
            Phần đầu tiên của trận chiến cuối cùng giữa Sát Quỷ Đoàn và Muzan tại Vô Hạn Thành.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="bg-red-600 text-white text-sm md:text-base px-4 py-2 rounded-full font-semibold shadow-lg">
              Coming Soon: 15.8
            </span>
            <button className="bg-gradient-to-r from-green-500 to-lime-400 text-black font-bold px-6 py-2 rounded-full hover:scale-105 transition-transform shadow-lg">
              Xem Trailer
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full bg-[#0f0f0f] text-white">
        <div className="container mx-auto px-4 md:px-10 py-10">
          {/* THỂ LOẠI */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Thể loại</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {[
                { name: 'Hành động', img: '/genres/action.jpg' },
                { name: 'Phiêu lưu', img: '/genres/adventure.jpg' },
                { name: 'Viễn tưởng', img: '/genres/scifi.png' },
                { name: 'Tình cảm', img: '/genres/romance.jpg' },
                { name: 'Học đường', img: '/genres/school.jpg' },
              ].map((genre, index) => (
                <div
                  key={index}
                  className="relative h-28 rounded-lg overflow-hidden group cursor-pointer"
                >
                  <img
                    src={genre.img}
                    alt={genre.name}
                    className="absolute w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
                  <p className="relative z-10 text-center text-white font-semibold text-base md:text-lg leading-[7rem]">
                    {genre.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* TOP 5 ANIME HÔM NAY */}
<div className="mb-12">
  <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
    🔥 Top 5 Anime hôm nay
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
    {[
      { img: '/top-anime/1.jpg', alt: 'Thanh Gươm Diệt Quỷ' },
      { img: '/top-anime/2.jpg', alt: 'Shin - Tương Lai' },
      { img: '/top-anime/3.jpg', alt: 'Shin - Bé Bút Chì' },
      { img: '/top-anime/4.jpg', alt: 'Kaiju No.8' },
      { img: '/top-anime/5.jpg', alt: 'Kimetsu No Yaiba' },
    ].map((anime, index) => (
      <div
        key={index}
        className="relative flex items-center justify-start h-[260px] md:h-[300px]"
      >
        {/* Số to có viền, nằm hẳn bên trái */}
        <div className="relative z-10 w-[180px] flex justify-end pr-4 items-center h-full">
          <span className="text-[11.875rem] md:text-[13.875rem] font-extrabold text-white/10 glow-outline select-none leading-none custom-outline-text">
  {index + 1}
</span>

        </div>

        {/* Poster nằm bên phải, đè lên một phần số */}
        <div className="z-20 -ml-12 w-[200px] sm:w-[220px] md:w-[240px] hover:scale-105 transition-transform duration-300 shadow-xl rounded-xl overflow-hidden">
          <img
            src={anime.img}
            alt={anime.alt}
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    ))}
  </div>
</div>

<BannerSlider />

          {/* PHIM */}
          <MovieSection title="🔥 Phim Hot" refObj={trendingRef} movies={trendingMovies} scroll={scroll} />
          <MovieSection title="🌟 Phim Đề xuất" refObj={recommendedRef} movies={recommendedMovies} scroll={scroll} />
          <MovieSection title="🎬 Phim Mới Cập Nhật" refObj={newlyUpdatedRef} movies={newlyUpdatedMovies} scroll={scroll} />

          <TopActors />
        </div>
        <BackToTopButton />
      </div>
    </>
  );
};

export default HomePage;
