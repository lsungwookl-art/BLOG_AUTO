"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Content = {
  id: string;
  type: string;
  title: string;
  body: string;
  createdAt: string;
};

export default function ContentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [content, setContent] = useState<Content | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/contents/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setContent(d);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-8 text-gray-400">불러오는 중...</div>;
  if (!content) return <div className="p-8 text-gray-400">콘텐츠를 찾을 수 없습니다</div>;

  return (
    <div className="p-8 max-w-4xl">
      <button
        onClick={() => router.back()}
        className="text-sm text-gray-500 hover:text-gray-700 mb-4 flex items-center gap-1"
      >
        ← 목록으로
      </button>

      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">{content.title}</h2>
          <button
            onClick={() => navigator.clipboard.writeText(content.body)}
            className="text-xs text-purple-600 border border-purple-200 px-3 py-1 rounded-lg hover:bg-purple-50"
          >
            복사하기
          </button>
        </div>
        <p className="text-xs text-gray-400 mb-4">
          {new Date(content.createdAt).toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
        <pre className="whitespace-pre-wrap text-sm text-gray-800 leading-relaxed font-sans">
          {content.body}
        </pre>
      </div>
    </div>
  );
}
