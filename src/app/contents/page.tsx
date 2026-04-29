"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ContentItem = {
  id: string;
  type: "BLOG" | "URL_CONVERT" | "PLANNING";
  title: string;
  createdAt: string;
};

const typeLabel: Record<string, { label: string; color: string }> = {
  BLOG: { label: "블로그", color: "bg-blue-100 text-blue-700" },
  URL_CONVERT: { label: "URL 변환", color: "bg-green-100 text-green-700" },
  PLANNING: { label: "기획", color: "bg-purple-100 text-purple-700" },
};

export default function ContentsPage() {
  const [contents, setContents] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/contents");
    const data = await res.json();
    setContents(data);
    setLoading(false);
  }

  async function handleDelete(id: string) {
    await fetch(`/api/contents/${id}`, { method: "DELETE" });
    setContents((prev) => prev.filter((c) => c.id !== id));
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📂 콘텐츠 관리</h2>
        <p className="text-gray-500 mt-1">생성한 콘텐츠를 확인하고 관리해요</p>
      </div>

      {loading && (
        <div className="text-center text-gray-400 py-12">불러오는 중...</div>
      )}

      {!loading && contents.length === 0 && (
        <div className="text-center py-12 bg-white border border-gray-200 rounded-xl">
          <p className="text-gray-400 text-sm">아직 생성된 콘텐츠가 없어요</p>
          <div className="flex gap-3 justify-center mt-4">
            <Link href="/blog" className="text-xs text-purple-600 border border-purple-200 px-3 py-1.5 rounded-lg hover:bg-purple-50">
              블로그 글 작성하기
            </Link>
            <Link href="/planning" className="text-xs text-purple-600 border border-purple-200 px-3 py-1.5 rounded-lg hover:bg-purple-50">
              콘텐츠 기획하기
            </Link>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {contents.map((item) => {
          const meta = typeLabel[item.type];
          return (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${meta.color}`}>
                    {meta.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {new Date(item.createdAt).toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href={`/contents/${item.id}`}
                  className="text-xs text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50"
                >
                  보기
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-xs text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50"
                >
                  삭제
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
