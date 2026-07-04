function Skills() {
  return (
    <section className="container py-5">

      <h1 className="text-center fw-bold">My Skills</h1>
      <p className="text-center text-muted mb-5">
        Technologies and tools I work with.
      </p>

      <div className="row mt-5">

        <div className="col-md-6">
          <h3 className="fw-bold mb-4" style={{fontSize:"28px"}}>
              Frontend Skills
          </h3>

          <p className="fw-semibold mb-1">HTML</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-primary" style={{width:"95%"}}>95%</div>
          </div>

          <p className="fw-semibold mb-1">CSS</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-success" style={{width:"90%"}}>90%</div>
          </div>

          <p className="fw-semibold mb-1">JavaScript</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-warning" style={{width:"85%"}}>85%</div>
          </div>

          <p className="fw-semibold mb-1">React</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-info" style={{width:"80%"}}>80%</div>
          </div>

        </div>

        <div className="col-md-6">

          <h3 className="fw-bold mb-4" style={{fontSize:"28px"}}>
              Backend Skills
          </h3>

          <p className="fw-semibold mb-1">Node.js</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-dark" style={{width:"80%"}}>80%</div>
          </div>

          <p className="fw-semibold mb-1">Express.js</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-danger" style={{width:"78%"}}>78%</div>
          </div>

          <p className="fw-semibold mb-1">MySQL</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-secondary" style={{width:"92%"}}>92%</div>
          </div>

          <p className="fw-semibold mb-1">Git & GitHub</p>
          <div className="progress mb-3">
            <div className="progress-bar bg-primary" style={{width:"88%"}}>88%</div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;