function Services() {
  return (
    <section className="container py-5">

      <h1 className="text-center fw-bold">My Services</h1>
      <p className="text-center text-muted mb-5">
        Services that I provide to my clients.
      </p>

      <div className="row g-4">

        {/* Card 1 */}
        <div className="col-md-4">
          <div
            className="shadow text-center p-5"
            style={{ borderRadius: "8px", minHeight: "320px" }}
          >
            <h1 style={{ color: "#0d6efd", fontSize: "50px" }}>{"</>"}</h1>

            <h3 style={{ fontSize: "32px" }}>Web Development</h3>

            <p className="text-muted" style={{ fontSize: "17px" }}>
              Build responsive and modern websites using HTML,
              CSS, Bootstrap and React.
            </p>

            <button className="btn btn-outline-primary w-100">
              Learn More
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div
            className="shadow text-center p-5"
            style={{ borderRadius: "8px", minHeight: "320px" }}
          >
            <h1 style={{ color: "green", fontSize: "50px" }}>🎨</h1>

            <h3 style={{ fontSize: "32px" }}>UI / UX Design</h3>
            <p className="text-muted" style={{ fontSize: "17px" }}>
              Design clean, attractive and user friendly website
              interfaces.
            </p>

            <button className="btn btn-outline-success w-100">
              Learn More
            </button>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div
            className="shadow text-center p-5"
            style={{ borderRadius: "8px", minHeight: "320px" }}
          >
            <h1 style={{ color: "#dc3545", fontSize: "50px" }}>🗄️</h1>

            <h3 style={{ fontSize: "32px" }}>Backend Development</h3>

            <p className="text-muted" style={{ fontSize: "17px" }}>
              Create secure REST APIs using Node.js,
              Express.js and MySQL.
            </p>

            <button className="btn btn-outline-danger w-100">
              Learn More
            </button>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Services;