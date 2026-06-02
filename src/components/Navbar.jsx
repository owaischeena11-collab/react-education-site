import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle =
    "px-3 py-2 rounded-md hover:bg-white hover:text-blue-600 transition";

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold tracking-wide">
          EduSite
        </h1>

        <div className="flex gap-2 text-sm md:text-base">
          <NavLink className={linkStyle} to="/">Home</NavLink>
          <NavLink className={linkStyle} to="/courses">Courses</NavLink>
          <NavLink className={linkStyle} to="/teachers">Teachers</NavLink>
          <NavLink className={linkStyle} to="/dashboard">Dashboard</NavLink>
          <NavLink className={linkStyle} to="/contact">Contact</NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;