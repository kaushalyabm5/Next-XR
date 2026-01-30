import React from "react";
import { Home, Star, Grid, DollarSign, Users } from "lucide-react";
import { navItems } from "../constants";

const iconMap = {
  Home: <Home size={20} />,
  Features: <Star size={20} />,
  Workflows: <Grid size={20} />,
  Pricing: <DollarSign size={20} />,
  Testimonials: <Users size={20} />,
};

const SideNav = ({ visible }) => {
  return (
    <div
      className={`fixed top-1/2 right-4 -translate-y-1/2 z-50 flex flex-col space-y-4
        bg-neutral-900/70 backdrop-blur-md p-3 rounded-lg shadow-lg
        ${visible ? "opacity-100" : "opacity-0"}
        transition-opacity duration-0`}
    >
      {navItems.map((item, index) => (
        <a
          key={index}
          href={item.href}
          className="text-white p-3 rounded-md hover:bg-orange-500/30
            flex items-center justify-center transform hover:scale-110 transition-transform duration-300"
        >
          {iconMap[item.label]}
        </a>
      ))}
    </div>
  );
};

export default SideNav;
