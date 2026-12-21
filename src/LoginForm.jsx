import { useState } from "react";
import { useLogin } from "./api/useLogin";
import { getMessageError } from "./api/api";

const initialState = {
    username: "",
    password: "",
};

export const LoginForm = () => {
    const [form, setForm] = useState(initialState);
    const { mutateAsync, isPending } = useLogin();

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await mutateAsync(form);
            setForm(initialState);
        } catch (err) {
            getMessageError(err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="username"
                onChange={onChange}
                value={form.username}
                required
                placeholder="Введите username пользователя"
            />
            <input
                type="text"
                name="password"
                onChange={onChange}
                value={form.password}
                required
                placeholder="Введите password пользователя"
            />
            <button type="submit">{isPending ? 'Войти...' : 'Войти'}</button>
        </form>
    );
};