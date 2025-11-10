export default function Footer() {
  return (
    <footer style={{
      background: "#111",
      color: "white",
      padding: "20px",
      textAlign: "center",
      marginTop: "50px"
    }}>
      <p>© {new Date().getFullYear()} My Next.js Site — Built with ❤️</p>
    </footer>
  );
}
