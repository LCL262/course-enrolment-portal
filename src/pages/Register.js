import { useState } from "react";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
      }}
    >
      <h1 style={{ textAlign: "center", color: "#003366", marginBottom: "25px" }}>
        Register Interest
      </h1>

      {submitted ? (
        <p
          style={{
            textAlign: "center",
            color: "green",
            fontWeight: "500",
            fontSize: "18px"
          }}
        >
          Thank you, {formData.name}! Your interest in {formData.course} has been recorded.
        </p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ marginBottom: "5px", fontWeight: "500" }}>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "16px"
            }}
          />

          <label style={{ marginBottom: "5px", fontWeight: "500" }}>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "16px"
            }}
          />

          <label style={{ marginBottom: "5px", fontWeight: "500" }}>Course:</label>
          <input
            type="text"
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              marginBottom: "20px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "16px"
            }}
          />

          <button
            type="submit"
            style={{
              padding: "12px",
              backgroundColor: "#003366",
              color: "white",
              fontWeight: "600",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "background-color 0.3s"
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#0055a5")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#003366")}
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
}
