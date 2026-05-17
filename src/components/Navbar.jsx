import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
const [open, setOpen] = useState(false);

const linkClass = ({ isActive }) =>
    isActive ? "text-yellow-400 font-bold" : "text-white hover:text-yellow-300";

return (
    <nav className="bg-blue-800 text-white fixed w-full top-0 z-50 shadow-lg">
    <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
            Devnova Technologies
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
            <NavLink to="/" className={linkClass}>
            Home
            </NavLink>

            <NavLink to="/about" className={linkClass}>
            About
            </NavLink>

            <NavLink to="/users" className={linkClass}>
            Users
            </NavLink>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden text-2xl cursor-pointer">
            <button onClick={() => setOpen(!open)}>
            {open ? <FaTimes /> : <FaBars />}
            </button>
        </div>
    </div>

      {/* Mobile Menu */}
        {open && (
        <div className="md:hidden bg-black px-4 pb-4 flex flex-col gap-4">

            <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
            Home
            </NavLink>

            <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>
            About
            </NavLink>

            <NavLink to="/users" className={linkClass} onClick={() => setOpen(false)}>
            Users
            </NavLink>

        </div>
        )}
    </nav>
);
};

export default Navbar;