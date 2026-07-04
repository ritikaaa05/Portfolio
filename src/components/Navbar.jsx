// Navbar.jsx

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 60px",
        backgroundColor: "#1e293b",
        color: "#fff",
      }}
    >
      {/* Left Side */}
      <div
        style={{
          fontSize: "28px",
          cursor: "pointer",
          fontWeight: "500",
        }}
      >
        Profile
      </div>

      {/* Right Side */}
      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "30px",
          margin: 0,
          padding: 0,
        }}
      >
        <li><a href="#" style={linkStyle}>Home</a></li>
        <li><a href="#about" style={linkStyle}>About Me</a></li>
        <li><a href="#projects" style={linkStyle}>Projects</a></li>
        <li><a href="#skills" style={linkStyle}>Skills</a></li>
        <li><a href="#contact" style={linkStyle}>Contact</a></li>
      </ul>
    </nav>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "white",
  fontSize: "16px",
  fontWeight: "500",
};

export default Navbar;