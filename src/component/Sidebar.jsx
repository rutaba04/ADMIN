import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        background: "#1552d5",
        color: "white",
        padding: "20px",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <h2>Admin Panel</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
       
        <Link to="/users" style={{ color: "white", textDecoration: "none" }}>
          Users
        </Link>

       
        <Link to="/products" style={{ color: "white", textDecoration: "none" }}>
          Products
        </Link>

        <Link to="/settings" style={{ color: "white", textDecoration: "none" }}>
          Settings
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;