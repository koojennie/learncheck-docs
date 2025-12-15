import React from "react";
import { apiSections } from "../data/endpoints";
import { Sun, Moon } from "lucide-react";

const Sidebar = ({ dark, toggleDark, open, toggleOpen }) => {
  return (
    <>
      {/* Overlay — tidak menutup header/hamburger */}
      {open && (
        <div
          onClick={() => toggleOpen(false)}
          className="
            fixed inset-x-0 top-16 bottom-0
            bg-black/40 backdrop-blur-sm
            z-30 lg:hidden
          "
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 
          w-64 h-full
          p-6 overflow-y-auto
          bg-white dark:bg-background
          shadow dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)]
          z-40
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <h2 className="text-xl font-bold mb-4 dark:text-white">API Docs</h2>

        {/* Base URL */}
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
          Base URL:
        </p>
        <code className="text-xs bg-gray-200 dark:bg-[#333] dark:text-[#fafafa] px-2 py-1 rounded block mb-6">
          {import.meta.env.VITE_BASE_URL}
        </code>

        {apiSections.map((sec, idx) => (
          <div key={idx} className="mb-6">
            <p className="uppercase text-xs text-gray-500 dark:text-gray-400 mb-1">
              {sec.title}
            </p>

            {sec.endpoints.map((ep, i) => (
              <a
                key={i}
                href={`#${ep.url.replace(/\//g, "-")}`}
                className="block py-1 text-sm dark:text-gray-200 hover:text-blue-500"
                onClick={() => toggleOpen(false)}
              >
                {ep.method} {ep.url}
              </a>
            ))}
          </div>
        ))}

        <button
          onClick={toggleDark}
          className="
            mt-4 w-full flex items-center justify-center gap-2
            px-4 py-2 rounded
            bg-primary hover:bg-fillbg text-white
            dark:bg-primbutton dark:hover:bg-primbuttonhov
          "
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
