import React, { useState } from 'react'
import useOnboarding from '../hooks/useOnboarding';
import useAuthUser from '../hooks/useAuthUser';
import { Shuffle,Loader} from 'lucide-react';


const OnboardingPage = () => {
    const {authUser} = useAuthUser();
    const [formData,setFormData] = useState({
        fullName:authUser.fullName || '',
        bio:authUser.bio || '',
        profilePic:authUser.profilePic || '',
        age:authUser.age || '',
        location:authUser.location || '',
    });
    const {mutate:onboarding,error,isPending} = useOnboarding();
    function handleOnboarding(e){
        e.preventDefault();
        onboarding(formData);
    }
    function randomAvatar(){
        // Generate random avatar using dicebear API
        const timeStamps = Date.now(); // Generate presnt time and date
        const randomAvatar = `https://api.dicebear.com/9.x/avataaars/svg?seed=${timeStamps}`;
        setFormData({...formData,profilePic:randomAvatar});
    }
  return (
    <div className='h-screen w-screen overflow-hidden p-4 sm:p-6 lg:p-8 bg-slate-900 flex items-center justify-center'>
        {/* Innner Container */}
        <div className='min-h-1/2  sm:min-w-sm flex flex-col items-center justify-start gap-3 p-5'>
            {/* Main Heading Section */}
            <div className='flex flex-col items-center gap-1'>
                <h1 className='text-3xl font-bold'>Onboarding</h1>
                <p className='text-gray-500'>Complete your profile info to continue</p>
            </div>
            {/* Error Message Section */}
            {error && (
                <div className='alert alert-error my-5'>
                    <p>{error.response.data.message}</p>
                </div>
            )}
            {/* ProfilePic Section */}
            <div className='flex flex-col items-center gap-2'>
                <img src={formData.profilePic} alt="ProfilePic"  className='size-29 bg-white rounded-full'/>
                <button className='btn btn-accent' onClick={randomAvatar}><Shuffle size={18}/> Generate Avatar</button>
            </div>
            {/* Form */}
            <form onSubmit={handleOnboarding} className='flex flex-col gap-2 sm:min-w-sm w-full'>
                {/* FullName */}
                <div className='flex flex-col gap-2 my-1'>
                    <label htmlFor="fullName" className='label'>
                        <span className="label-text">Full Name</span>
                    </label>
                    <input 
                        type="text" 
                        name="fullName" 
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e)=>setFormData({...formData,fullName:e.target.value})} 
                        className='input input-border w-full'
                        required
                    />
                </div>
                {/* Bio */}
                <div className='flex flex-col gap-2 my-1'>
                    <label htmlFor="bio" className='label'>
                        <span className="label-text">Bio</span>
                    </label>
                    <textarea 
                        name="bio" 
                        id="bio"
                        placeholder='Bio'
                        className='input input-border w-full p-2'
                        value={formData.bio}
                        onChange={(e)=>setFormData({...formData,bio:e.target.value})}
                        required
                    >
                    </textarea>
                </div>
                {/* Age */}
                <div className='flex flex-col gap-2 my-1'>
                    <label htmlFor="age" className='label'>
                        <span className="label-text">Age</span>
                    </label>
                    <input 
                        type="number" 
                        placeholder='16+'
                        id='age'
                        value={formData.age}
                        onChange={(e)=>setFormData({...formData,age:e.target.value})}
                        className='input input-border w-full'
                        required
                    />
                </div>
                {/* Location */}
                <div className='flex flex-col gap-2 my-1'>
                    <label htmlFor="location" className='label'>
                        <span className="label-text">Location</span>
                    </label>
                    <input 
                        type="text" 
                        name="location" 
                        id="location"
                        placeholder='Hyderbad'
                        value={formData.location}
                        onChange={(e)=>setFormData({...formData,location:e.target.value})} 
                        className='input input-border w-full'
                        required
                    />
                </div>
                {/* Buuton */}
                <div className={`w-full my-2 `}>
                    <button className={`btn btn-primary w-full ${isPending?"btn-disabled":""}`}>
                        {isPending?<Loader className='animate-spin'/>:"Submit"}
                    </button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default OnboardingPage