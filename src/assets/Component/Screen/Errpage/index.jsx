import { Link } from "react-router-dom";
export function Notfound() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "80px", color: "green" }}>404</h1>
      <h2>Oops! Page Not Found</h2>
      <p>The page you are looking for doesn't exist.</p>
      <Link to="/">
        <button
          style={{
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Go to Home
        </button>
      </Link>
    </div>
  );
}
