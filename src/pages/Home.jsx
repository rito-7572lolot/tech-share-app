
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../hooks/useSearch";

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const {
  searchQuery,
  setSearchQuery,
  filteredArticles
} = useSearch(articles);
  // APIから記事を全件取得
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/articles`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("記事の取得に失敗しました");
        }
        return res.json();
      })
      .then((data) => {
        setArticles(data);
      })
      .catch((error) => {
        console.error("記事の取得に失敗しました", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // 読み込み中
  if (loading) {
    return <p>記事を読み込んでいます...</p>;
  }

  return (
    <div className="home-page">

      <h1 style={{
        fontSize: "28px",
        marginBottom: "24px"
      }}>
        TechShare 技術記事一覧
      </h1>
      {/* 記事検索 */}
<input
  type="text"
  placeholder="記事を検索..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    fontSize: "16px",
    marginBottom: "24px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxSizing: "border-box"
  }}
/>

      {/* 2列のグリッド */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px"
      }}>

       {filteredArticles.map((article) => (
          <Link
            to={`/articles/${article.id}`}
            key={article.id}
            style={{
              display: "block",
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              color: "#333",
              textDecoration: "none",
              boxShadow: "0 2px 6px #ddd"
            }}
          >
            <h2 style={{ fontSize: "20px" }}>
              {article.title}
            </h2>

            <p>投稿者：{article.author}</p>

            <p>投稿日：{article.createdAt}</p>

            <p>
              {(article.content || "")
                .replace(/[#*`]/g, "")
                .slice(0, 80)}
              ...
            </p>

            <p style={{ color: "#2563eb" }}>
              記事を読む →
            </p>

          </Link>
        ))}
{filteredArticles.length === 0 && (
  <p>記事が見つかりません</p>
)}
      </div>
    </div>
  );
}

export default Home;
