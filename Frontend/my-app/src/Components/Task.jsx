import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import TaskCard from "./TaskCard";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaCheckCircle,
  FaClock,
  FaListUl,
  FaSignOutAlt,
  FaRocket,
} from "react-icons/fa";

const Task = () => {
  const [task, settask] = useState([]);
  const [addtaskcard, setaddtaskcard] = useState(true);
  const [taskdetails, settaskdetails] = useState({
    title: "",
    description: "",
  });

  const API = import.meta.env.VITE_API_URL;
  const cookie_data = Cookies.get("jwttoken");
  useEffect(() => {
    getalltask();
  }, []);

  const getalltask = async () => {
    const url = `${API}/getalltask`;
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cookie_data}`,
      },
    };
    const response = await fetch(url, options);
    const data = await response.json();
    settask(data);
  };
  const handleCompleteTask = async (id) => {
    const url = `${API}/updatetask/${id}`; 
    const options = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cookie_data}`,
      },
      body: JSON.stringify({ status: "completed" }),
    };
    const response = await fetch(url, options);
    if (response.ok) {
      getalltask(); 
    }
  };

  const handleDeleteTask = async (id) => {
    const url = `${API}/deletetask/${id}`; 
    const options = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${cookie_data}`,
      },
    };
    const response = await fetch(url, options);
    if (response.ok) {
      getalltask();
    }
  };
  const getcompletedtask = async () => {
    const url = `${API}/getCompletedtask`;
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cookie_data}`,
      },
    };
    const response = await fetch(url, options);
    const data = await response.json();
    settask(data);
  };

  const getpendingtask = async () => {
    const url = `${API}/getpendingtask`;
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cookie_data}`,
      },
    };
    const response = await fetch(url, options);
    const data = await response.json();
    settask(data);
  };

  const addingtask = () => setaddtaskcard(false);

  const changetasktitle = (e) => {
    settaskdetails((prev) => ({ ...prev, title: e.target.value }));
  };

  const changedesc = (e) => {
    settaskdetails((prev) => ({ ...prev, description: e.target.value }));
  };

  const finalfuntion = async (e) => {
    e.preventDefault();
    const request_ur1 = `${API}/addtask`;
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cookie_data}`,
      },
      body: JSON.stringify(taskdetails),
    };
    const requesting_server = await fetch(request_ur1, options);
    if (requesting_server.ok === true) {
      setaddtaskcard(true);
      settaskdetails({ title: "", description: "" }); // Reset form
      getalltask(); // Refresh list
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HERO SECTION */}
        <div className="relative overflow-hidden bg-white p-8 md:p-14 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="z-10 text-center md:text-left md:w-1/2"
          >
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              <FaRocket /> Productivity Hub
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-[1.1] mb-8">
              Don’t wait. The time will never be just right.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Start now.
              </span>
            </h1>

            <AnimatePresence mode="wait">
              {addtaskcard ? (
                <motion.button
                  key="add-btn"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={addingtask}
                  className="flex items-center gap-3 bg-slate-900 cursor-pointer text-white px-10 py-5 rounded-[2rem] font-bold shadow-2xl shadow-indigo-100 hover:bg-indigo-600 transition-all"
                >
                  <FaPlus /> Create New Task
                </motion.button>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 w-full"
                >
                  <form onSubmit={finalfuntion} className="space-y-4">
                    <input
                      type="text"
                      required
                      value={taskdetails.title}
                      onChange={changetasktitle}
                      placeholder="Task Title..."
                      className="w-full p-4 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 outline-none transition-all font-medium"
                    />
                    <textarea
                      required
                      value={taskdetails.description}
                      onChange={changedesc}
                      placeholder="Task Description..."
                      className="w-full p-4 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 outline-none transition-all font-medium min-h-[100px]"
                    />
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all"
                      >
                        Confirm Task
                      </button>
                      <button
                        type="button"
                        onClick={() => setaddtaskcard(true)}
                        className="px-6 py-4 bg-slate-200 text-slate-600 rounded-2xl font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex md:w-1/2 justify-end"
          >
            <img
              src="https://res.cloudinary.com/djcslopvv/image/upload/v1767201209/achieve-removebg-preview_dh5stm.png"
              className="h-80 lg:h-96 object-contain drop-shadow-2xl"
              alt="Achieve"
            />
          </motion.div>
        </div>

        {/* CONTROLS BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex bg-white p-1.5 rounded-3xl border border-slate-100 shadow-sm w-full md:w-auto">
            <FilterBtn
              icon={<FaClock />}
              label="Pending"
              onClick={getpendingtask}
              color="text-amber-500 hover:bg-amber-50"
            />
            <FilterBtn
              icon={<FaCheckCircle />}
              label="Completed"
              onClick={getcompletedtask}
              color="text-emerald-500 hover:bg-emerald-50"
            />
            <FilterBtn
              icon={<FaListUl />}
              label="All Tasks"
              onClick={getalltask}
              color="text-indigo-600 hover:bg-indigo-50"
            />
          </div>

          <div className="text-slate-400 font-bold text-sm tracking-widest flex items-center gap-3">
            <div className="h-px w-8 bg-slate-200" />
            {task.length} TOTAL RECORDS
          </div>
        </div>

        {/* TASK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {task.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100"
              >
                <div className="text-5xl mb-4 opacity-50">✨</div>
                <h2 className="text-2xl font-black text-slate-800">
                  Everything is clear!
                </h2>
                <p className="text-slate-400 mt-2">
                  No tasks found in this section.
                </p>
              </motion.div>
            ) : (
              task.map((each, index) => (
                <motion.div
                  key={each._id || index}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <TaskCard
                    data={each}
                    onComplete={() => handleCompleteTask(each._id)}
                    onDelete={() => handleDeleteTask(each._id)}
                  />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// Filter Button Component
const FilterBtn = ({ icon, label, onClick, color }) => (
  <button
    onClick={onClick}
    className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-[1.25rem] font-bold text-sm transition-all cursor-pointer ${color}`}
  >
    {icon} {label}
  </button>
);

export default Task;
