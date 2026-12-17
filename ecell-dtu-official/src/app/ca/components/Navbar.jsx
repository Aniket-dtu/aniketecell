import { useState } from "react";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("Home");

  return (
    <nav className="w-full flex py-4 justify-center sm:justify-end items-center border-b border-[#BFE8F2]/10 mb-4">
      <ul className="list-none flex flex-wrap justify-center sm:justify-end items-center gap-6">
        {navLinks.map((nav) => (
          <li
            key={nav.id}
            className={`font-space font-semibold cursor-pointer text-sm uppercase tracking-wider transition-colors ${
              active === nav.title ? "text-[#F4BD43]" : "text-[#DCE5EC]/75 hover:text-[#F4F8FB]"
            }`}
            onClick={() => setActive(nav.title)}
          >
            <a href={`#${nav.id}`}>{nav.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
