"use client";

import { useState } from "react";

const outputTypes = [
  { value: "blog", label: "블로그 포스트" },
  { value: "sns", label: "SNS 게시글 (인스타/페이스북)" },
  { value: "card", label: "카드뉴스 텍스트" },
];

export default function UrlConvertPage() {
  const [url, setUrl] = useState("");
  const [outputType, setOutputType] = useState("blog");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ title: string; body: string } | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/url-convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, outputType }),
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
        <h2 className="text-2xl font-bold text-gray-900">🔗 URL → 콘텐츠 변환</h2>
        <p className="text-gray-500 mt-1">링크를 입력하면 AI가 원하는 형태의 콘텐츠로 변환해드려요</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            URL <span className="text-red-500">*</span>
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/article"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">변환 형식</label>
          <div className="flex gap-3">
            {outputTypes.map((t) => (
              <label
                key={t.value}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer text-sm transition-colors ${
                  outputType === t.value
                    ? "border-purple-400 bg-purple-50 text-purple-700"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="outputType"
                  value={t.value}
                  checked={outputType === t.value}
                  onChange={() => setOutputType(t.value)}
                  className="hidden"
                />
                {t.label}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="bg-purple-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "변환 중..." : "콘텐츠 변환하기"}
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
            <h3 className="font-semibold text-gray-900">변환된 콘텐츠</h3>
            <button
              onClick={() => navigator.clipboard.writeText(result.body)}
              className="text-xs text-purple-600 hover:text-purple-800 border border-purple-200 px-3 py-1 rounded-lg"
            >
              복사하기
            </button>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-gray-800 leading-relaxed font-sans">
            {result.body}
          </pre>
        </div>
      )}
    </div>
  );
}
