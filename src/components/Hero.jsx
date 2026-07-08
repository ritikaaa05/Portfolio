import myimg from "../assets/images/image1.jpg";

function Hero() {
  return (
    <>
      <section id="home" className="container-fluid py-5 px-5">
        <div className="row align-items-center justify-content-center g-5">
          {/* Left Content */}
          <div className="col-lg-6 text-center text-lg-start">
            <h6 className="text-primary">Hello, I'm</h6>

            <h1 className="display-4 fw-bold">Ritika Singh</h1>
            <div style={{ width: "80px", height: "4px", background: "#38bdf8", borderRadius: "20px", marginBottom: "18px" }}></div>

            <h3 className="text-secondary mb-3">
              Full Stack MERN Developer
            </h3>

            <p className="lead">
              I am a passionate Full Stack MERN Developer who enjoys building
              responsive, user-friendly, and modern web applications using
              MongoDB, Express.js, React.js, and Node.js.
            </p>

            <button className="btn btn-primary me-3">
              Hire Me
            </button>

            <button className="btn btn-outline-dark">
              Download CV
            </button>
          </div>

          {/* Right Image */}
          <div className="col-lg-4 text-center mt-4 mt-lg-0">
            <img
              src={myimg}
              alt="Profile"
              className="img-fluid rounded-circle shadow-lg"
              style={{
                width: "320px",
                height: "320px",
                boxShadow: "0 0 35px rgba(56, 189, 248, 0.35)",
                border: "5px solid #1e293b",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;