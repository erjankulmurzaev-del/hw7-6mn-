import { getMessageError } from "./api/api";
import { useLogout } from "./api/useLogout";
import { useMe } from "./api/useMe";
import { useAuthStore } from "./store/auth";


const Profile = () => {
    const {data: me, isLoading, isError, error} = useMe();
   const handlelogout = useLogout();

    if(isError) return <div>{getMessageError(error)}</div>
     if(isLoading) return <div>загрузка профиль ...</div>
     if(!me) null;
    



  return <aside>
    <img 
    src={me.image}
     width={64}
      height={64}
       alt="me.username" />
       <h3>{me.firstName} {me.lastNmae}</h3>
       <span><strong>почта: </strong>{me.email}</span>
         <span><strong>возраст: </strong>{me.age}</span>
           <span><strong>номер телефона: </strong>{me.phone}</span>
           <button onClick={handlelogout}>EXIT</button>
  </aside>
  
  
}

export default Profile
