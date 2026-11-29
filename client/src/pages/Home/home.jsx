import Login from "../../components/login"
import Register from "../../components/register"

const Home = () => {
  return (
    <div className="w-full h-[100vh]">
      <div className="border-2 border-slate-800 bg-slate-800 text-white p-5 font-semibold text-xl">
        <h1>Welcome To Fitness Tracking Managment System </h1>
      </div>

      <div className="w-full bg-cover flex justify-center  bg-[url('https://i.pinimg.com/736x/46/ac/4e/46ac4e8a618e685ad35c5a67656152f3.jpg')]">

<div className="w-full lg:flex gap-40">

<Login/>
<Register/>

    
</div>
      </div>
      
    </div>
  )
}

export default Home
