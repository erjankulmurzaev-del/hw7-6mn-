import { Link, Route, Routes, Navigate } from "react-router-dom";
import UsersPage from "./pages/UsersPage";
import UserPage from "./pages/UserPage";

export default function App() {
  return <div className="app">
    <header className="header"><Link to="/" className="brand"><span className="brand-icon">U</span> User<span>Space</span></Link><span className="header-note">Панель управления</span></header>
    <main><Routes><Route path="/" element={<UsersPage />} /><Route path="/users/:id" element={<UserPage />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></main>
    <footer>USERSPACE · Управление пользователями</footer>
  </div>;
}
