import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaTrashAlt,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";

const TaskCard = ({ data, onComplete, onDelete }) => {
  const { description, title, status, createdAt } = data;

  const displayDate = createdAt
    ? new Date(createdAt).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "No Date Provided";

  const isPending = status === "pending";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)" }}
      className="relative overflow-hidden bg-white border border-slate-100 p-6 rounded-[2rem] shadow-sm flex flex-col h-full group"
    >

      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
            {title}
          </h1>
          <span
            className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
              isPending
                ? "bg-amber-100 text-amber-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {status}
          </span>
        </div>
        <div
          className={`p-2 rounded-xl ${
            isPending
              ? "bg-amber-50 text-amber-400"
              : "bg-green-50 text-green-400"
          }`}
        >
          {isPending ? <FaClock size={14} /> : <FaCheckCircle size={14} />}
        </div>
      </div>

      <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
        {description}
      </p>

      <div className="bg-slate-50 -mx-6 px-6 py-3 border-y border-slate-100 flex items-center justify-between text-slate-400">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
          <FaCalendarAlt className="text-indigo-400" />
          <span>{displayDate}</span>
        </div>
        <div className="w-2 h-2 rounded-full bg-slate-200" />
      </div>

      <div className="mt-5">
        {isPending ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onComplete}
            className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer"
          >
            <FaCheckCircle /> Mark Completed
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDelete}
            className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-red-500 rounded-xl font-bold hover:bg-red-500 hover:text-white transition-all cursor-pointer"
          >
            <FaTrashAlt /> Delete Task
          </motion.button>
        )}
      </div>

      {!isPending && (
        <div className="absolute -top-6 -right-6 w-12 h-12 bg-green-500 rotate-45 opacity-10" />
      )}
    </motion.div>
  );
};

export default TaskCard;
