import React, { useState } from "react";
import TopNav from "./components/TopNav";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import AddTransaction from "./components/AddTransaction";
import Transactions from "./components/Transactions";
import Reports from "./components/Reports";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  const [page, setPage] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <TopNav page={page} setPage={setPage} />
      {page === "Dashboard" && <Dashboard goAdd={() => setPage("AddTransaction")} />}
      {page === "AddTransaction" && <AddTransaction goBack={() => setPage("Transactions")} />}
      {page === "Transactions" && <Transactions goAdd={() => setPage("AddTransaction")} />}
      {page === "Reports" && <Reports />}
      {page === "About" && <About />}
      {page === "Contact" && <Contact />}
      <Footer />
    </div>
  );
}
