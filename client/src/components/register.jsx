import React from 'react'

function Register() {
  return (
    <div className="w-1/3 p-10 mt-20 ml-20 bg-gray-50 opacity-50 rounded-lg h-[430px] overflow-y-auto">
<div className="font-sans text-center text-3xl">
  Register
</div>
<input type="text" className="w-full my-10 p-2 bg-olive-200 border-2 rounded-lg " placeholder="Enter Your Name" />
<input type="text" className="w-full mb-10 p-2 bg-olive-200 border-2 rounded-lg " placeholder="Enter Your Email" />
<input type="text" className="w-full mb-10 p-2 bg-olive-200 border-2 rounded-lg " placeholder="Enter Your Password" />
<input type="file" className="w-full mb-10 p-2 bg-olive-200 border-2 rounded-lg " />
<img src="https://i.pinimg.com/1200x/23/45/18/2345183213a65b992bc7b80890f482ad.jpg" className="h-[150px] w-[150px] rounded-full mb-10" alt="" />
<div className="p-2 w-[50%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center hover:bg-white hover:text-black font-semibold cursor-pointer">Register</div>
<div className="p-2 w-[50%] border-2 bg-green-800 mx-auto rounded-lg text-white text-center hover:bg-white hover:text-red-400 font-semibold cursor-pointer mt-5">Forget Password</div>

</div>
  )
}

export default Register
