"use client";

import { useState } from "react";

export default function BlogPage() {
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [tone, setTone] = useState("전문적이고 친근하게");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ title: string; body: string } | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, keywords, tone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "오류가 발생했습니다");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">✍️ 블로그 글 작성</h2>
        <p className="text-gray-500 mt-1">AI가 SEO 최적화된 블로그 글을 작성해드려요</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            블로그 주제 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="예: 2025년 최신 AI 마케팅 트렌드"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">핵심 키워드</label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="예: AI 마케팅, 자동화, 콘텐츠 전략 (쉼표로 구분)"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">글의 톤</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option>전문적이고 친근하게</option>
            <option>캐주얼하고 재미있게</option>
            <option>격식체로 전문적으로</option>
            <option>이야기 형식으로</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading || !topic.trim()}
          className="bg-purple-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "생성 중..." : "블로그 글 생성하기"}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-4 text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">생성된 블로그 글</h3>
            <button
              onClick={() => navigator.clipboard.writeText(result.body)}
              className="text-xs text-purple-600 hover:text-purple-800 border border-purple-200 px-3 py-1 rounded-lg"
            >
              복사하기
            </button>
          </div>
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap text-sm text-gray-800 leading-relaxed font-sans">
              {result.body}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
