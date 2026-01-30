import {useEffect,useState} from 'react';
import {api} from '../../api';
export default function Test(){
 const [q,setQ]=useState([]);
 useEffect(()=>{api.get('/student/start-test').then(r=>setQ(r.data));},[]);
 return <pre>{JSON.stringify(q,null,2)}</pre>
}
