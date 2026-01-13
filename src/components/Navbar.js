import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 24px",
        backgroundColor: "white",
        borderBottom: "1px solid #e0e0e0"
      }}
    >

      <Link to="/">
        <img
          src="https://react-router-ps.vercel.app/static/media/rp-logo.a76b4d6a8e6239425057.png"
          alt="Republic Polytechnic Logo"
          style={{ height: "50px" }}
        />
      </Link>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link style={linkStyle} to="/">Home</Link>
        <Link style={linkStyle} to="/diplomas">Diplomas</Link>
        <Link style={linkStyle} to="/register">Register</Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#003366",
  fontWeight: "500"
};
