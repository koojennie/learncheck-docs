import React from "react";

export default function MainLayout({ children }) {
  return (
    <div className="flex">
      <div className="w-70" /> {/* Sidebar space */}
      <main className="flex-1 p-10 pt-24 dark:text-gray-200 dark:bg-[#18181b]">{children}</main>
    </div>
  );
}
