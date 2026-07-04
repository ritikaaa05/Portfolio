function Experience() {
  return (
    <section className="container py-5">
      <h1 className="text-center fw-bold">Work Experience</h1>
      <p className="text-center text-muted mb-5">
        My professional journey and experience.
      </p>

      <div className="row g-4">

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-primary mb-3">2024 - Present</span>
            <h3 style={{fontSize:"22px"}}>Senior Full Stack Developer</h3>
            <h6 className="text-primary">ABC Technologies</h6>
            <p className="text-muted" style={{fontSize:"16px"}}>
              Developed responsive web applications using React, Node.js and MySQL.
              Worked on REST APIs and dashboard development.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-success mb-3">2022 - 2024</span>
            <h3 style={{fontSize:"22px"}}>Frontend Developer</h3>
            <h6 className="text-success">XYZ Solutions</h6>
            <p className="text-muted" style={{fontSize:"16px"}}>
              Designed modern user interfaces using HTML, CSS, Bootstrap and React.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-warning text-dark mb-3">2021 - 2022</span>
            <h3 style={{fontSize:"22px"}}>Web Designer</h3>
            <h6 className="text-warning">Web Studio</h6>
            <p className="text-muted" style={{fontSize:"16px"}}>
              Created responsive websites and landing pages using Bootstrap and JavaScript.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-danger mb-3">2020 - 2021</span>
            <h3 style={{fontSize:"22px"}}>Intern Web Developer</h3>
            <h6 className="text-danger">Tech Startup</h6>
            <p className="text-muted" style={{fontSize:"16px"}}>
              Learned frontend development, debugging and website maintenance while working on live projects.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;