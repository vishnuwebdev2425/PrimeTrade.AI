import { useContext, useEffect, useState } from "react"
import Cookies from "js-cookie"
import { Usercontext } from "../../utils/UserContext"
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaTasks,
  FaUserEdit,
  FaArrowRight,
  FaChartPie,
  FaBolt,
} from "react-icons/fa";

const Dashboard=()=>{
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
      },
    };

    const cardVariants = {
      hidden: { opacity: 0, scale: 0.9, y: 20 },
      visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100, damping: 12 },
      },
    };
    const[userdetails,setUserdetails]=useState({})
     const API = import.meta.env.VITE_API_URL;
     const cookie_data = Cookies.get("jwttoken");
     const { setuserdetails } = useContext(Usercontext);
     const { isuserdetails } = useContext(Usercontext);
     const gettingUserdetails = async () => {
       const API_URL = `${API}/getuserdetails`;
       const options = {
         method: "GET",
         headers: {
           "Content-Type": "application/json",
           Authorization: `Bearer ${cookie_data}`,
         },
       };
       const result = await fetch(API_URL, options);
       const responsedata = await result.json();
       setuserdetails({ Name: responsedata.Name });
       setUserdetails(responsedata);
     };
    useEffect(()=>{
        gettingUserdetails()
    },[])
   
   
    return (
      <div className="min-h-screen bg-[#f0f4f8] p-4 md:p-12 font-sans relative overflow-hidden">
        {/* Animated Background Orbs */}
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-blue-200/40 rounded-full blur-[100px] -z-10"
        />

        {isuserdetails && isuserdetails.Name ? (
          <div className="max-w-6xl mx-auto space-y-12">
            {/* 1. HERO GREETING SECTION */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden bg-[#1e1b4b] rounded-[3rem] p-10 md:p-14 shadow-2xl group"
            >
              <div className="flex flex-col md:flex-row justify-between items-center relative z-10">
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full border border-indigo-400/30 text-sm font-bold"
                  >
                    <FaBolt className="animate-pulse" /> 5 Tasks Due Today
                  </motion.div>

                  <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
                    Welcome, <br />
                    <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                      {isuserdetails.Name}
                    </span>
                  </h1>
                  <p className="text-slate-400 text-lg md:text-xl font-medium max-w-sm leading-relaxed">
                    Ready to turn your goals into completed tasks?
                  </p>
                </div>

                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="mt-10 md:mt-0 relative"
                >
                  {/* Image Glow */}
                  <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
                  <img
                    src="https://res.cloudinary.com/djcslopvv/image/upload/v1767200299/sssss-removebg-preview_gvzdwf.png"
                    className="h-56 md:h-72 object-contain relative z-10 filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.4)]"
                    alt="User"
                  />
                </motion.div>
              </div>

              {/* Background Vector Art */}
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <FaChartPie size={300} className="text-white" />
              </div>
            </motion.div>

            {/* 2. BENTO ACTION CARDS */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-10"
            >
              {/* CARD 1: WORKSPACE */}
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -15 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white flex flex-col items-center group cursor-pointer"
              >
                <div className="relative mb-8">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute inset-0 bg-blue-100 rounded-full blur-2xl group-hover:bg-blue-200 transition-colors"
                  />
                  <img
                    src="https://res.cloudinary.com/djcslopvv/image/upload/v1765825972/Business_people_writing_agreement__shaking_hands-removebg-preview_lvterk.png"
                    className="h-44 object-contain relative z-10 transition-transform duration-500 group-hover:scale-110"
                    alt="Workspace"
                  />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-3">
                  Workspace
                </h3>
                <p className="text-slate-400 mb-8 font-medium">
                  Coordinate, track, and ship projects.
                </p>
                <Link to="/dashboard/task">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="w-full py-4 bg-blue-600 cursor-pointer p-3 text-white rounded-2xl font-black shadow-lg shadow-blue-200 flex items-center justify-center gap-3 group-hover:bg-blue-700 transition-all"
                  >
                    Manage Tasks <FaArrowRight />
                  </motion.button>
                </Link>
              </motion.div>

              {/* CARD 2: PROFILE */}
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -15 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white flex flex-col items-center group cursor-pointer"
              >
                <div className="relative mb-8">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute inset-0 bg-orange-100 rounded-full blur-2xl group-hover:bg-orange-200"
                  />
                  <img
                    src="https://d1nhio0ox7pgb.cloudfront.net/_img/v_collection_png/512x512/shadow/user_refresh.png"
                    className="h-44 object-contain relative z-10 p-6 transition-transform duration-500 group-hover:rotate-12"
                    alt="Profile"
                  />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-3">
                  Settings
                </h3>
                <p className="text-slate-400 mb-8 font-medium">
                  Customize your productive environment.
                </p>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black shadow-lg shadow-slate-300 flex items-center justify-center gap-3 group-hover:bg-indigo-600 transition-all"
                >
                  Update Profile <FaUserEdit />
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        ) : (
          /* 3. ANIMATED ERROR STATE */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-[70vh] text-center"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-28 h-28 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center text-5xl mb-8 shadow-inner"
            >
              ✕
            </motion.div>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">
              Access Restricted
            </h2>
            <p className="text-slate-400 mt-4 text-lg max-w-xs font-medium">
              We couldn't verify your session. Let's get you back in.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-100"
            >
              Reconnect Account
            </motion.button>
          </motion.div>
        )}
      </div>
    );

}

export default Dashboard;