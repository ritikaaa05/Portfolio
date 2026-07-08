function Services() {
  return (
    <section className="container py-5">

      <h1 className="text-center fw-bold">My Services</h1>
      <p className="text-center text-white mb-5">
        Services that I provide to my clients.
      </p>

      <div className="row g-4">

        {/* Card 1 */}
        <div className="col-md-4">
          <div
           className="card shadow border-0 text-center p-4"
           style={{
            width: "100%",
            height: "380px",
            display: "flex",
            justifyContent: "space-between"
           }}
          >
            <h1 style={{ color: "#0d6efd", fontSize: "50px" }}>{"</>"}</h1>

            <h3 style={{ fontSize: "32px" }}>Frontend Development</h3>

            <p className="text-white" style={{ fontSize: "17px" }}>
              Build responsive and modern websites using HTML, CSS, JavaScript, Bootstrap and React.js.
            </p>
            <div style={{ marginTop: "auto" }}>
            <button
             className="btn btn-outline-danger"
             style={{ width: "140px", fontSize: "15px" }}
            >
             Learn More
            </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div
           className="card shadow border-0 text-center p-4"
           style={{
             width: "100%",
            height: "380px",
            display: "flex",
            justifyContent: "space-between"
          }}
          >
            <h1 style={{ color: "green", fontSize: "50px" }}>🎨</h1>

            <h3 style={{ fontSize: "32px" }}>UI / UX Design</h3>
            <p className="text-white" style={{ fontSize: "17px" }}>
              Design clean, attractive and user friendly website
              interfaces.
            </p>
            <div style={{ marginTop: "auto" }}>
            <button
             className="btn btn-outline-danger"
             style={{ width: "140px", fontSize: "15px" }}
            >
             Learn More
            </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div
           className="card shadow border-0 text-center p-4"
           style={{
             width: "100%",
             height: "380px",
             display: "flex",
             justifyContent: "space-between"
            }}
          >
            <h1 style={{ color: "#dc3545", fontSize: "50px" }}>🗄️</h1>

            <h3 style={{ fontSize: "32px" }}>MERN Stack Development</h3>

            <p className="text-white" style={{ fontSize: "17px" }}>
              Develop complete full-stack web applications using MongoDB, Express.js, React.js and Node.js.
            </p>
            <div style={{ marginTop: "auto" }}>
            <button
             className="btn btn-outline-danger"
             style={{ width: "140px", fontSize: "15px" }}
            >
             Learn More
            </button>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Services;