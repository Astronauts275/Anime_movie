import React from 'react';

const VideoBanner = () => {
    return (
        <div className="relative w-full h-[70vh] overflow-hidden">
            {/* Video nền */}
            <video
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
                src="/videos/banner.mp4"
                autoPlay
                muted
                loop
                playsInline
            />

            {/* Lớp phủ mờ + nội dung */}
            <div className="absolute inset-0 bg-black/40 z-10 flex items-center justify-center">
                <div className="text-center text-white px-6">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">Chào mừng đến với POPKID TV</h1>
                    <p className="text-lg md:text-xl font-medium drop-shadow-md">Nơi xem phim thiếu nhi an toàn, thú vị và sáng tạo</p>
                </div>
            </div>
        </div>
    );
};

export default VideoBanner;
