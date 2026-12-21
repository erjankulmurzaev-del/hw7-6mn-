import axios from "axios";

export const api = axios.create({ baseURL: "https://dummyjson.com" });

export const getUsers = async ({ queryKey }) => {
  const [, skip, search] = queryKey;
  const url = search ? "/users/search" : "/users";
  const { data } = await api.get(url, { params: { limit: 10, skip, q: search || undefined } });
  return data;
};

export const getUser = async (id) => {
  const { data } = await api.get(`/users/${id}`);
  return data;
};
