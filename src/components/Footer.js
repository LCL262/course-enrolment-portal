export default function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "15px",
        backgroundColor: "#f5f5f5",
        fontSize: "14px",
        marginTop: "50px"
      }}
    >
      ©2024 |{" "}
      <a
        href="https://www.rp.edu.sg"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "#003366",
          textDecoration: "none"
        }}
      >
        Republic Polytechnic
      </a>
    </footer>
  );
}
