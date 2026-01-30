import {api} from '../api';
export default function Login(){
 const login=async()=>{
  const res=await api.post('/auth/login',{email:'student@test.com',password:'123'});
  localStorage.setItem('token',res.data.token);
 }
 return <button onClick={login}>Login</button>
}
