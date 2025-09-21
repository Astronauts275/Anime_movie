// client/src/pages/SingleMoviesPage.jsx
import React from "react";
import FilteredMoviesGrid from "../components/common/FilteredMoviesGrid";
import bgMovie from "../assets/bn_phimle.jpg";

const SingleMoviesPage = () => {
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
          <h1 className="text-5xl font-extrabold text-yellow-400 drop-shadow-lg mb-4">
            Phim Lẻ
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg">
            Thưởng thức những bộ phim điện ảnh đặc sắc, chọn lọc từ nhiều quốc gia,
            đa dạng thể loại và luôn cập nhật mới nhất.
          </p>
        </div>

        {/* Danh sách phim */}
        <div className="max-w-6xl mx-auto px-6 pb-12">
          <FilteredMoviesGrid movieType="single"  />
        </div>
      </div>
    </div>
  );
};

export default SingleMoviesPage;
