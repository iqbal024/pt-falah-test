"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";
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
  category: string;
  level: string;
}

export default function CoursesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || "",
  );
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all",
  );
  const [showFilter, setShowFilter] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsedUser: User = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Failed to parse user data");
        router.push("/login");
      }
    } else {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    router.replace(`/courses?${params.toString()}`, { scroll: false });
  }, [debouncedSearch, selectedCategory, router]);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/courses?search=${debouncedSearch}&category=${selectedCategory}`,
        );
        if (res.ok) {
          const data = await res.json();
          setCourses(data);
        }
      } catch (error) {
        console.error("Failed to fetch courses", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [debouncedSearch, selectedCategory]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat === selectedCategory ? "all" : cat);
  };

  const categories = [
    { name: "Pemrograman", count: 574 },
    { name: "Data science", count: 568 },
    { name: "Pemrograman mobile", count: 1345 },
    { name: "Framer", count: 558 },
    { name: "Webflow", count: 124 },
    { name: "Bisnis", count: 892 },
    { name: "Keuangan", count: 445 },
    { name: "Desain", count: 1203 },
    { name: "Marketing", count: 673 },
    { name: "Fotografi", count: 312 },
  ];

  const activeFilterCount = selectedCategory !== "all" ? 1 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {user && (
          <div className="flex items-center gap-5 mb-10">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white shadow-md">
              <Image
                src={user.avatar || "https://i.pravatar.cc/150?u=kevin"}
                alt={user.name}
                width={64}
                height={64}
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {user.name}
              </h2>
              <p className="text-gray-600 mt-1">{user.bio}</p>
            </div>
          </div>
        )}

        <div className="flex border-b mb-8">
          <button
            onClick={() => router.push("/dashboard")}
            className="px-8 py-4 text-gray-500 hover:text-gray-700 font-medium transition"
          >
            Dashboard
          </button>
          <button className="px-8 py-4 text-blue-600 font-medium border-b-4 border-blue-600">
            Daftar kursus
          </button>
          <button
            onClick={() => router.push("/profile")}
            className="px-8 py-4 text-gray-500 hover:text-gray-700 font-medium transition"
          >
            Profil saya
          </button>
        </div>

        <h1 className="text-3xl font-semibold mb-8">Daftar kursus (500)</h1>

        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-2xl hover:bg-gray-50 transition font-medium"
          >
            Filter
            {activeFilterCount > 0 && (
              <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="flex-1 relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="UI/UX"
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>
          </div>
        </div>

        <div className="flex gap-8">
          {showFilter && (
            <div className="w-72 flex-shrink-0 bg-white rounded-3xl p-6 border shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-lg">Category</h3>
                <button
                  onClick={() => setShowFilter(false)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {categories.map((cat) => (
                  <label
                    key={cat.name}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategory === cat.name}
                      onChange={() => handleCategoryChange(cat.name)}
                      className="w-4 h-4 accent-blue-600 rounded"
                    />
                    <span className="text-sm flex-1">{cat.name}</span>
                    <span className="text-xs text-gray-400">({cat.count})</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1">
            {loading ? (
              <div className="text-center py-20 text-gray-500">
                Memuat kursus...
              </div>
            ) : courses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <div className="text-6xl mb-6">📚</div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  Belum ada daftar kursus yang dapat diikuti
                </h2>
                <p className="text-gray-500">Mohon tunggu beberapa saat ...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="relative h-44 flex-shrink-0">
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

                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-semibold text-base leading-tight mb-4 line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-6 line-clamp-2 flex-1">
                        {course.instructor}
                      </p>

                      <div className="mt-auto flex flex-col gap-3">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl text-sm font-medium transition">
                          Lihat Detail Kursus
                        </button>
                        <button className="border border-gray-300 hover:bg-gray-50 py-3 rounded-2xl text-sm font-medium transition">
                          Tambah Kursus
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
