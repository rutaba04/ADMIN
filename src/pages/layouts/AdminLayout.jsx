import Sidebar from "../../component/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
   
    <div style={{ display: "flex", width: "100%", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;