import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./admin/pages/admin.jsx";
import Auth from "./user/pages/auth/auth.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
