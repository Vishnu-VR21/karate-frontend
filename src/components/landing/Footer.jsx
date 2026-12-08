import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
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
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-white flex items-center justify-center">
                <img
                  src="/offical_logo.jpeg"
                  alt="Goju Ryu Okinawa Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-bold tracking-wide">GOJU RYU</h2>
                <p className="text-xs tracking-[0.2em] text-gray-400">
                  OKINAWA
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-7">
              Preserving the traditional spirit, discipline and philosophy of Karate.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>
            <div className="w-10 h-0.5 bg-white mb-5" />
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Contact Us</h3>
            <div className="w-10 h-0.5 bg-white mb-5" />
            <div className="space-y-4 text-sm text-gray-400">
              <p>
                <span className="block text-white mb-1">Address</span>
                Goju Ryu Okinawa
              </p>
              <p>
                <span className="block text-white mb-1">Email</span>
                info@gojuryuokinawa.com
              </p>
              <p>
                <span className="block text-white mb-1">Phone</span>
                +91 000000000
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">Follow Us</h3>
            <div className="w-10 h-0.5 bg-white mb-5" />
            <p className="text-gray-400 text-sm leading-6 mb-5">
              Follow us on social media for updates, events and activities.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-gray-300 hover:scale-110
                transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-gray-300 hover:scale-110
                transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-gray-300 hover:scale-110
                transition-all duration-300"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Goju Ryu Okinawa. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
