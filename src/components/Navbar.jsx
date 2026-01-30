import logo from "../assets/img/logo1.png";
import { navItems } from "../constants";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);
  const hideTimeoutRef = useRef(null);
  const menuRef = useRef(null);

  // ✅ SHOW / HIDE NAVBAR ON SCROLL WITH AUTO-HIDE, EXCEPT AT TOP OR WHEN MOBILE MENU OPEN
  useEffect(() => {
    const handleScroll = () => {
      if (mobileDrawerOpen) return; // Skip hide/show when menu is open

      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);

      if (window.scrollY > lastScrollY.current) {
        // Scrolling down → hide navbar immediately
        setShowNavbar(false);
      } else {
        // Scrolling up → show navbar
        setShowNavbar(true);

        // Auto-hide after 3 seconds if not at top
        if (window.scrollY > 0) {
          hideTimeoutRef.current = setTimeout(() => {
            setShowNavbar(false);
          }, 3000);
        }
      }

      lastScrollY.current = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, [mobileDrawerOpen]);

  // ✅ CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileDrawerOpen(false);
      }
    };

    if (mobileDrawerOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileDrawerOpen]);

  // ✅ DISABLE BACKGROUND SCROLL WHEN MOBILE MENU IS OPEN
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileDrawerOpen]);

  return (
    <nav
      className={`rounded-2xl fixed left-1/2 -translate-x-1/2 w-[90%] top-5 z-50 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-[calc(100%+20px)]"
      } backdrop-blur-lg border border-neutral-700/80`}
    >
      <div className="container px-4 mx-auto text-sm">
        <div className="flex justify-between items-center py-3">
          {/* LOGO */}
          <div className="flex items-center shrink-0">
            <img className="h-10 w-10 mr-2" src={logo} alt="logo" />
            <span className="text-xl tracking-tight">NextXR</span>
          </div>

          {/* DESKTOP LINKS */}
          <ul className="hidden lg:flex ml-14 space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>

          {/* DESKTOP BUTTONS */}
          <div className="hidden lg:flex space-x-6 items-center">
            <a href="#" className="py-2 px-3 border rounded-md">
              Sign In
            </a>
            <a
              href="#"
              className="py-2 px-3 rounded-md bg-linear-to-r from-orange-500 to-orange-800"
            >
              Create an account
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden">
            <button onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}>
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileDrawerOpen && (
          <div
            ref={menuRef}
            className="rounded-xl mt-3 fixed inset-x-0 top-16 z-40 bg-neutral-900 p-10 flex flex-col items-center lg:hidden"
          >
            <ul className="text-center">
              {navItems.map((item, index) => (
                <li key={index} className="py-4">
                  <a
                    href={item.href}
                    onClick={() => setMobileDrawerOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex space-x-6 mt-6">
              <a href="#" className="py-2 px-3 border rounded-md">
                Sign In
              </a>
              <a
                href="#"
                className="py-2 px-3 rounded-md bg-linear-to-r from-orange-500 to-orange-800"
              >
                Create an account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
