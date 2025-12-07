import React from "react";
import Sidebar from "./components/Sidebar";
import EndpointCard from "./components/EndpointCard";
import MainLayout from "./layouts/MainLayout";
import { apiSections } from "./data/endpoints";
import useDarkMode from "./hooks/useDarkMode";
import Header from "./components/Header";

export default function App() {
  const [dark, setDark] = useDarkMode();

  return (
    <>
      <Sidebar dark={dark} toggleDark={() => setDark(!dark)} />
      <Header dark={dark} toggleDark={() => setDark(!dark)} />

      <MainLayout>
        {apiSections.map((sec, idx) =>
          sec.endpoints.map((ep, i) => <EndpointCard key={i} ep={ep} />)
        )}
      </MainLayout>
    </>
  );
}
