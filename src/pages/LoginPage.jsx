import React, { useState } from 'react';
import useLogin from "../hooks/useLogin.js";
import { Link } from 'react-router';
import { Loader } from 'lucide-react';

const LoginPage = () => {
    const { mutate: login,error,isPending} = useLogin();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    function handleLogin(e) {
        e.preventDefault();
        const data = {
            email: formData.email.trim(),
            password: formData.password.trim(),
        }
        login(data);
        setFormData({
            email: "",
            password: ""
        });
    }
    return (
        <div className='dark:bg-slate-900 min-h-screen flex flex-col lg:flex-row justify-center items-center lg:items-stretch p-4 sm:p-6 md:p-8 gap-3'>
            {/* Leftside Section */}
            <div className='lg:flex-1 flex flex-col'>
                {/* Company */}
                <div className='my-5 flex items-center gap-3'>
                    <img src="./chat.png" alt="" className='size-12' />
                    <h1 className='text-2xl font-bold'>PingMe</h1>
                </div>
                {/* Welcome Message */}
                <div className='my-5'>
                    <h1 className='text-4xl font-bold'>Welcome back</h1>
                    <h3 className='text-gray-300'>Enter your credentials to access your chats.</h3>
                </div>
                {/* Error Messages */}
                {error && (
                    <div className='alert alert-error my-5'>
                        <p>{error.response.data.message}</p>
                    </div>
                )}
                <form
                    className='p-3 flex flex-col gap-10 w-full'
                    onSubmit={handleLogin}
                >
                    {/* Email */}
                    <div className='flex flex-col lg:w-full gap-2'>
                        <label htmlFor="email" className='font-bold'>
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder='jhondoe@gamil.com'
                            className='input input-border w-full'
                            onChange={(e)=>setFormData({...formData,email:e.target.value})}
                            value={formData.email}
                            required
                        />
                    </div>
                    {/* Password */}
                    <div className='flex flex-col lg:w-full gap-2'>
                        <label htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            name='password'
                            id='password'
                            placeholder="••••••••••••••"
                            className='input input-border w-full'
                            onChange={(e)=>setFormData({...formData,password:e.target.value})}
                            value={formData.password}
                            required
                        />
                    </div>
                    {/* Button */}
                    <div>
                        <button className='btn btn-info shadow w-full text-white'>
                            {isPending? <Loader className='animate-spin'/>:"Login"}
                        </button>
                    </div>
                    {/* Signup page navigator box */}
                  <div className="text-center mt-4">
                    <p className="text-sm">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-primary hover:underline">
                        Create one
                      </Link>
                    </p>
                  </div>
                </form>
            </div>
            {/* Rightside Section */}
            <div className='lg:flex-1 hidden lg:flex flex-col items-center justify-center p-8 aspect-square bg-sky-900 rounded-2xl'>
                <img src="./Conversation-rafiki.png" alt="" className='w-ull h-full' />
                <h1 className='font-bold'>One ping can start a thousand conversations</h1>
            </div>
        </div>
    )
}

export default LoginPage