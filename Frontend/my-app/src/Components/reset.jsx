import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Reset = () => {

  const [data, setdata] = useState({
    Number: "",
    Email: "",
    Password: "",
  });

  const changenumber = (e) => {
    setdata((prev) => ({ ...prev, Number: e.target.value }));
  };

  const changeemail = (e) => {
    setdata((prev) => ({ ...prev, Email: e.target.value }));
  };

  const changepassword = (e) => {
    setdata((prev) => ({ ...prev, Password: e.target.value }));
  };

  const finalfunction = (e) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center p-4 md:p-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 overflow-hidden grid md:grid-cols-2"
      >
        <div className="hidden md:flex bg-gradient-to-br from-indigo-600 to-violet-700 items-center justify-center p-12 relative overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-[400px] h-[400px] border border-white/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[250px] h-[250px] border border-white/20 rounded-full"
          />

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="z-10 text-center"
          >
            <img
              src="https://res.cloudinary.com/djcslopvv/image/upload/v1765827410/OIP-removebg-preview_qqxwci.png"
              alt="Security"
              className="w-full max-w-[320px] drop-shadow-2xl"
            />
          </motion.div>
        </div>

        <div className="p-10 md:p-16 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">
              Reset <span className="text-indigo-600">Access.</span>
            </h2>
            <p className="text-slate-400 mt-2 font-medium">
              Securely update your password to continue.
            </p>
          </div>

          <form onSubmit={finalfunction} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                Mobile Number
              </label>
              <input
                type="number"
                placeholder="91XXXXXXXX"
                value={data.Number}
                onChange={changenumber}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-300 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={data.Email}
                onChange={changeemail}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-300 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={data.Password}
                onChange={changepassword}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-300 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer mt-4"
            >
              Update Password
            </motion.button>
          </form>
          <Link to="/signin">
            <button className="mt-8 text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer">
              Return to Login
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Reset;
