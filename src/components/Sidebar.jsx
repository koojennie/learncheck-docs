import React from "react";
import { apiSections } from "../data/endpoints";
import { Sun, Moon } from "lucide-react";

const Sidebar = ({ dark, toggleDark }) => {
  return (
    <>
      <div>
        <aside
          className={`
          fixed top-0 left-0 z-40 h-full w-70 p-6 shadow dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] bg-white dark:bg-background
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
        >
          {" "}
          <h2 className="text-xl font-bold mb-4 dark:text-white">
            🔥 API Docs
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            Base URL:
          </p>
          <code className="text-xs bg-gray-200 dark:bg-[#333] dark:text-[#fafafa] border-white px-2 py-1 rounded block mb-6">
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
                >
                  {ep.method} {ep.url}
                </a>
              ))}
            </div>
          ))}
          <button
            onClick={toggleDark}
            className="mt-4 bg-primary hover:bg-fillbg text-white dark:bg-primbutton dark:hover:bg-primbuttonhov dark:text-[#fafafa] cursor-pointer flex items-center gap-2 px-4 py-2 rounded"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </aside>
      </div>
    </>
  );
};

export default Sidebar;

