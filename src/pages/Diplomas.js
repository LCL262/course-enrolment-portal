import { Link } from "react-router-dom";
import { diplomas } from "../data/diplomas";

export default function Diplomas() {
  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <h1>Diplomas</h1>

      {diplomas.map((diploma) => (
        <Link
          key={diploma.id}
          to={`/diplomas/${diploma.id}`}
          style={{
            display: "block",
            padding: "20px",
            marginBottom: "20px",
            textAlign: "center",
            backgroundColor: "#003366",
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
            fontWeight: "600",
            borderRadius: "8px"
          }}
        >
          {diploma.name}
        </Link>
      ))}
    </div>
  );
}
