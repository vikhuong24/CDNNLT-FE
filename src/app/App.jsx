import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./admin/pages/admin.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
