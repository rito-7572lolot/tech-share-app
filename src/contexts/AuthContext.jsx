import { createContext, useContext, useState } from "react";

// ログイン状態を共有するためのContext
const AuthContext = createContext();

// アプリ全体にログイン情報を提供する
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // ログインする
  const login = () => {
    setUser({ name: 'Tech Taro' });
  };

  // ログアウトする
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 他のコンポーネントからログイン情報を使う
export function useAuth() {
  return useContext(AuthContext);
}
