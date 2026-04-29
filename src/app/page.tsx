import Link from "next/link";

const features = [
  {
    href: "/planning",
    icon: "💡",
    title: "AI로 콘텐츠 기획",
    desc: "주제와 키워드를 입력하면 AI가 콘텐츠 아이디어와 초안을 생성해요",
    badge: "인기",
    badgeColor: "bg-purple-100 text-purple-700",
  },
  {
    href: "/blog",
    icon: "✍️",
    title: "블로그 글 작성",
    desc: "AI가 자료 조사부터 SEO 최적화까지 고품질 블로그 글을 만들어드려요",
    badge: "NEW",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    href: "/url-convert",
    icon: "🔗",
    title: "URL → 콘텐츠 변환",
    desc: "어떤 링크든 블로그 포스트, SNS 글, 카드뉴스 텍스트로 변환해요",
    badge: null,
    badgeColor: "",
  },
  {
    href: "/contents",
    icon: "📂",
    title: "콘텐츠 관리",
    desc: "생성한 콘텐츠를 한 곳에서 관리하고 확인해요",
    badge: null,
    badgeColor: "",
  },
];

export default function Home() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">어떤 콘텐츠를 만들어볼까요?</h2>
        <p className="text-gray-500 mt-1">AI가 기획부터 작성까지 도와드립니다</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className="bg-white border border-gray-200 rounded-xl p-6 hover:border-purple-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-3xl">{f.icon}</span>
              {f.badge && (
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${f.badgeColor}`}>
                  {f.badge}
                </span>
              )}
            </div>
            <h3 className="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
              {f.title}
            </h3>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">{f.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
