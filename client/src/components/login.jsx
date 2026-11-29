import React from 'react'

function Login() {
  return (
   
<div className="w-1/3 p-10 mt-20 ml-20 bg-gray-50 opacity-50 rounded-lg h-fit">
<div className="font-sans text-semibold  text-center text-3xl">
  Login
</div>

<input type="text" className="w-full my-10 p-2 bg-olive-200 border-2 rounded-lg " placeholder="Enter Your Email" />

<input type="text" className="w-full mb-10 p-2 bg-olive-200 border-2 rounded-lg " placeholder="Enter Your Password" />
<div className="p-2 w-[50%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center hover:bg-white hover:text-black font-semibold cursor-pointer">Login</div>

</div>

  )
}

export default Login
