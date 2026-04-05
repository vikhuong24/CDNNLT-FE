// // src/App.jsx
// import { useState } from 'react';
// import Navbar from './user/components/Navbar';
// import LoadingOverlay from './user/components/LoadingOverlay';

// import HomeScreen from './user/screens/HomeScreen';
// import LibraryScreen from './user/screens/LibraryScreen';
// import WorkspaceScreen from './user/screens/WorkspaceScreen';
// import AiScreen from './user/screens/AiScreen';
// import AdminScreen from './user/screens/AdminScreen';

// import './user/styles/global.css';
// import './user/styles/components.css';

// export default function App() {
//   const [screen, setScreen] = useState("home");
//   const [loading, setLoading] = useState(false);

//   const showLoadingThen = (targetScreen) => {
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       setScreen(targetScreen);
//     }, 3400);
//   };

//   return (
//     <div className="app">
//       <Navbar screen={screen} setScreen={setScreen} />
//       <LoadingOverlay visible={loading} />

//       {screen === "home" && <HomeScreen setScreen={setScreen} showLoadingThen={showLoadingThen} />}
//       {screen === "library" && <LibraryScreen showLoadingThen={showLoadingThen} />}
//       {screen === "workspace" && <WorkspaceScreen showLoadingThen={showLoadingThen} />}
//       {screen === "ai" && <AiScreen setScreen={setScreen} />}
//       {screen === "admin" && <AdminScreen />}
//     </div>
//   );
// }
import { useState, useCallback } from "react";
import "./user/styles/global.css";

import Nav             from "./user/components/Nav";
import LoadingOverlay  from "./user/components/LoadingOverlay";
import HomeScreen      from "./user/pages/HomeScreen";
import LibraryScreen   from "./user/pages/LibraryScreen";
import WorkspaceScreen from "./user/pages/WorkspaceScreen";
import AIScreen        from "./user/pages/AIScreen";
import AdminScreen     from "./user/pages/AdminScreen";
import ProfileScreen   from "./user/pages/ProfileScreen";
 
const DEFAULT_USER = {
  firstName: "Quang Thảo",
  lastName:  "Trương Như",
  email:     "thaotruong@gmail.com",
  phone:     "0901 234 567",
  birthYear: "2004",
  gender:    "male",
  school:    "THPT Nguyễn Huệ",
  grade:     "12",
  bio:       "",
};
 
export default function App() {
  const [screen,  setScreen]  = useState("home");
  const [loading, setLoading] = useState(false);
  const [user,    setUser]    = useState(DEFAULT_USER);
 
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
 
      {screen === "home"      && <HomeScreen      setScreen={setScreen} showLoadingThen={showLoadingThen} />}
      {screen === "library"   && <LibraryScreen   showLoadingThen={showLoadingThen} />}
      {screen === "workspace" && <WorkspaceScreen showLoadingThen={showLoadingThen} />}
      {screen === "ai"        && <AIScreen        setScreen={setScreen} />}
      {screen === "admin"     && <AdminScreen />}
      {screen === "profile"   && <ProfileScreen   user={user} setUser={setUser} />}
    </div>
  );
}