import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiMail,
  FiUser,
  FiFileText,
  FiImage,
  FiUsers,
  FiBookOpen,
  FiChevronDown,
  FiHome,
} from "react-icons/fi";

export default function AdminSidebar() {
  const [openSection, setOpenSection] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const linkClass = ({ isActive }) =>
    `group flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-[#a92129] text-[#f4f0e7]"
        : "text-black hover:bg-[#181715]/[0.06] hover:text-[#a92129]"
    }`;

  const subLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-300 ${
      isActive
        ? "border-l-2 border-[#a92129] bg-[#a92129]/[0.08] text-[#a92129]"
        : "text-black hover:bg-[#181715]/[0.04] hover:text-[#a92129]"
    }`;

  const sectionClass = (section) =>
    `flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold transition-all duration-300 ${
      openSection === section
        ? "text-[#a92129]"
        : "text-black hover:bg-[#181715]/[0.04] hover:text-[#a92129]"
    }`;

  return (
    <aside className="flex h-[calc(100vh-4rem)] w-72 shrink-0 flex-col border-r border-[#181715]/10 bg-[#f4f0e7]">
      <div className="border-b border-[#181715]/10 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#b08a52]/60 bg-[#e9e2d5]">
            <FiUser className="text-xl text-[#a92129]" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a92129]">
              Administrator
            </p>
            <h3 className="mt-1 truncate font-serif text-lg text-[#181715]">
              {user?.username || "Admin"}
            </h3>
          </div>
        </div>
      </div>

      <div className="border-b border-[#181715]/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#b08a52]/60" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-black">
            Admin Panel
          </span>
          <span className="h-px flex-1 bg-[#b08a52]/30" />
        </div>
      </div>

      <nav className="admin-scroll flex-1 space-y-1 overflow-y-auto px-4 py-5">
        <NavLink to="/admin_dashboard" className={linkClass}>
          <FiGrid size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/contacts" className={linkClass}>
          <FiMail size={18} />
          <span>Contacts</span>
        </NavLink>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleSection("katas")}
            className={sectionClass("katas")}
          >
            <FiBookOpen size={18} />
            <span>Katas</span>
            <FiChevronDown
              size={17}
              className={`ml-auto transition-transform duration-300 ${
                openSection === "katas" ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`grid overflow-hidden transition-all duration-300 ${
              openSection === "katas"
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden pl-7">
              <NavLink to="/add_kata" className={subLinkClass}>
                <span>Add Kata</span>
              </NavLink>
              <NavLink to="/manage_katas" className={subLinkClass}>
                <span>Manage Katas</span>
              </NavLink>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleSection("gallery")}
            className={sectionClass("gallery")}
          >
            <FiImage size={18} />
            <span>Gallery</span>
            <FiChevronDown
              size={17}
              className={`ml-auto transition-transform duration-300 ${
                openSection === "gallery" ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`grid overflow-hidden transition-all duration-300 ${
              openSection === "gallery"
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden pl-7">
              <NavLink to="/add_gallery" className={subLinkClass}>
                <span>Add Gallery</span>
              </NavLink>
              <NavLink to="/manage_gallery" className={subLinkClass}>
                <span>Manage Gallery</span>
              </NavLink>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleSection("members")}
            className={sectionClass("members")}
          >
            <FiUsers size={18} />
            <span>Associate Members</span>
            <FiChevronDown
              size={17}
              className={`ml-auto transition-transform duration-300 ${
                openSection === "members" ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`grid overflow-hidden transition-all duration-300 ${
              openSection === "members"
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden pl-7">
              <NavLink to="/add_member" className={subLinkClass}>
                <span>Add Member</span>
              </NavLink>
              <NavLink to="/manage_members" className={subLinkClass}>
                <span>Manage Members</span>
              </NavLink>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleSection("content")}
            className={sectionClass("content")}
          >
            <FiFileText size={18} />
            <span>Content</span>
            <FiChevronDown
              size={17}
              className={`ml-auto transition-transform duration-300 ${
                openSection === "content" ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`grid overflow-hidden transition-all duration-300 ${
              openSection === "content"
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden pl-7">
              <NavLink to="/add_content" className={subLinkClass}>
                <span>Add Content</span>
              </NavLink>
              <NavLink to="/manage_content" className={subLinkClass}>
                <span>Manage Content</span>
              </NavLink>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => toggleSection("affiliation")}
            className={sectionClass("affiliation")}
          >
            <FiHome size={18} />
            <span>Affiliation</span>
            <FiChevronDown
              size={17}
              className={`ml-auto transition-transform duration-300 ${
                openSection === "affiliation" ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`grid overflow-hidden transition-all duration-300 ${
              openSection === "affiliation"
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden pl-7">
              <NavLink to="/add_affiliation" className={subLinkClass}>
                <span>Add Affiliation</span>
              </NavLink>
              <NavLink to="/manage_affiliation" className={subLinkClass}>
                <span>Manage Affiliation</span>
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  );
}