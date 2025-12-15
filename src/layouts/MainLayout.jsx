import React from "react";

export default function MainLayout({ children }) {
  return (
    <div>
      {/* HEADER SPACER */}
      <div className="h-16" />

      <div className="flex">
        {/* Sidebar Spacer (Desktop Only) */}
        <div className="hidden lg:block lg:w-64" />

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-10 dark:text-gray-200 dark:bg-[#18181b]">
          {children}
        </main>
      </div>
    </div>
  );
}
