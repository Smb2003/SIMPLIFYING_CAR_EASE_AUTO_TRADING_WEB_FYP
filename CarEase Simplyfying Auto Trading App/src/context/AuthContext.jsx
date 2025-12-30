import AxiosInstance from '@/components/config/AxiosInstance';
import axios, { Axios } from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react'

const authContext = createContext();

const AuthContext = ({children}) => {
  const [user, setUser] =useState(null);
  const [allPost,setAllPost] = useState([]);
  const login = (data) =>{
    setUser(data);
  }
  // console.log("User in AuthContext:", user);
  const logOut = async () => {
    try{
      const respone = await AxiosInstance.post("/logOut");
      if(respone?.data?.statusCode == 200){
        setUser(null);
        console.log("Logged out successfully");
        return true;
      }

    }catch(err){  
      console.log(err);
      return false;
    }
  }
  useEffect(() => {
    (async ()=>{
      try {
        const response = await AxiosInstance.get('/getAllPost');
        if(response?.data?.statusCode == 200){
          setAllPost(response?.data?.data);
          return true;
        }
      } catch (error) {
        setAllPost([]);
        return false;
      }

    })();
  },[])
  useEffect(()=>{
    (async ()=>{
      try {
        const response = await AxiosInstance.get("/getCurrentUser");
        if(response?.data?.statusCode == 200){
          setUser(response.data?.data);
        }else{
          setUser(null);
        }
      } catch (error) {
        console.log(error?.response?.data?.message || "Something went wrong");
        setUser(null);
      }
    })();
  },[])
  
  return (
    <authContext.Provider value={{user,login,logOut,allPost}}>
      {children}
    </authContext.Provider>
  )
}
export const authData = () => useContext(authContext);
export default AuthContext