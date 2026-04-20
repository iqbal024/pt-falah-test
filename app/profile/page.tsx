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

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [jabatan, setJabatan] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const [emailNotifications, setEmailNotifications] = useState({
    aktif: true,
    laporanMingguan: true,
    pencapaianSertifikat: true,
    rekomendasiKursus: false,
  });

  const [whatsappNotifications, setWhatsappNotifications] = useState({
    aktif: false,
    kirimMotivasi: false,
  });

  const router = useRouter();

  const initializeProfile = () => {
    const token = localStorage.getItem("token");
    const savedUserStr = localStorage.getItem("user");

    if (!token || !savedUserStr) {
      router.push("/login");
      return;
    }

    try {
      const parsedUser: User = JSON.parse(savedUserStr);

      setUser(parsedUser);

      const nameParts = parsedUser.name.split(" ");
      setFirstName(nameParts[0] || "");
      setLastName(nameParts.slice(1).join(" ") || "");
      setEmail(parsedUser.email || "");
      setUsername(parsedUser.email?.split("@")[0] || "user07");
      setWhatsapp("+62 876677654");
      setJabatan("Seorang penjual warung yang handal");
    } catch (error) {
      console.error("Failed to parse user data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initializeProfile();
  }, [router]);

  const handleSaveProfile = () => alert("Profil berhasil disimpan! (Simulasi)");
  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert("Password baru dan konfirmasi tidak cocok!");
      return;
    }
    alert("Password berhasil diubah! (Simulasi)");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSaveEmailSettings = () =>
    alert("Pengaturan email berhasil disimpan!");
  const handleSaveWhatsappSettings = () =>
    alert("Pengaturan WhatsApp berhasil disimpan!");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat Profil...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center gap-5 mb-10">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white shadow-md">
            <Image
              src={user?.avatar || "https://i.pravatar.cc/150?u=kevin"}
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

        <div className="flex border-b mb-10">
          <button
            onClick={() => router.push("/dashboard")}
            className="px-8 py-4 text-gray-500 hover:text-gray-700 font-medium"
          >
            Dashboard
          </button>
          <button
            onClick={() => router.push("/courses")}
            className="px-8 py-4 text-gray-500 hover:text-gray-700 font-medium"
          >
            Daftar kursus
          </button>
          <button className="px-8 py-4 text-blue-600 font-medium border-b-4 border-blue-600">
            Profil saya
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl p-8 border">
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-6">
                <Image
                  src={user?.avatar || "https://i.pravatar.cc/300?u=kevin"}
                  alt="Profile"
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                />
              </div>
              <button className="w-full py-3 border border-dashed border-gray-300 rounded-2xl text-sm font-medium hover:bg-gray-50 transition">
                Unggah foto diri
              </button>
              <p className="text-center text-xs text-gray-500 mt-3">
                Ukuran gambar harus di bawah 1MB dan
                <br />
                rasio gambar harus 1:1
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h3 className="text-xl font-semibold mb-6">Akun</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama depan
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama belakang
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor whatsapp
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jabatan
                </label>
                <input
                  type="text"
                  value={jabatan}
                  onChange={(e) => setJabatan(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <button
              onClick={handleSaveProfile}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-2xl font-medium transition"
            >
              Simpan
            </button>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-semibold mb-6">Ubah password</h3>
          <div className="max-w-md space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showCurrentPass ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                  placeholder="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPass(!showCurrentPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showCurrentPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password baru
              </label>
              <div className="relative">
                <input
                  type={showNewPass ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                  placeholder="Password baru"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPass(!showNewPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showNewPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Konfirmasi password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                  placeholder="Konfirmasi password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showConfirmPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleChangePassword}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-2xl font-medium transition"
          >
            Ubah Password
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h3 className="font-semibold mb-5">
              Pengaturan pemberitahuan email
            </h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications.aktif}
                  onChange={(e) =>
                    setEmailNotifications({
                      ...emailNotifications,
                      aktif: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-blue-600"
                />
                <span>Pemberitahuan email aktif</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications.laporanMingguan}
                  onChange={(e) =>
                    setEmailNotifications({
                      ...emailNotifications,
                      laporanMingguan: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-blue-600"
                />
                <span>Laporan belajar kursus per minggu</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications.pencapaianSertifikat}
                  onChange={(e) =>
                    setEmailNotifications({
                      ...emailNotifications,
                      pencapaianSertifikat: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-blue-600"
                />
                <span>Pencapaian sertifikat</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications.rekomendasiKursus}
                  onChange={(e) =>
                    setEmailNotifications({
                      ...emailNotifications,
                      rekomendasiKursus: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-blue-600"
                />
                <span>Rekomendasi kursus terbaru</span>
              </label>
            </div>
            <button
              onClick={handleSaveEmailSettings}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl text-sm font-medium"
            >
              Simpan Pengaturan
            </button>
          </div>

          <div>
            <h3 className="font-semibold mb-5">
              Pengaturan pemberitahuan whatsapp
            </h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={whatsappNotifications.aktif}
                  onChange={(e) =>
                    setWhatsappNotifications({
                      ...whatsappNotifications,
                      aktif: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-blue-600"
                />
                <span>Pemberitahuan whatsapp tidak aktif</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={whatsappNotifications.kirimMotivasi}
                  onChange={(e) =>
                    setWhatsappNotifications({
                      ...whatsappNotifications,
                      kirimMotivasi: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-blue-600"
                />
                <span>Kirim pesan motivasi lewat whatsapp</span>
              </label>
            </div>
            <button
              onClick={handleSaveWhatsappSettings}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl text-sm font-medium"
            >
              Simpan Pengaturan
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
