import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AuthContext } from "../../utils/AuthContext";

const Header = () => {
  const [hoveredTab, setHoveredTab] = useState(null);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Register", href: "/register" },
  ];
  const {isLoggedIn}=useContext(AuthContext)
  const checkingdata=isLoggedIn
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-[#050505] border-b border-white/10 p-4 px-8 flex items-center justify-between sticky top-0 z-50 backdrop-blur-md"
    >
      {/* LEFT: LOGO SECTION */}
      <div className="flex items-center gap-4 group cursor-pointer">
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Logo Glow Effect */}
          <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 group-hover:opacity-50 transition-opacity" />
          <img
            src="https://img.freepik.com/premium-photo/abstract-digital-human-face-artificial-intelligence-concept-big-data-cyber-security_97886-25342.jpg"
            alt="Logo"
            className="h-12 w-12 rounded-lg object-cover relative z-10 border border-white/20"
          />
        </motion.div>
        <h1 className="text-xl font-black tracking-tighter text-white uppercase">
          PrimeTrade<span className="text-blue-500">.Ai</span>
        </h1>
      </div>

      {/* CENTER: NAVIGATION */}
      <nav className="hidden md:flex items-center gap-2">
        {navLinks.map((link) => (
          <motion.a
            key={link.name}
            href={link.href}
            onMouseEnter={() => setHoveredTab(link.name)}
            onMouseLeave={() => setHoveredTab(null)}
            className="relative px-4 py-2 text-sm font-medium text-gray-400 transition-colors hover:text-white"
          >
            {link.name}
            {/* Animated Hover Background */}
            {hoveredTab === link.name && (
              <motion.div
                layoutId="nav-hover"
                className="absolute inset-0 bg-white/5 rounded-lg -z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
          </motion.a>
        ))}
      </nav>

      {/* RIGHT: ACTION BUTTON */}
      <div>
        {checkingdata === true ? (
          <Link to="/signin">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#3b82f6" }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer bg-white text-black px-6 py-2 rounded-full font-bold text-sm transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:text-white"
            >
              Logout
            </motion.button>
          </Link>
        ) : (
          <Link to="/signin">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#3b82f6" }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer bg-white text-black px-6 py-2 rounded-full font-bold text-sm transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:text-white"
            >
              SignIn
            </motion.button>
          </Link>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
