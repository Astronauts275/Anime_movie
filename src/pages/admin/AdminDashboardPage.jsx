import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getAdminStats, getHotMovies } from "../../services/apiService";
// ✅ chỉnh lại path import
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [topMovies, setTopMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = useSelector((state) => state.auth.accessToken);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getAdminStats(token);
        const data = res?.data?.data || res?.data;
        if (data && typeof data === "object") {
          setStats(data);
        } else {
          setError("Dữ liệu thống kê không hợp lệ");
        }
      } catch (err) {
        console.error("Lỗi khi tải thống kê:", err);
        setError("Lỗi khi tải thống kê");
      } finally {
        setLoading(false);
      }
    };

    const fetchTopMovies = async () => {
      try {
        const res = await getHotMovies();
        setTopMovies(res?.data?.data?.slice(0, 5) || []);
      } catch (err) {
        console.error("Lỗi khi tải top phim hot:", err);
      }
    };

    if (token) {
      fetchStats();
      fetchTopMovies();
    }
  }, [token]);

  const barChartData = stats
    ? [
        { name: "Người dùng", value: stats.totalUsers || 0 },
        { name: "Phim", value: stats.totalMovies || 0 },
        { name: "Thể loại", value: stats.totalGenres || 0 },
        { name: "Lượt xem", value: stats.totalViews || 0 },
      ]
    : [];

  const lineChartData = [
    { month: "1/2024", views: 1000 },
    { month: "2/2024", views: 2500 },
    { month: "3/2024", views: 4500 },
    { month: "4/2024", views: 8500 },
    { month: "5/2024", views: 10200 },
  ];

  const pieData = [
    { name: "Người dùng mới", value: 35 },
    { name: "Người dùng cũ", value: 65 },
  ];
  const COLORS = ["#f472b6", "#60a5fa"];

  const cinemas = [
    { name: "HCinema Aeon Hà Đông", tickets: 9, revenue: 1826000 },
  ];

  return (
    <div className="flex flex-col w-full h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 bg-black/40 backdrop-blur-md border-b border-purple-500 shadow-lg">
        <h1 className="text-3xl font-bold tracking-wider text-pink-400 drop-shadow-md">
          Dashboard Quản Trị
        </h1>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto px-6 py-8 space-y-10">
        {loading ? (
          <p className="text-center text-pink-300 animate-bounce">
            Đang tải dữ liệu thống kê...
          </p>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <>
            {/* Stat boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatBox
                label="Tổng người dùng"
                value={stats.totalUsers ?? 0}
                icon="👩‍🚀"
                color="from-pink-500 to-purple-600"
              />
              <StatBox
                label="Tổng số phim"
                value={stats.totalMovies ?? 0}
                icon="🎬"
                color="from-indigo-500 to-blue-600"
              />
              <StatBox
                label="Tổng số thể loại"
                value={stats.totalGenres ?? 0}
                icon="🌀"
                color="from-green-400 to-emerald-600"
              />
              <StatBox
                label="Tổng lượt xem"
                value={stats.totalViews ?? 0}
                icon="🌸"
                color="from-yellow-400 to-orange-600"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="p-6 rounded-2xl bg-black/50 backdrop-blur-md border border-purple-600 shadow-xl lg:col-span-2">
                <h2 className="text-xl font-semibold mb-4 text-pink-300">
                  📊 Thống kê tổng quan
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#555" />
                    <XAxis dataKey="name" stroke="#f9a8d4" />
                    <YAxis stroke="#f9a8d4" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f1f2e",
                        borderColor: "#9333ea",
                        color: "#fff",
                      }}
                    />
                    <Bar dataKey="value" fill="#f472b6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="p-6 rounded-2xl bg-black/50 backdrop-blur-md border border-pink-600 shadow-xl">
                <h2 className="text-xl font-semibold mb-4 text-indigo-300">
                  🥧 Người dùng mới / cũ
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={100}
                      fill="#8884d8"
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f1f2e",
                        borderColor: "#ec4899",
                        color: "#fff",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Line Chart */}
            <div className="p-6 rounded-2xl bg-black/50 backdrop-blur-md border border-indigo-600 shadow-xl">
              <h2 className="text-xl font-semibold mb-4 text-indigo-300">
                📈 Lượt xem theo tháng
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="month" stroke="#93c5fd" />
                  <YAxis stroke="#93c5fd" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f1f2e",
                      borderColor: "#ec4899",
                      color: "#fff",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="views"
                    stroke="#60a5fa"
                    strokeWidth={3}
                    dot={{ r: 6, fill: "#f472b6" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
              <div className="p-5 rounded-2xl bg-black/50 backdrop-blur-md border border-indigo-600 shadow-lg">
                <h2 className="text-lg font-semibold mb-3 text-pink-300">
                  🔥 Top 5 phim hot
                </h2>
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-indigo-500 text-indigo-300">
                      <th className="py-2">Tên phim</th>
                      <th>Lượt xem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topMovies.map((movie) => (
                      <tr
                        key={movie._id}
                        className="border-b border-gray-700 hover:bg-pink-600/20 transition"
                      >
                        <td className="py-2 text-pink-400 hover:underline cursor-pointer">
                          {movie.name}
                        </td>
                        <td>{movie.views?.toLocaleString() || 0}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              
            </div>
          </>
        )}
      </main>
    </div>
  );
};

const StatBox = ({ label, value, icon, color }) => (
  <div
    className={`relative flex items-center p-5 rounded-2xl shadow-lg bg-gradient-to-r ${color} 
        border border-white/20 transition duration-300 transform hover:scale-105 cursor-pointer overflow-hidden`}
  >
    <div className="absolute top-[-10px] right-[-10px] w-12 h-12 bg-white/20 rounded-full animate-ping z-0" />
    <div className="relative z-10 text-4xl mr-4 drop-shadow-lg">{icon}</div>
    <div className="relative z-10">
      <div className="text-sm font-medium">{label}</div>
      <div className="text-3xl font-bold mt-1 drop-shadow-sm">{value}</div>
    </div>
  </div>
);

export default AdminDashboardPage;
