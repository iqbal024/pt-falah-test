"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setGeneralError("");

    if (!email.trim()) {
      setEmailError("Email tidak boleh kosong");
      return;
    }
    if (!password.trim()) {
      setPasswordError("Password tidak boleh kosong");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!result.success) {
        setGeneralError(result.message || "Login gagal");
        return;
      }

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      router.push("/dashboard");
    } catch (err) {
      setGeneralError("Gagal terhubung ke server. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen h-screen bg-white flex overflow-hidden">
      <div className="hidden lg:flex w-1/2 bg-[#F8FAFC] items-center justify-center relative overflow-hidden">
        <div className="relative z-10">
          <Image
            src="/img/ilus.png"
            alt="EduRise Illustration"
            width={850}
            height={920}
            className="object-contain scale-110"
            priority
          />
          <div className="absolute -top-8 -left-10 text-5xl">✨</div>
          <div className="absolute bottom-40 right-16 text-6xl rotate-12">
            💻
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 md:p-12 overflow-auto">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow">
              E
            </div>
            <span className="text-4xl font-bold text-slate-900 tracking-tight">
              EduRise
            </span>
          </div>

          <p className="text-slate-600 text-lg mb-2">
            Tingkatkan kemampuanmu, raih masa depan lebih baik
          </p>
          <h1 className="text-4xl font-semibold text-slate-900 mb-8">Masuk</h1>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  ✉️
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError("");
                  }}
                  placeholder="admin@gmail.com"
                  className={`w-full pl-11 pr-4 py-4 border rounded-2xl focus:outline-none focus:ring-1 text-base ${
                    emailError ? "border-red-500" : "border-slate-300"
                  }`}
                  disabled={loading}
                />
              </div>
              {emailError && (
                <p className="text-red-500 text-sm mt-1.5">{emailError}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError("");
                  }}
                  placeholder="admin123"
                  className={`w-full pl-4 pr-12 py-4 border rounded-2xl focus:outline-none focus:ring-1 text-base ${
                    passwordError ? "border-red-500" : "border-slate-300"
                  }`}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  disabled={loading}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {passwordError && (
                <p className="text-red-500 text-sm mt-1.5">{passwordError}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                />
                <span className="text-slate-600">Ingat saya</span>
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Lupa password?
              </a>
            </div>

            {generalError && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm py-3 px-4 rounded-2xl text-center">
                {generalError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 transition-all text-white font-semibold py-4 rounded-2xl text-lg flex items-center justify-center gap-3 shadow-md"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sedang masuk...
                </>
              ) : (
                "Masuk"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
