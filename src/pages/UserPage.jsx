import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getUser } from "../api/api";

export default function UserPage() {
  const { id } = useParams();
  const { data: user, isLoading, isError } = useQuery({ queryKey: ["user", id], queryFn: () => getUser(id) });
  if (isLoading) return <div className="message">Загрузка профиля...</div>;
  if (isError || !user) return <div className="message error">Не удалось загрузить пользователя. <Link to="/">Вернуться</Link></div>;
  return <section className="detail"><Link to="/" className="back">← Все пользователи</Link><div className="profile-card"><img className="profile-image" src={user.image} alt=""/><h1>{user.firstName} {user.lastName}</h1><p className="subtitle">{user.email}</p><div className="detail-grid">{[["Имя пользователя",user.username],["Возраст",user.age],["Пол",user.gender],["Телефон",user.phone],["Университет",user.university],["Компания",user.company?.name],["Город",user.address?.city],["Страна",user.address?.country]].map(([label,value])=><div className="detail-item" key={label}><span>{label}</span><b>{value || "—"}</b></div>)}</div></div></section>;
}
