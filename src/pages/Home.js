export default function Home() {
    return (
        <div style={{ textAlign: "center" }}>
            <img
                src="https://react-router-ps.vercel.app/static/media/soi-hero-banner-2024.7455aee66183ba225061.jpg"
                alt="SOI Hero Banner"
                style={{
                    width: "100%",
                    maxHeight: "420px",
                    objectFit: "cover"
                }}
            />

            <div
                style={{
                    maxWidth: "900px",
                    margin: "40px auto",
                    padding: "0 20px"
                }}
            >
                <h1>Home</h1>
                <p style={{ lineHeight: "1.6", fontSize: "16px" }}>
                    If you are excited by the latest technological advances and have a
                    passion for problem-solving, join us at RP School of Infocomm (SOI).
                    We will help you discover your hidden technical skills and nurture
                    your creative digital dreams. We offer six diploma programmes across
                    a wide range of infocomm disciplines.
                </p>
            </div>
        </div>
    );
}
