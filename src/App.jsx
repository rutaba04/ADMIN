import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./pages/layouts/AdminLayout";
import User from "./pages/User";
import Product from "./pages/Product";
import Setting from "./pages/Setting";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          {/* Pehle User aane ke liye index par User rakhein */}
          <Route index element={<User />} /> 
          <Route path="users" element={<User />} />
          <Route path="products" element={<Product />} />
          <Route path="settings" element={<Setting />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;