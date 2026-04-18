"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface HeaderProps {
  user?: {
    name: string;
    avatar: string;
  } | null;
}

export default function Header({ user }: HeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div>
          <span className="text-3xl font-bold text-blue-600 tracking-tight">
            EduRise
          </span>
        </div>

        <div className="flex items-center gap-7">
          <div className="relative cursor-pointer group">
            <div className="text-2xl text-gray-600 group-hover:text-gray-800 transition-colors">
              🛎️
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-medium rounded-full flex items-center justify-center">
              3
            </div>
          </div>

          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200 shadow-sm">
              <Image
                src={user?.avatar || "https://i.pravatar.cc/150?u=default"}
                alt="Profile"
                width={36}
                height={36}
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-800 leading-none">
                {user?.name?.split(" ")[0] || "User"}
              </p>
              <p className="text-xs text-emerald-600">Online</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="hidden md:block text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
