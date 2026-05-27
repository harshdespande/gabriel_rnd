import React, { useState } from "react";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import NewForm from "./pages/NewForm";
import MyRequests from "./pages/MyRequests";

function App() {
  const [role, setRole] = useState(null);
  const [activePage, setActivePage] = useState("newform");

  if (role === null) {
    return <Login onLogin={setRole} />;
  }

  const renderPage = () => {
    if (activePage === "newform") return <NewForm />;
    if (activePage === "myrequests") return <MyRequests />;
    return <NewForm />;
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage} role={role}>
      {renderPage()}
    </Layout>
  );
}

export default App;