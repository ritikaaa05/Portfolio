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
            <div className="d-flex justify-content-center gap-3 mt-3">

          <a href="https://facebook.com/yourusername" target="_blank" rel="noreferrer">
          <i className="bi bi-facebook fs-3 text-white"></i>
          </a>

          <a href= "https://instagram.com/yourusername" target="_blank" rel="noreferrer">
          <i className="bi bi-instagram fs-3 text-white"></i>
          </a>

          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
          <i className="bi bi-linkedin fs-3 text-white"></i>
          </a>

          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
          <i className="bi bi-github fs-3 text-white"></i>
          </a>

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