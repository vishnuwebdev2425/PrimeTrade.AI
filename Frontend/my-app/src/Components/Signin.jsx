import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
import { AuthContext } from "../../utils/AuthContext";
import { useContext } from "react";
const SignIn=()=>{
    const [data,setdata]=useState({
        number:"",
        password:""
    })
    const changenumber=(e)=>{
        setdata((prev)=>{
            return{
                ...prev,
                number:e.target.value
            }
        })

    }
    const changepassword=(e)=>{
        setdata((prev)=>{
            return{
                ...prev,
                password:e.target.value
            }
        })
    }
    const navigate = useNavigate();
    const { setIsLoggedIn } = useContext(AuthContext);
    const finalnavigationfunction=async(Token)=>{
      const setCookies=Cookies.set("jwttoken",Token,{expires:1})
      setIsLoggedIn(true);
      navigate("/dashboard",{new:true})
    }
    const API = import.meta.env.VITE_API_URL;
    const finalfunction=async(e)=>{
        e.preventDefault()
        const APIURL=`${API}/signin`
        const options={
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(data)
        }

        const API_result=await fetch(APIURL,options)
        const response=await API_result.json()
        const Token=response.jwtToken;
        if(API_result.ok===true){
          finalnavigationfunction(Token)
        }else{
          alert("User Crendentials Mismatch")
        }
        
        

    }
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-indigo-600 z-0 rounded-b-[4rem]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden grid md:grid-cols-2 z-10"
        >
          <div className="hidden md:flex bg-indigo-50 items-center justify-center p-12">
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="https://image.freepik.com/free-vector/access-control-system-abstract-concept_335657-3180.jpg"
                className="w-full h-auto mix-blend-multiply opacity-90"
                alt="Security Illustration"
              />
            </motion.div>
          </div>
          <div className="p-10 md:p-16 flex flex-col justify-center">
            <div className="mb-10">
              <h1 className="text-4xl font-black text-slate-800 tracking-tight">
                Welcome{" "}
                <span className="text-indigo-600 font-serif font-light italic">
                  Back.
                </span>
              </h1>
              <p className="text-slate-400 mt-2 font-medium">
                Log in to manage your tasks.
              </p>
            </div>

            <form onSubmit={finalfunction} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">
                  Registered Number
                </label>
                <input
                  type="number"
                  id="number"
                  placeholder="Enter your mobile number"
                  value={data.number}
                  onChange={changenumber}
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={data.password}
                  onChange={changepassword}
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
                />
                <div className="flex justify-end mt-3">
                  <Link to="/resetpassword">
                    <button
                      type="button"
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </Link>
                </div>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-slate-200 hover:bg-indigo-600 transition-all cursor-pointer"
              >
                Sign In
              </motion.button>
            </form>

            <p className="text-center text-slate-400 text-sm mt-8">
              Don't have an account?{" "}
              <Link to="/register">
                <span className="text-indigo-600 font-bold cursor-pointer hover:underline">
                  Register Now
                </span>
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    );
}

export default SignIn