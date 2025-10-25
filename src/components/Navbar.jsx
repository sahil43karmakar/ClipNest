
import { NavbarData } from "../data/Navbar";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full h-[60px] flex justify-between items-center px-6 bg-gray-900 shadow-md">
      {/* Project Name on Left */}
      <div className="text-white text-2xl font-bold tracking-wide">
        ClipNest
      </div>

      {/* Navigation Links on Right */}
      <div className="flex gap-x-6">
        {NavbarData.map((link, idx) => (
          <NavLink
            key={idx}
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? "text-blue-400 font-semibold text-lg border-b-2 border-blue-400 pb-1"
                : "text-gray-300 hover:text-white font-medium text-lg transition duration-200"
            }
          >
            {link.title}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Navbar;