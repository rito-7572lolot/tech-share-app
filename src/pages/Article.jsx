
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
    fetch(`http://localhost:3000/articles/${id}`)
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
        `http://localhost:3000/articles/${article.id}`,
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
    <div>
      <Link to="/">← 記事一覧に戻る</Link>

      <h1>{article.title}</h1>

      <p>投稿者：{article.author}</p>

      <p>投稿日：{article.createdAt}</p>

      <hr />

      {/* Markdown形式で本文を表示 */}
      <ReactMarkdown>
        {article.content || ""}
      </ReactMarkdown>

      {/* ログイン中かつ投稿者本人だけ表示 */}
      {isOwner && (
        <div style={{ marginTop: "24px" }}>
          <Link to={`/edit/${article.id}`}>
            編集
          </Link>

          <button
            onClick={handleDelete}
            style={{ marginLeft: "16px" }}
          >
            削除
          </button>
        </div>
      )}
    </div>
  );
}

export default Article;
