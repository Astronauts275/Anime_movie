// client/src/pages/SeriesMoviesPage.jsx
import React from "react";
import FilteredMoviesGrid from "../components/common/FilteredMoviesGrid";
import bgMovie from "../assets/bn_phimbo.jpg";

const SeriesMoviesPage = () => {
  return (
    <div
      className="min-h-screen text-white relative"
      style={{
        backgroundImage: `url(${bgMovie})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay tối để chữ dễ đọc */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10">
        {/* Hero section */}
        <div className="w-full h-[300px] flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl font-extrabold text-pink-400 drop-shadow-lg mb-4">
            Phim Bộ
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg">
            Tuyển chọn những bộ phim dài tập hấp dẫn, đa dạng thể loại và luôn cập nhật mới nhất.
          </p>
        </div>

        

        {/* Danh sách phim */}
        <div className="max-w-6xl mx-auto px-6 pb-12">
          <FilteredMoviesGrid movieType="series"  />
        </div>
      </div>
    </div>
  );
};

export default SeriesMoviesPage;
