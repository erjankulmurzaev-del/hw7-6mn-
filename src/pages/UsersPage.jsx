import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api, getUsers } from "../api/api";

const emptyForm = { firstName: "", lastName: "", email: "", age: "" };

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const client = useQueryClient();
  const queryKey = ["users", page * 10, search.trim()];
  const { data, isLoading, isError, error } = useQuery({ queryKey, queryFn: getUsers, placeholderData: old => old });

  const saveMutation = useMutation({
    mutationFn: async (values) => editing
      ? (await api.put(`/users/${editing}`, values)).data
      : (await api.post("/users/add", values)).data,
    onSuccess: (user) => {
      client.setQueryData(queryKey, old => {
        if (!old) return old;
        if (editing) return { ...old, users: old.users.map(item => item.id === editing ? { ...item, ...user } : item) };
        return { ...old, users: [ { ...user, id: user.id || Date.now() }, ...old.users ].slice(0, 10), total: old.total + 1 };
      });
      setForm(emptyForm); setEditing(null); setShowForm(false);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async id => { await api.delete(`/users/${id}`); return id; },
    onSuccess: id => client.setQueryData(queryKey, old => old ? { ...old, users: old.users.filter(u => u.id !== id), total: Math.max(0, old.total - 1) } : old)
  });

  const users = data?.users || [];
  const totalPages = Math.ceil((data?.total || 0) / 10);
  const startEdit = user => {
    setEditing(user.id);
    setForm({ firstName: user.firstName, lastName: user.lastName, email: user.email, age: user.age });
    setShowForm(true);
  };
  const submit = e => { e.preventDefault(); saveMutation.mutate({ ...form, age: Number(form.age) }); };
  const changeSearch = value => { setSearch(value); setPage(0); };

  return <section>
    <div className="page-heading"><div><p className="eyebrow">АДМИНИСТРИРОВАНИЕ</p><h1>Пользователи</h1><p className="subtitle">Управляйте пользователями в одном месте.</p></div><button className="primary" onClick={() => { setEditing(null); setForm(emptyForm); setShowForm(!showForm); }}>＋ Добавить пользователя</button></div>
    <div className="stats"><div className="stat"><span>Всего пользователей</span><strong>{data?.total ?? "—"}</strong></div><div className="stat"><span>На странице</span><strong>{users.length}</strong></div><div className="stat"><span>Страница</span><strong>{page + 1} / {Math.max(totalPages, 1)}</strong></div></div>
    {showForm && <form className="form-panel" onSubmit={submit}><div className="form-title">{editing ? "Редактировать пользователя" : "Новый пользователь"}</div><div className="form-grid">
      <input required placeholder="Имя" value={form.firstName} onChange={e => setForm({...form, firstName:e.target.value})}/>
      <input required placeholder="Фамилия" value={form.lastName} onChange={e => setForm({...form, lastName:e.target.value})}/>
      <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email:e.target.value})}/>
      <input required type="number" min="1" placeholder="Возраст" value={form.age} onChange={e => setForm({...form, age:e.target.value})}/>
    </div><div className="form-actions"><button className="primary" disabled={saveMutation.isPending}>{saveMutation.isPending ? "Сохранение..." : "Сохранить"}</button><button type="button" className="secondary" onClick={() => setShowForm(false)}>Отмена</button></div>{saveMutation.isError && <p className="error">Не удалось сохранить пользователя.</p>}</form>}
    <div className="toolbar"><div><h2>Список пользователей</h2><p>Найдено: {data?.total ?? 0}</p></div><input className="search" placeholder="⌕  Поиск по имени..." value={search} onChange={e => changeSearch(e.target.value)}/></div>
    {isLoading ? <div className="message">Загрузка пользователей...</div> : isError ? <div className="message error">Ошибка: {error.message}</div> : users.length === 0 ? <div className="message">Пользователи не найдены.</div> :
    <div className="table-wrap"><table><thead><tr><th>ПОЛЬЗОВАТЕЛЬ</th><th>EMAIL</th><th>ВОЗРАСТ</th><th>СТРАНА</th><th>ДЕЙСТВИЯ</th></tr></thead><tbody>{users.map(user => <tr key={user.id}><td><div className="person"><img src={user.image} alt=""/><div><b>{user.firstName} {user.lastName}</b><small>@{user.username}</small></div></div></td><td>{user.email}</td><td>{user.age}</td><td>{user.address?.country || "—"}</td><td><div className="actions"><Link className="view" to={`/users/${user.id}`}>Открыть</Link><button className="edit" onClick={() => startEdit(user)}>Изм.</button><button className="delete" disabled={deleteMutation.isPending} onClick={() => { if (confirm("Удалить пользователя?")) deleteMutation.mutate(user.id); }}>Удалить</button></div></td></tr>)}</tbody></table></div>}
    <div className="pagination"><span>Страница {page + 1} из {Math.max(totalPages, 1)}</span><div><button className="secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>← Назад</button><button className="secondary" disabled={!data || (page + 1) * 10 >= data.total} onClick={() => setPage(p => p + 1)}>Вперёд →</button></div></div>
    {deleteMutation.isError && <p className="error">Не удалось удалить пользователя.</p>}
    <p className="hint">Примечание: DummyJSON демонстрирует POST, PUT и DELETE, но не сохраняет изменения на сервере. Изменения отображаются в кеше приложения.</p>
  </section>;
}
