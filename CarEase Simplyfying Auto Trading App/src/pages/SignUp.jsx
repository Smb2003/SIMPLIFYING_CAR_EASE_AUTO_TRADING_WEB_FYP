import AxiosInstance from '@/components/config/AxiosInstance';
import { authData } from '@/context/AuthContext';
import React, { useState } from 'react'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom';
const SignUp = () => {
    const [form,setForm] = useState({});
    const [error,setError] = useState("");
    // const {login} = authData(); 
    const [isPasswordVisible,setIsPasswordVisible] = useState(false);
    const handleChange = (e) => {
        if(e.target.name === "image"){
            setForm({
                ...form,
                image:e.target.files[0]
            })
            return;
        }else{
            setForm({
                ...form,
                [e.target.name]:e.target.value
            })
        }

    }
    const handleSubmitForm = async (e) => {
        e.preventDefault(); 
        // try {
        //     const response = await AxiosInstance.post('/login',{
        //         email,password
        //     },{
        //       withcredentials:true
        //     })
        //     if(response?.data?.statusCode == 200){
        //         console.log("Login Successful");
        //         login(response.data.data);
        //     }
        // } catch (error) {
        //     const message = error?.response?.data?.message || "Something went wrong";
        //     setError(message);
        // }
    }
  return (
    <section className='h-screen flex w-full'>
        <div className='flex  w-full h-full relative '>
            <div className='relative flex-1 hidden md:block'>
                <img src="CarLogin.jpg" alt="" 
                className='h-full w-full  object-cover'/>  
                <div className='absolute top-0 bg-black w-full h-full opacity-20'></div>
            </div>
            <div className=' shadow-lg px-4 py-4 md:w-[50%] sm-w-full w-full h-screen'>
                <div className='flex justify-center'>
                    <img src="CarEase.png" alt="CarEase Logo" className='  md:w-60 md:h-40 w-full h-full md:rounded-full' />
                </div>  
                <h2 className='text-3xl md:text-4xl font-bold md:mb-6 mt-4 mb-3 text-red-800 text-center'>Login</h2>
                <form className='w-full p-3' onSubmit={handleSubmitForm}>
                    <div className='flex gap-2 mb-2'>
                        <div className='mb-2'>
                            <label className='block text-gray-500 text-sm font-bold mb-2' htmlFor='username'>Username</label>
                            <input className='w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600' type="text" required={true} id='username' name='username' placeholder='Enter your username' onChange={handleChange}/>
                        </div>
                            <div className='mb-2'>
                            <label className='block text-gray-500 text-sm font-bold mb-2' htmlFor='username'>FullName</label>
                            <input className='w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600' type="text" required={true} id='fullname' name='fullname' placeholder='Enter your username' onChange={handleChange}/>
                        </div>
                    </div>
                    <div className='mb-2'>
                        <label className='block text-gray-500 text-sm font-bold mb-2' htmlFor='username'>Email</label>
                        <input className='w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600' type="email" required={true} id='email' name='email' placeholder='Enter your email' onChange={handleChange}/>
                    </div>  
                    <div className='mb-6 relative' >
                        <label className='block text-gray-500 text-sm font-bold mb-2' htmlFor='password'>Password</label>
                        <input className='w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600' type={isPasswordVisible?"text":"password"} id='password' placeholder='Enter your password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
                        {
                            isPasswordVisible?
                            <FaEye className='absolute right-2  top-10 cursor-pointer' onClick={()=>{setIsPasswordVisible(false)}}/>
                            :
                            <FaEyeSlash className='absolute right-2 top-10  cursor-pointer' onClick={()=>{setIsPasswordVisible(true)}}/>
                        }
                    </div>  
                    {
                        error && <p className='text-red-600 text-sm mb-4'>{error}</p>
                    }
                    <button className='w-full bg-red-800 text-white py-2 rounded-lg hover:bg-red-900 transition duration-300' type='submit'>Login</button>
                    <input 
                    type="file" 
                    name="image" 
                    id="image"  
                    
                    />
                    <div>
                        <p className='text-sm text-center mt-4'>Don't have an account? <Link to="signUp" className='text-red-800 font-bold'>Sign Up</Link></p>
                    </div>
                </form>
            
            </div>

            <div className='absolute md:hidden -bottom-3 -left-3.5  rotate-10 h-20 w-20 bg-gradient-to-tl from-black to-red-500'></div>
        </div>
    </section>
  )
}

export default SignUp