import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "About Us", path: "/about_us" },
    { name: "Contact Us", path: "/contact_us" },
    { name: "Katas", path: "/katas" },
    { name: "Gallery", path: "/gallery" },
    { name: "Associate Members", path: "/associate_members" },
    { name: "Affiliation", path: "/affiliation" },
  ];

  return (
    <header className="w-full bg-black text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-3 shrink-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="w-12 h-12 bg-white flex items-center justify-center overflow-hidden">
              <img
                src="/offical_logo.jpeg"
                alt="Goju Ryu Okinawa Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <h1 className="text-lg sm:text-xl font-bold tracking-wide">
                GOJU RYU
              </h1>
              <p className="text-xs sm:text-sm tracking-[0.2em] text-gray-300">
                OKINAWA
              </p>
            </div>
          </NavLink>

          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-4 py-3 text-sm font-medium transition-all duration-300
                  ${
                    isActive
                      ? "bg-white text-black"
                      : "text-white hover:bg-white hover:text-black hover:scale-105"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center
                       bg-white text-black hover:scale-105 transition-transform duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-150" : "max-h-0"
        }`}
      >
        <nav className="bg-black border-t border-gray-800 px-4 py-4">
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 text-sm font-medium transition-all duration-300
                  ${
                    isActive
                      ? "bg-white text-black"
                      : "text-white bg-transparent hover:bg-white hover:text-black hover:scale-[1.02]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
