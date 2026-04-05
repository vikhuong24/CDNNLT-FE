import { useState, useCallback } from "react";
import "./user/styles/global.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./admin/pages/admin.jsx";
import Auth from "./user/pages/auth/auth.jsx";

import Nav from "./user/components/Nav";
import LoadingOverlay from "./user/components/LoadingOverlay";
import HomeScreen from "./user/pages/HomeScreen";
import LibraryScreen from "./user/pages/LibraryScreen";
import WorkspaceScreen from "./user/pages/WorkspaceScreen";
import AIScreen from "./user/pages/AIScreen";
import AdminScreen from "./user/pages/AdminScreen";
import ProfileScreen from "./user/pages/ProfileScreen";

const DEFAULT_USER = {
  firstName: "Quang Thảo",
  lastName: "Trương Như",
  email: "thaotruong@gmail.com",
  phone: "0901 234 567",
  birthYear: "2004",
  gender: "male",
  school: "THPT Nguyễn Huệ",
  grade: "12",
  bio: "",
};

export default function App() {
  const [screen, setScreen] = useState("home");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(DEFAULT_USER);

  const showLoadingThen = useCallback((dest) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setScreen(dest);
    }, 3500);
  }, []);

  return (
    <div id="suky-root">
      <Nav screen={screen} setScreen={setScreen} user={user} />
      <LoadingOverlay visible={loading} />

      {screen === "home" && (
        <HomeScreen setScreen={setScreen} showLoadingThen={showLoadingThen} />
      )}
      {screen === "library" && (
        <LibraryScreen showLoadingThen={showLoadingThen} />
      )}
      {screen === "workspace" && (
        <WorkspaceScreen showLoadingThen={showLoadingThen} />
      )}
      {screen === "ai" && <AIScreen setScreen={setScreen} />}
      {screen === "admin" && <AdminScreen />}
      {screen === "profile" && <ProfileScreen user={user} setUser={setUser} />}
      {screen === "login" && <Auth setUser={setUser} setScreen={setScreen} />}
      {screen === "admin" && <Admin setScreen={setScreen} />}
    </div>
  );
}
