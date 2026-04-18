import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0A0F1C] text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-8">
          <div className="col-span-2 md:col-span-1">
            <div className="text-3xl font-bold text-white mb-2">EduRise</div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Tingkatkan kemampuanmu, raih masa depan lebih baik
            </p>

            <div className="flex gap-3 mt-8">
              <a
                href="#"
                className="w-9 h-9 bg-[#1F2937] hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-lg">in</span>
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-[#1F2937] hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors"
              >
                📷
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-[#1F2937] hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors"
              >
                f
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-[#1F2937] hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
              >
                ▶️
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-[#1F2937] hover:bg-sky-500 rounded-full flex items-center justify-center transition-colors"
              >
                𝕏
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              4 Kategori teratas
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">
                Pemrograman
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Keuangan
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Desain
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Bisnis
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Tautan</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">
                Tentang kami
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Kontak kami
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Bergabung dengan kami
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Bantuan</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">
                Pusat bantuan
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                FAQs
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Syarat &amp; ketentuan
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Kebijakan privasi
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">
              Download EduRise di
            </h4>

            <div className="space-y-3">
              <a
                href="#"
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-all px-5 py-3 rounded-2xl"
              >
                <div className="text-2xl"></div>
                <div>
                  <p className="text-xs text-gray-400">Download on the</p>
                  <p className="text-sm font-medium">App Store</p>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-all px-5 py-3 rounded-2xl"
              >
                <div className="text-2xl">▶</div>
                <div>
                  <p className="text-xs text-gray-400">GET IT ON</p>
                  <p className="text-sm font-medium">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
          © 2025 - EduRise. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
