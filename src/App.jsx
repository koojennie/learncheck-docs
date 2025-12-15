import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import EndpointCard from "./components/EndpointCard";
import MainLayout from "./layouts/MainLayout";
import { apiSections } from "./data/endpoints";
import useDarkMode from "./hooks/useDarkMode";
import Header from "./components/Header";

export default function App() {
  const [dark, setDark] = useDarkMode();
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <Sidebar dark={dark} toggleDark={() => setDark(!dark)} open={openSidebar} toggleOpen={setOpenSidebar} />
    <Header dark={dark} toggleDark={() => setDark(!dark)} toggleOpen={setOpenSidebar} />

      <MainLayout>
        {apiSections.map((sec, idx) =>
          sec.endpoints.map((ep, i) => <EndpointCard key={i} ep={ep} />)
        )}
      </MainLayout>
    </>
  );
}
