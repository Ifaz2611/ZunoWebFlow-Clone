import React, { useState } from "react";
import Button from "../ui/Button";
import { MenuIcon, X } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="max-w-[750px] w-full mx-auto p-3 lg:p-1.5 !pl-4 border border-gray-200 bg-white/80 rounded-lg flex justify-between items-center relative shadow-md">
      <div className="h-3.5 flex-1">
        <img
          src="https://cdn.prod.website-files.com/675c8e48ca0e0fb5ab421239/67ea1567f801b7bf3d63fad7_zuno-logo-b.svg"
          alt=""
          className="h-full"
        />
      </div>
      <div className="flex-1 hidden lg:block">
        <ul className="flex gap-4 font-mono text-gray-800">
          <li className="cursor-pointer hover:text-gray-500" onClick={() => console.log("Home clicked")}>Home</li>
          <li className="cursor-pointer hover:text-gray-500" onClick={() => console.log("About clicked")}>About</li>
          <li className="cursor-pointer hover:text-gray-500" onClick={() => console.log("Contact clicked")}>Contact</li>
        </ul>
      </div>
      <div className="flex-1 flex justify-end items-center">
        <Button
          className="font-medium px-4 text-gray-800 hidden lg:block"
          onClick={() => console.log("Request demo button clicked in Navbar")}
        >
          Request demo
        </Button>
        <button className="p-2.5 block lg:hidden" onClick={toggleMenu}>
          {isMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-gray-50/80 border border-gray-200 rounded-lg mt-2 lg:hidden">
          <ul className="flex flex-col gap-4 p-4 font-mono text-gray-800">
            <li className="cursor-pointer hover:text-gray-500" onClick={() => console.log("Home clicked")}>Home</li>
            <li className="cursor-pointer hover:text-gray-500" onClick={() => console.log("About clicked")}>About</li>
            <li className="cursor-pointer hover:text-gray-500" onClick={() => console.log("Contact clicked")}>Contact</li>
          </ul>
          <div className="p-4">
            <Button
              className="font-medium px-4 text-gray-800 w-full"
              onClick={() => console.log("Request demo button clicked in Navbar mobile")}
            >
              Request demo
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
