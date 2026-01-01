import { motion } from "framer-motion";
import { FaCheckCircle, FaRocket, FaRegCalendarCheck } from "react-icons/fa";
import { Link } from "react-router-dom";
import { AuthProvider } from "../../utils/AuthContext";

const Home = () => {
    
  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#fdfdff] text-slate-900 flex items-center overflow-hidden relative">
      {/* Decorative background shapes for a 'Productive' feel */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full z-10">
        {/* LEFT: TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full mb-6 font-bold text-sm"
          >
            <FaRocket /> <span>Boost your daily output</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black text-slate-800 leading-[1.1] mb-8 tracking-tight">
            Manage Your Tasks <br />
            <span className="text-indigo-600">Efficiently.</span>
          </h1>

          <p className="text-slate-500 text-xl max-w-lg mb-10 leading-relaxed">
            One step at a time. Organize, track, and conquer your daily goals
            with the most intuitive task management system.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all cursor-pointer"
              >
                Register Now
              </motion.button>
            </Link>
          </div>

          {/* Quick Stats/Features */}
          <div className="mt-12 flex gap-6">
            <div className="flex items-center gap-2 text-slate-400 font-medium">
              <FaCheckCircle className="text-green-500" /> Smart Reminders
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-medium">
              <FaCheckCircle className="text-green-500" /> Team Sync
            </div>
          </div>
        </motion.div>

        {/* RIGHT: IMAGE & INTERACTIVE CARDS */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <img
              src="https://img.freepik.com/premium-photo/ai-woman-artificial-intelligence-ai-generated-image_120339-3332.jpg"
              alt="Task Intelligence"
              className="rounded-[3rem] w-full h-[500px] object-cover shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          {/* Floating Task Card 1 */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-white p-5 rounded-2xl shadow-xl z-20 border border-slate-100 flex items-center gap-4"
          >
            <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600 text-xl">
              <FaRegCalendarCheck />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">
                Upcoming
              </p>
              <p className="font-bold text-slate-800 italic">
                Project Deadline
              </p>
            </div>
          </motion.div>

          {/* Floating Task Card 2 */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -bottom-6 -left-10 bg-white p-5 rounded-2xl shadow-xl z-20 border border-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <p className="font-bold text-slate-700">All tasks completed!</p>
            </div>
            <div className="mt-2 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, delay: 1.5 }}
                className="h-full bg-green-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;
