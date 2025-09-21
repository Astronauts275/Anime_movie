import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  getAllCommentsForAdminApi,
  deleteCommentApi,
} from "../../services/apiService";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <FaStar
        key={i}
        className={i < rating ? "text-yellow-400" : "text-gray-500"}
      />
    ))}
  </div>
);

const AdminCommentsPage = () => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { accessToken } = useSelector((state) => state.auth);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchComments = useCallback(async () => {
    if (!accessToken) return;
    try {
      setIsLoading(true);
      const response = await getAllCommentsForAdminApi(accessToken);
      setComments(response.data.data);
    } catch (error) {
      setError("Đã xảy ra lỗi khi tải dữ liệu bình luận.");
      console.error("Error fetching comments:", error);
    } finally {
      setIsLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleDelete = async (commentId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bình luận này không?")) {
      try {
        await deleteCommentApi(commentId, accessToken);
        fetchComments();
      } catch (err) {
        alert("Đã xảy ra lỗi khi xóa bình luận!");
        console.error("Error deleting comment:", err);
      }
    }
  };

  const totalPages = Math.ceil(comments.length / itemsPerPage);
  const paginatedComments = comments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading)
    return (
      <div className="text-center p-8 text-pink-300 animate-pulse">
        Đang tải dữ liệu bình luận...
      </div>
    );
  if (error)
    return <div className="text-center p-8 text-red-400">{error}</div>;

  return (
    <div className="flex flex-col w-full h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 bg-black/40 backdrop-blur-md border-b border-purple-500 shadow-lg">
        <h1 className="text-3xl font-bold tracking-wider text-pink-400 drop-shadow-md">
          Quản lý Bình luận ({comments.length})
        </h1>
      </header>

      {/* Main */}
      <main className="flex-1 overflow-y-auto px-6 py-8">
        <div className="rounded-2xl bg-black/40 backdrop-blur-md border border-indigo-600 shadow-xl p-6">
          {/* Table header */}
          <div className="hidden md:grid grid-cols-5 gap-4 px-4 py-2 font-bold text-indigo-300 border-b border-indigo-500">
            <span>👤 Người dùng</span>
            <span className="col-span-2">💬 Nội dung</span>
            <span>🎬 Phim</span>
            <span className="text-right">⚡ Hành động</span>
          </div>

          {/* Comment list */}
          {paginatedComments.length > 0 ? (
            paginatedComments.map((comment) => (
              <div
                key={comment._id}
                className="grid grid-cols-2 md:grid-cols-5 gap-4 items-start px-4 py-3 border-b border-gray-700 hover:bg-pink-600/10 transition"
              >
                {/* Mobile */}
                <div className="col-span-2 md:hidden">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={
                        comment.user?.avatar ||
                        `https://ui-avatars.com/api/?name=${comment.user?.username}`
                      }
                      alt="avatar"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-semibold text-pink-300">
                      {comment.user?.username || "N/A"}
                    </span>
                  </div>
                  <StarRating rating={comment.rating} />
                  <p className="text-sm text-gray-300 mt-1">{comment.content}</p>
                  <p className="text-xs text-gray-400">
                    Phim:{" "}
                    <Link
                      to={`/phim/${comment.movie?.slug}`}
                      className="text-blue-400 hover:underline"
                    >
                      {comment.movie?.name || "N/A"}
                    </Link>
                  </p>
                  <p className="text-xs text-gray-500">
                    Ngày: {new Date(comment.createdAt).toLocaleString("vi-VN")}
                  </p>
                </div>

                {/* Desktop */}
                <span className="hidden md:block font-semibold text-pink-300">
                  {comment.user?.username || "N/A"}
                </span>
                <div className="hidden md:block col-span-2">
                  <StarRating rating={comment.rating} />
                  <p className="text-sm text-gray-300 mt-1">
                    {comment.content}
                  </p>
                </div>
                <Link
                  to={`/phim/${comment.movie?.slug}`}
                  className="hidden md:block text-blue-400 hover:underline text-sm font-medium"
                >
                  {comment.movie?.name || "N/A"}
                </Link>
                <div className="col-span-2 md:col-span-1 flex justify-end">
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 transition text-white text-sm font-medium"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-8 text-gray-400">
              Chưa có bình luận nào.
            </p>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded-lg transition ${
                    page === currentPage
                      ? "bg-pink-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminCommentsPage;
