import React from "react";
import { Menu, Moon, Sun } from "lucide-react";

export default function Header({ dark, toggleDark, open, toggleOpen }) {
  return (
    <header
      className="
        fixed top-0 
        left-0 lg:left-64 right-0
        h-16 flex items-center justify-between 
        px-4 sm:px-6
        shadow bg-white/80 
        dark:bg-background/80 dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)]
        backdrop-blur-md 
        z-10
      "
    >
      {/* Hamburger Button (show only when sidebar is CLOSED) */}
      {!open && (
        <button
          onClick={() => toggleOpen(true)}
          className="
            lg:hidden p-2 rounded-lg
            bg-gray-200 dark:bg-[#2d2d2d]
            text-gray-800 dark:text-gray-200
            z-50
          "
        >
          <Menu size={22} />
        </button>
      )}

      {/* Title */}
      <h1 className="ml-4 text-lg lg:text-xl font-semibold dark:text-white">
        LearnCheck API Documentation
      </h1>

      <div className="flex items-center gap-4">
        {/* Version Badge */}
        <span className="px-3 py-1 text-sm rounded-full bg-primary dark:bg-primbutton text-gray-200">
          v1.0.0
        </span>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDark}
          className="
            p-2 rounded bg-primary hover:bg-fillbg 
            dark:bg-primbutton dark:hover:bg-primbuttonhov 
            cursor-pointer text-gray-200
          "
        >
          {dark ? (
            <Sun size={20} className="text-yellow-300" />
          ) : (
            <Moon size={20} />
          )}
        </button>
      </div>
    </header>
  );
}
