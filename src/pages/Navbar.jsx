import { useState } from "react";
import { Link as ScrollLink } from "react-scroll";

const ResponsiveNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Why Us", id: "whyus" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className="bg-[#16161a] shadow-md fixed w-full top-0 left-0 z-50 border-b border-[#fffffe] rounded-b-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img src="/TRUCKEEZ/logo/logo.png" alt="Logo" className="h-20 w-auto" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-16 mr-5">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.id} // matches section id
              smooth={true}
              duration={600}
              offset={-70} // offset for fixed navbar height
              className="text-[#fffffe] text-2xl hover:text-[orange] font-bold transition-colors cursor-pointer"
            >
              {link.name}
            </ScrollLink>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1 focus:outline-none"
          onClick={toggleMenu}
        >
          <span className="w-6 h-0.5 bg-[#fffffe]"></span>
          <span className="w-6 h-0.5 bg-[#fffffe]"></span>
          <span className="w-6 h-0.5 bg-[#fffffe]"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#16161a] flex flex-col px-4 py-3 gap-5 mt-5 text-2xl">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.id}
              smooth={true}
              duration={600}
              offset={-70}
              onClick={() => setIsOpen(false)}
              className="text-[#fffffe] font-medium transition-colors justify-center cursor-pointer"
            >
              {link.name}
            </ScrollLink>
          ))}

          {/* Social Media Icons */}
          <div className="flex gap-5 mt-4 justify-center">
            <a href="#" className="text-[#fffffe] text-xl hover:text-blue-400">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="text-[#fffffe] text-xl hover:text-blue-400">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-[#fffffe] text-xl hover:text-blue-400">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="text-[#fffffe] text-xl hover:text-blue-400">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default ResponsiveNavbar;
