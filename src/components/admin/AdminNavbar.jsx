import { FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function AdminNavbar({ toggleSidebar, sidebarOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[#181715]/10 bg-[#f4f0e7]">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={toggleSidebar}
            className="relative flex h-10 w-10 items-center justify-center text-black transition-all duration-300 hover:bg-[#181715]/6 hover:text-[#a92129] md:hidden"
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            <span
              className={`absolute transition-all duration-300 ${
                sidebarOpen
                  ? "rotate-90 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            >
              <FiMenu size={22} />
            </span>
            <span
              className={`absolute transition-all duration-300 ${
                sidebarOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-0 opacity-0"
              }`}
            >
              <FiX size={22} />
            </span>
          </button>
          <div
            onClick={() => navigate("/admin_dashboard")}
            className="flex cursor-pointer items-center gap-3 shrink-0"
          >
            <div className="h-11 w-11 sm:h-12 sm:w-12 bg-white border border-[#181715]/10 flex items-center justify-center overflow-hidden">
              <img
                src="/offical_logo.jpeg"
                alt="Goju Ryu Okinawa Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <h1 className="text-lg sm:text-xl font-bold tracking-wide text-black">
                GOJU RYU
              </h1>
              <p className="text-[10px] sm:text-xs tracking-[0.2em] text-[#a92129] font-semibold">
                OKINAWA
              </p>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-3 ml-3">
            <span className="h-6 w-px bg-[#b08a52]/40" />
          </div>
        </div>
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-black">
              Administrator
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-black">
              System Management
            </p>
          </div>
          <span className="hidden sm:block h-8 w-px bg-[#181715]/10" />
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 text-sm font-semibold text-[#a92129] border border-[#a92129]/20 transition-all duration-300 hover:bg-[#a92129] hover:text-[#f4f0e7]"
          >
            <FiLogOut size={17} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}