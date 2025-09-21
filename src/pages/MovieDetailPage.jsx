import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieBySlug, getRecommendedMovies } from '../services/apiService';
import { FaPlay, FaTicketAlt, FaTimes, FaStar } from 'react-icons/fa';
import MovieCard from '../components/common/MovieCard';

const MovieDetailPage = () => {
    const { slug } = useParams();
    const [movie, setMovie] = useState(null);
    const [relatedMovies, setRelatedMovies] = useState([]);
    const [showTrailer, setShowTrailer] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovieDetail = async () => {
            if (!slug) return;
            try {
                window.scrollTo(0, 0);
                setIsLoading(true);
                setError(null);
                const response = await getMovieBySlug(slug);
                setMovie(response.data.data);
            } catch (err) {
                setError('Không tìm thấy phim hoặc có lỗi xảy ra.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMovieDetail();
    }, [slug]);

    useEffect(() => {
        if (!movie) return;
        const fetchRelated = async () => {
            try {
                const response = await getRecommendedMovies();
                setRelatedMovies(response.data.data.filter((m) => m._id !== movie._id).slice(0, 6));
            } catch (err) {
                console.error(err);
            }
        };
        fetchRelated();
    }, [movie]);

    if (isLoading)
        return (
            <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-[#ff6f00] font-semibold">
                Đang tải...
            </div>
        );
    if (error)
        return (
            <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-red-500 font-semibold">
                {error}
            </div>
        );
    if (!movie) return <div className="text-center p-10 text-[#ff6f00] font-semibold">Không có dữ liệu phim.</div>;

    const firstEpisodeUrl = `/xem-phim/${movie.slug}/${movie.episodes[0]?.server_data[0]?.slug}`;

    return (
        <div className="bg-[#0f0f0f] text-[#00f0ff] min-h-screen">
            {/* Banner + Poster + Info */}
            <div className="relative w-full h-[70vh] md:h-[80vh] flex items-end">
                <img
                    src={movie.poster_url}
                    alt={movie.name}
                    className="absolute inset-0 w-full h-full object-cover brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/80 via-[#001f3f]/50 to-transparent"></div>
                <div className="relative container mx-auto px-4 flex flex-col md:flex-row items-end gap-8 h-full pb-12">
                    {/* Poster */}
                    <div className="flex-shrink-0 w-48 md:w-60">
                        <img
                            src={movie.thumb_url}
                            alt={movie.name}
                            className="w-full h-auto rounded-xl shadow-[0_0_20px_#00f0ff] border-4 border-[#00f0ff]"
                        />
                    </div>
                    {/* Info + Nội dung + Nút */}
                    <div className="flex-1 text-center md:text-left">
                        {/* Tên phim */}
                        <h1 className="text-4xl lg:text-5xl font-bold drop-shadow-[0_0_10px_#ff6f00] text-[#ff6f00]">
                            {movie.name}
                        </h1>
                        {/* Thông tin cơ bản */}
                        <h2 className="text-xl text-[#ff6f00]/90 mt-1 mb-4 drop-shadow-lg">
                            {movie.origin_name} ({movie.year})
                        </h2>

                        {/* Thông tin ngắn */}
                        <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-4 text-[#ff6f00]/90">
                            <p><strong>Trạng thái:</strong> {movie.status === 'published' ? 'Đã phát hành' : 'Bản nháp'}</p>
                            <p><strong>Quốc gia:</strong> {typeof movie.country === 'object' ? movie.country.name : movie.country}</p>
                            <p><strong>Lượt xem:</strong> {movie.views.toLocaleString('vi-VN')}</p>
                        </div>

                        {/* Đánh giá sao */}
                        {movie.rating && (
                            <div className="flex items-center gap-1 justify-center md:justify-start mb-4">
                                {Array.from({ length: 5 }, (_, i) => (
                                    <FaStar
                                        key={i}
                                        className={`text-lg ${i < Math.round(movie.rating) ? 'text-[#ff6f00] drop-shadow-[0_0_5px_#ff6f00]' : 'text-[#ff6f00]/30'}`}
                                    />
                                ))}
                                <span className="ml-2 text-[#ff6f00]/80">({movie.rating?.toFixed(1)})</span>
                            </div>
                        )}

                        {/* Nội dung phim */}
                        <p className="leading-relaxed mb-4 hidden md:block text-[#ff6f00]/90">{movie.content}</p>

                        {/* Nút Xem Phim / Trailer */}
                        <div className="flex justify-center md:justify-start gap-4 flex-wrap mb-3">
                            <Link
                                to={firstEpisodeUrl}
                                className="flex items-center gap-2 bg-gradient-to-r from-[#ff6f00] to-[#ff9a3c] hover:from-[#ff9a3c] hover:to-[#ff6f00] text-black font-bold py-3 px-6 rounded-lg shadow-[0_0_20px_#00f0ff] transition duration-300"
                            >
                                <FaPlay /> Xem Phim
                            </Link>
                            <button
                                onClick={() => setShowTrailer(true)}
                                className="flex items-center gap-2 bg-gradient-to-r from-[#ff6f00]/50 to-[#ff9a3c]/50 hover:from-[#ff6f00] hover:to-[#ff9a3c] text-black font-bold py-3 px-6 rounded-lg shadow-[0_0_20px_#00f0ff] transition duration-300"
                            >
                                <FaTicketAlt /> Trailer
                            </button>
                        </div>

                        {/* Thể loại */}
                        <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
                            {movie.genres.map((genre) => (
                                <Link
                                    key={genre._id}
                                    to={`/the-loai/${genre.slug}`}
                                    className="text-xs bg-[#00f0ff]/30 text-[#00f0ff] px-3 py-1 rounded-full font-semibold hover:bg-[#0099ff] hover:text-black transition shadow-[0_0_5px_#00f0ff]"
                                >
                                    {genre.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Danh sách tập */}
            <div className="container mx-auto px-4 py-10">
                {movie.episodes && movie.episodes.length > 0 && (
                    <div className="bg-[#000000] rounded-lg p-6 shadow-[0_0_20px_#00f0ff] border-l-4 border-[#00f0ff]">
                        <h3 className="text-2xl font-semibold mb-4 text-[#ff6f00]">Danh sách tập</h3>
                        {movie.episodes.map((server) => (
                            <div key={server._id || server.server_name} className="mb-4">
                                <p className="text-[#ff6f00] font-semibold mb-2">{server.server_name}</p>
                                <div className="flex flex-wrap gap-2">
                                    {server.server_data.map((ep) => (
                                        <Link
                                            key={ep._id || ep.slug}
                                            to={`/xem-phim/${movie.slug}/${ep.slug}`}
                                            className="px-4 py-2 rounded-md text-sm font-medium bg-[#111111] hover:bg-[#ff6f00] hover:text-black transition shadow-[0_0_5px_#00f0ff]"
                                        >
                                            {ep.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Phim liên quan */}
            {relatedMovies.length > 0 && (
                <div className="container mx-auto px-4 py-10">
                    <h3 className="text-2xl font-semibold mb-4 text-[#00f0ff] border-l-4 border-[#00f0ff] pl-4">
                        Có thể bạn cũng thích
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {relatedMovies.map((relMovie) => (
                            <MovieCard key={relMovie._id} movie={relMovie} />
                        ))}
                    </div>
                </div>
            )}

            {/* Trailer Modal */}
            {showTrailer && (
                <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4">
                    <div className="relative w-full max-w-4xl aspect-video">
                        {/* Nút đóng trailer */}
                        <button
                            onClick={() => setShowTrailer(false)}
                            className="absolute -top-4 -right-4 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full shadow-lg transition"
                            title="Đóng trailer"
                        >
                            <FaTimes className="text-lg" />
                        </button>

                        <iframe
                            className="w-full h-full rounded-lg shadow-[0_0_20px_#00f0ff]"
                            src={movie.trailer_url}
                            title={movie.name + ' Trailer'}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MovieDetailPage;
