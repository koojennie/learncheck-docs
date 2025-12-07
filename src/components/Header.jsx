import React from "react";
import { Moon, Sun } from "lucide-react";

export default function Header({ dark, toggleDark }) {
  return (
    <header className="
      fixed top-0 left-70 right-0 
      h-16 flex items-center justify-between 
      px-8 shadow bg-white/80 dark:bg-background dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)
      backdrop-blur z-20
    ">
      {/* Title */}
      <h1 className="text-xl font-semibold dark:text-white">
        LearnCheck API Documentation
      </h1>

      <div className="flex items-center gap-4">
        {/* Optional Version Badge */}
        <span className="px-3 py-1 text-sm rounded-full bg-primary dark:bg-primbutton text-gray-200">
          v1.0.0
        </span>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDark}
          className="p-2 rounded bg-primary hover:bg-fillbg dark:bg-primbutton dark:hover:bg-primbuttonhov cursor-pointer text-gray-200"
        >
          {dark ? <Sun size={20} className="text-yellow-300" /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}
