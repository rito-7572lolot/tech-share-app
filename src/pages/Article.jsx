
import { useEffect, useState } from "react";
import {
  useParams,
  Link,
  useNavigate
} from "react-router-dom";

import ReactMarkdown from "react-markdown";
import { useAuth } from "../contexts/AuthContext";

function Article() {
  // URLから記事IDを取得
  const { id } = useParams();

  // ログインユーザーを取得
  const { user } = useAuth();

  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  // APIから記事を1件取得
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/articles/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("記事が見つかりません");
        }
        return response.json();
      })
      .then((data) => {
        setArticle(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>記事を読み込んでいます...</p>;
  }

  if (!article) {
    return <p>記事が見つかりませんでした。</p>;
  }

  // ログイン中で投稿者本人か確認
  const isOwner = user && user.name === article.author;

  // 記事を削除
  const handleDelete = async () => {
    const result = window.confirm(
      "この記事を削除しますか？"
    );

    if (!result) return;

    try {
     const response = await fetch(
  `${import.meta.env.VITE_API_URL}/articles/${article.id}`,
  {
    method: "DELETE"
  }
);

      if (!response.ok) {
        throw new Error("削除に失敗しました");
      }

      alert("記事を削除しました");
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

   return (
    <div className="article-page">
      <article className="article-card">

        <h1 className="article-title">
          {article.title}
        </h1>

        <div className="article-meta">
          <p>
            {article.author} / {article.createdAt}
          </p>

          {isOwner && (
            <div className="article-actions">
              <Link
                to={`/edit/${article.id}`}
                className="article-edit"
              >
                編集
              </Link>

              <button
                onClick={handleDelete}
                className="article-delete"
              >
                削除
              </button>
            </div>
          )}
        </div>

        <hr className="article-divider" />

        <div className="article-content">
          <ReactMarkdown>
            {article.content || ""}
          </ReactMarkdown>
        </div>

      </article>
    </div>
  );
}
export default Article;
