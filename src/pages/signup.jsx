import React from 'react';
import { Link } from 'react-router-dom';
import './cart.css'


const Signup = () => {
  return (
    <div className='flex justify-center items-center flex-col md:flex-row gap-5 min-h-screen font-normal xl:mt-10 mb-20' >
      
<div className='hidden lg:flex justify-center'>
  <img src='public/assets/Signup.jpeg'  alt='signup' className='w-full' /></div>

<div className='flex mt-[70px] flex-col gap-5 w-full sm:w-[430px] h-[611px] leading-10 p-4 sm:p-8 h-auto my-auto rounded'>
  <h1 className='text-[36px] mt-6'>Create an account</h1>
 <h1>Enter your details below:</h1>

 <form className='flex flex-col gap-4 '>
<input className="p-3 rounded w-full sm:w-[365px] border-b-2 border-gray-400 focus:outline-none focus:border-black py-2"type="email"id="email"name="email" placeholder="Email *"required/>
 <input className="p-3 rounded w-full sm:w-[365px] border-b-2 border-gray-400 focus:outline-none focus:border-black py-2" type="password"id="password"name="password"placeholder="Password *"required/>
 <button className="mt-4 bg-[#DB4444] w-full sm:w-[365px] h-[48px] sm:h-[56px] text-white rounded hover:opacity-75 sm:text-[16px] text-[13px]">Create Account </button>
 <Link to="https://www.google.com"><div className="relative mt-4 bg-white hover:bg-black w-full sm:w-[365px] h-[48px] sm:h-[56px] text-black hover:text-white border-2 border-slate-700 rounded sm:text-[16px] text-[13px] flex items-center justify-center gap-2 transition duration-700"><img src="public/assets/image.png" alt="google" className='w-[30px]' /> Sign up with Google</div></Link>

<h1 className='flex mx-auto justify-center mt-4 gap-1'> Already have an account?  <Link to="/login" className='underline'> Log in</Link></h1>
</form>

 </div>
</div>
  );
};
export default Signup;
