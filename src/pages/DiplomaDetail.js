import { useParams, Link } from "react-router-dom";
import { diplomas } from "../data/diplomas";

export default function DiplomaDetail() {
  const { diplomaId } = useParams();
  const diploma = diplomas.find((d) => d.id === diplomaId);

  if (!diploma) {
    return <p style={{ padding: "40px" }}>Diploma not found.</p>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <h1>{diploma.name}</h1>

      {diploma.modules.map((module) => (
        <Link
          key={module.id}
          to={`/diplomas/${diploma.id}/${module.id}`}
          style={{
            display: "block",
            padding: "15px",
            marginBottom: "10px",
            textDecoration: "none",
            color: "#003366",
            fontWeight: "500",
            border: "1px solid #ddd",
            borderRadius: "6px"
          }}
        >
          {module.code} | {module.title}
        </Link>
      ))}
    </div>
  );
}
