function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <h3 className="fw-bold">DevPortfolio</h3>
            <p className="text-light">
              A modern portfolio website built using React and Bootstrap.
              Clean, responsive and easy to customize.
            </p>
          </div>

          <div className="col-md-4">
            <h3 className="fw-bold">Quick Links</h3>
            <p>Home</p>
            <p>About</p>
            <p>Projects</p>
            <p>Contact</p>
          </div>

          <div className="col-md-4">
            <h3 className="fw-bold">Follow Me</h3>
            <div style={{ fontSize: "25px" }}>
              <span className="me-3">ⓕ</span>
              <span className="me-3">◎</span>
              <span className="me-3">in</span>
              <span>⚫</span>
            </div>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 DevPortfolio. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;