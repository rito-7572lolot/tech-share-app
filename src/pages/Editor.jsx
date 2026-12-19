import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams
} from "react-router-dom";

import ReactMarkdown from "react-markdown";
import { useAuth } from "../contexts/AuthContext";

function Editor() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // ログインしていなければトップページへ戻す
  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  // 編集モードの場合、記事を取得する
  
  useEffect(() => {
    if (!id || !user) return;

    fetch(`${import.meta.env.VITE_API_URL}/articles/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("記事が見つかりません");
        }
        return response.json();
      })
      .then((data) => {
        if (data.author !== user.name) {
          alert("この記事を編集する権限がありません");
          navigate("/");
          return;
        }

        setTitle(data.title);
        setContent(data.content || "");
      })
      .catch((error) => {
        console.error(error);
        alert("記事を取得できませんでした");
        navigate("/");
      });
  }, [id, user, navigate]);

  // 投稿・編集処理
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("タイトルと本文を入力してください");
      return;
    }

    setLoading(true);

 const articleData = id
  ? {
      title,
      content
    }
  : {
      title,
      content,
      author: user.name,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    try {
      const response = await fetch(
        id
  ? `${import.meta.env.VITE_API_URL}/articles/${id}`
  : `${import.meta.env.VITE_API_URL}/articles`,
        {
          method: id ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(articleData)
        }
      );

      if (!response.ok) {
        throw new Error("保存に失敗しました");
      }

      alert(id ? "記事を更新しました" : "記事を投稿しました");
      navigate("/");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <p>ログインを確認しています...</p>;
  }

return (
  <div className="editor-page">
    <div className="editor-header">
   
      <h1 >
        {id ? "記事の編集" : "新規作成"}
      </h1>

 <button
    type="submit"
    form="article-form"
    disabled={loading}
    className="editor-submit"
  >
    {loading ? "保存中..." : id ? "更新する" : "投稿する"}
  </button>
</div>
     <form id="article-form" onSubmit={handleSubmit}>
        {/* タイトル入力 */}
        <div style={{ marginBottom: "20px" }}>
          <label>タイトル</label>

<input
  type="text"
  placeholder="記事のタイトルを入力してください"
  className="editor-title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>
        </div>

{/* Markdown入力とプレビュー */}
<div className="editor-grid">

  {/* 左側：Markdown入力 */}
  <div>
    <h2>Markdown入力</h2>

    <textarea
      placeholder="マークダウンで本文を記述..."
      className="editor-textarea"
      value={content}
      onChange={(e) => setContent(e.target.value)}
    />
  </div>

  {/* 右側：リアルタイムプレビュー */}
  <div>
    <h2>プレビュー</h2>

    <div className="editor-preview">
      {content ? (
        <ReactMarkdown>{content}</ReactMarkdown>
      ) : (
        <p>プレビュー領域</p>
      )}
    </div>
  </div>

</div>
      </form>
    </div>
  );
}

export default Editor;