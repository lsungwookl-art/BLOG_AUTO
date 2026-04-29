"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "홈",
    href: "/",
    icon: "🏠",
  },
  {
    label: "AI로 콘텐츠 기획",
    href: "/planning",
    icon: "💡",
  },
  {
    label: "블로그 글 작성",
    href: "/blog",
    icon: "✍️",
  },
  {
    label: "URL → 콘텐츠",
    href: "/url-convert",
    icon: "🔗",
  },
  {
    label: "콘텐츠 관리",
    href: "/contents",
    icon: "📂",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      <div className="p-5 border-b border-gray-100">
        <h1 className="text-xl font-bold text-purple-600">✨ A_long_AI</h1>
        <p className="text-xs text-gray-400 mt-1">AI 마케팅 파트너</p>
      </div>

      <nav className="flex-1 p-3">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
          메뉴
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-purple-50 text-purple-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-purple-50 rounded-lg p-3">
          <p className="text-xs font-medium text-purple-700">Free 플랜</p>
          <p className="text-xs text-purple-500 mt-0.5">Claude API로 구동</p>
        </div>
      </div>
    </aside>
  );
}
