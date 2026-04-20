"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
}

interface Course {
  id: string;
  title: string;
  instructor: string;
  thumbnail: string;
  progress?: number;
  category?: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [displayedCourses, setDisplayedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  const router = useRouter();
  const itemsPerLoad = 4;

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(savedUser));

    const fetchData = async () => {
      try {
        const [myRes, recRes] = await Promise.all([
          fetch("/api/my-courses"),
          fetch("/api/recommendations"),
        ]);

        const myData = await myRes.json();
        const recData = await recRes.json();

        setMyCourses(myData);
        setRecommendedCourses(recData);
        setDisplayedCourses(recData.slice(0, itemsPerLoad));
        setHasMore(recData.length > itemsPerLoad);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleLoadMore = () => {
    const currentLength = displayedCourses.length;
    const nextBatch = recommendedCourses.slice(
      currentLength,
      currentLength + itemsPerLoad,
    );

    setDisplayedCourses([...displayedCourses, ...nextBatch]);

    if (currentLength + itemsPerLoad >= recommendedCourses.length) {
      setHasMore(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat Dashboard...
      </div>
    );
  }

  const isMyCoursesEmpty = myCourses.length === 0;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header user={user} />

      <div className="bg-emerald-500 text-white py-3 text-sm font-medium">
        <div className="max-w-7xl mx-auto px-6">
          ✅ Selamat datang kembali, {user?.name?.split(" ")[0]}! Minggu baru,
          semangat baru! Yuk lanjutkan perjalanan belajarmu ✨
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white shadow-md">
              <Image
                src={user?.avatar || "https://i.pravatar.cc/150?u=waroengkuy"}
                alt={user?.name || ""}
                width={80}
                height={80}
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-gray-900">
                {user?.name}
              </h1>
              <p className="text-gray-600 mt-1">{user?.bio}</p>
            </div>
          </div>

          <div className="flex border-b">
            <button className="px-8 py-4 font-medium text-blue-600 border-b-4 border-blue-600">
              Dashboard
            </button>
            <button
              onClick={() => router.push("/courses")}
              className="px-8 py-4 font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Daftar kursus
            </button>
            <button
              onClick={() => router.push("/profile")}
              className="px-8 py-4 font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Profil saya
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#FFF4ED] p-6 rounded-3xl flex items-center gap-4">
            <div className="text-4xl">📚</div>
            <div>
              <div className="text-4xl font-bold">{myCourses.length}</div>
              <div className="text-sm text-gray-600">Kursus diikuti</div>
            </div>
          </div>
          <div className="bg-[#E0F2FE] p-6 rounded-3xl flex items-center gap-4">
            <div className="text-4xl">📖</div>
            <div>
              <div className="text-4xl font-bold">
                {
                  myCourses.filter(
                    (c) => c.progress && c.progress > 0 && c.progress < 100,
                  ).length
                }
              </div>
              <div className="text-sm text-gray-600">Kursus aktif</div>
            </div>
          </div>
          <div className="bg-[#ECFDF5] p-6 rounded-3xl flex items-center gap-4">
            <div className="text-4xl">🏆</div>
            <div>
              <div className="text-4xl font-bold">
                {myCourses.filter((c) => c.progress === 100).length}
              </div>
              <div className="text-sm text-gray-600">Kursus selesai</div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">
            Kursus saya ({myCourses.length})
          </h2>

          {isMyCoursesEmpty ? (
            <div className="bg-white rounded-3xl p-16 text-center border">
              <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-5xl">
                📚
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Belum ada kursus yang diikuti
              </h3>
              <p className="text-gray-500 mb-8">
                Tambah kursus di daftar kursus
              </p>
              <button
                onClick={() => router.push("/courses")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3.5 rounded-2xl font-medium transition"
              >
                Tambah Kursus
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {myCourses.map((course) => {
                const isCompleted = course.progress === 100;
                const isNotStarted =
                  course.progress === 0 || course.progress === undefined;

                return (
                  <div
                    key={course.id}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                  >
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      width={400}
                      height={220}
                      className="w-full h-52 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="font-semibold leading-tight mb-1">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-6">
                        {course.instructor}
                      </p>

                      {course.progress !== undefined && (
                        <div className="mb-6">
                          <div className="flex justify-between text-xs mb-1.5">
                            <span>Progress</span>
                            <span className="font-medium">
                              {course.progress}%
                            </span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${isCompleted ? "bg-emerald-500" : "bg-blue-600"}`}
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="space-y-3">
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl text-sm font-medium transition">
                          {isNotStarted ? "Mulai Kursus" : "Lanjutkan Kursus"}
                        </button>

                        <button
                          disabled={!isCompleted}
                          className={`w-full py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                            isCompleted
                              ? "bg-gray-100 hover:bg-gray-200 text-gray-700"
                              : "bg-gray-100 text-gray-400 cursor-not-allowed"
                          }`}
                        >
                          ⬇️ Download Sertifikat
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-8">Rekomendasi kursus</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative h-44">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-blue-600">
                    {course.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-semibold text-base leading-tight mb-3 line-clamp-2 min-h-[44px]">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-8 line-clamp-2 flex-1">
                    {course.instructor}
                  </p>

                  <div className="mt-auto space-y-3">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-2xl text-sm font-medium transition-all active:scale-[0.985]">
                      Lihat Detail Kursus
                    </button>
                    <button className="w-full border border-gray-300 hover:bg-gray-50 py-3.5 rounded-2xl text-sm font-medium transition-all active:scale-[0.985]">
                      Tambah Kursus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            {hasMore ? (
              <button
                onClick={handleLoadMore}
                className="px-10 py-4 border border-gray-300 rounded-3xl text-sm font-medium hover:bg-gray-50 hover:border-gray-400 transition"
              >
                Lihat Lebih Banyak
              </button>
            ) : (
              <button
                disabled
                className="px-10 py-4 border border-gray-300 rounded-3xl text-sm font-medium text-gray-400 cursor-not-allowed"
              >
                Tidak ada lagi kursus
              </button>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
