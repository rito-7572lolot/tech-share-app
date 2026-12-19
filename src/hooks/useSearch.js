import { useState, useMemo } from "react";

export function useSearch(articles) {
  // 検索ワードを管理
  const [searchQuery, setSearchQuery] = useState("");

  // 検索結果を計算
  const filteredArticles = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    // 検索ワードが空なら全件表示
    if (!keyword) {
      return articles;
    }

    // タイトルと本文を検索
    return articles.filter((article) => {
      const title = (article.title || "").toLowerCase();
      const content = (article.content || "").toLowerCase();

      return (
        title.includes(keyword) ||
        content.includes(keyword)
      );
    });
  }, [articles, searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    filteredArticles
  };
}