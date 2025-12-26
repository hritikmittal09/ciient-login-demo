import { useState } from "react";

import { Register } from "./resigter";

import LoginForm from "./Login";

const AuthTabs = () => {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="w-full max-w-md">
      {/* Tabs Header */}
      <div className="tabs tabs-boxed justify-center mb-4">
        <button
          className={`tab ${activeTab === "login" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>

        <button
          className={`tab ${activeTab === "register" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("register")}
        >
          Register
        </button>
      </div>

      {/* Tabs Content */}
      {activeTab === "login" && <LoginForm />}
      {activeTab === "register" && <Register />}
    </div>
  );
};

export default AuthTabs;
