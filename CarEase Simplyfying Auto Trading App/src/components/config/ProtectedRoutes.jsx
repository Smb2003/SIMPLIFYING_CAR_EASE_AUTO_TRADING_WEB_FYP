import { authData } from '@/context/AuthContext';
import React, {useState,useEffect} from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import AxiosInstance from './AxiosInstance';

const ProtectedRoutes = () => {
  const [auth,setAuth] = useState(null);
  const {login} = authData();
  useEffect(()=>{
    (async()=>{
      try{
        const response = await AxiosInstance.get("/getCurrentUser");
        if(response?.data?.statusCode === 200){
            login(response?.data?.data);
            setAuth(true);
        }
      }catch(err){  
        console.log(err);
        login(null);
        setAuth(false);
      }
    })()
  },[])
  if (auth === null) return <div className='h-screen'><span className="loader"></span></div>;
  return auth ? <Outlet/>: <Navigate to="/Login"/>
}

export default ProtectedRoutes