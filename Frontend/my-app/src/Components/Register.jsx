import React from "react"
import { useState } from "react"
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
 
const Register=()=>{

    const [registerdata,setregisterdata]=useState({
        name:"",
        email:"",
        number:"",
        password:""
    })
    const API = import.meta.env.VITE_API_URL;
    const changeemail=(e)=>{
        setregisterdata((prev)=>{
            return{
                ...prev,
                email:e.target.value
            }
        })

    }
     const formVariants = {
       hidden: { opacity: 0, x: -50 },
       visible: {
         opacity: 1,
         x: 0,
         transition: {
           duration: 0.6,
           staggerChildren: 0.1,
           delayChildren: 0.3,
         },
       },
     };
     const itemVariants = {
       hidden: { opacity: 0, y: 20 },
       visible: { opacity: 1, y: 0 },
     };
    const changenumber = (e) => {
      setregisterdata((prev) => {
        return {
          ...prev,
          number: e.target.value,
        };
      });
    };
    const changepassword=(e)=>{
        setregisterdata((prev)=>{
            return{
                ...prev,
                password:e.target.value
            }
        })
    }
    const changename = (e) => {
      setregisterdata((prev) => {
        return {
          ...prev,
          name: e.target.value,
        };
      });
    };
    const navigate=useNavigate()
    const navigationfunction=()=>{
      alert("Registered Successfully")
      navigate("/signin",{new:true})

    }
    const finalfunction =async (e) => {
      e.preventDefault(); 
      console.log(registerdata)
      
      const requestedurl=`${API}/register`;
      const options={
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(registerdata)
      }

      const response=await fetch(requestedurl,options)
      const data=await response.json()
      if(response.ok===true){
        navigationfunction()
      }else{
        alert("Invalid Crendentials")
      }

      
    };

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] overflow-hidden grid md:grid-cols-2"
        >
          {/* LEFT SIDE: FORM */}
          <div className="p-10 md:p-16">
            <motion.div
              variants={formVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1
                variants={itemVariants}
                className="text-4xl font-black text-slate-800 mb-2"
              >
                Join the Team
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-slate-400 mb-10"
              >
                Start managing your tasks effectively today.
              </motion.p>

              <form onSubmit={finalfunction} className="space-y-6">
                <motion.div variants={itemVariants} className="group">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">
                    Name
                  </label>
                  <input
                    type="name"
                    id="email"
                    value={registerdata.name}
                    onChange={changename}
                    required
                    placeholder="alex"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all outline-none text-slate-700"
                  />
                </motion.div>

                {/* Email Field */}
                <motion.div variants={itemVariants} className="group">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={registerdata.email}
                    onChange={changeemail}
                    required
                    placeholder="alex@example.com"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all outline-none text-slate-700"
                  />
                </motion.div>

                {/* Number Field */}
                <motion.div variants={itemVariants}>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">
                    Mobile Number
                  </label>
                  <input
                    type="number"
                    id="number"
                    value={registerdata.number}
                    onChange={changenumber}
                    required
                    placeholder="+91 00000 00000"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all outline-none text-slate-700 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </motion.div>

                {/* Password Field */}
                <motion.div variants={itemVariants}>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">
                    Secure Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={registerdata.password}
                    onChange={changepassword}
                    required
                    placeholder="••••••••"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all outline-none text-slate-700"
                  />
                </motion.div>

                <motion.button
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, backgroundColor: "#4f46e5" }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-indigo-100 transition-all cursor-pointer mt-4"
                >
                  Create Account
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* RIGHT SIDE: ILLUSTRATION */}
          <div className="hidden md:flex bg-indigo-50 items-center justify-center p-12 relative">
            {/* Animated Background Orbs */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-1/4 right-1/4 w-32 h-32 bg-indigo-300 rounded-full blur-3xl"
            />

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <motion.img
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                src="https://res.cloudinary.com/djcslopvv/image/upload/v1765825972/Business_people_writing_agreement__shaking_hands-removebg-preview_lvterk.png"
                alt="Partnership"
                className="max-w-full h-auto drop-shadow-2xl"
              />

              {/* Floating Trust Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3 whitespace-nowrap">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-sm font-bold text-slate-600">
                  Secure Registration Active
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
}

export default Register