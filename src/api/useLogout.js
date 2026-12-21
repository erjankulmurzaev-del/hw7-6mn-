import { useQueryClient } from "@tanstack/react-query"
import { useAuthStore } from "../store/auth"
import { $api } from "./api"



export const useLogout =() => {
const logout = useAuthStore(store => store.logout);
const queryClient = useQueryClient();

const handlelogout = () => {
    logout();
    queryClient.removeQueries({
        queryKey: ['auth', 'me']
    })
}

}